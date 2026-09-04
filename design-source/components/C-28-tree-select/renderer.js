(function registerTreeSelectRenderer(global) {
  "use strict";

  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["基础树选择-导航", "基础树选择-单选", "基础树选择-多选", "勾选型树选择"];
  var STATES = ["normal", "disabled", "readonly", "loading", "no-result"];
  var NODE_KEYS = ["label", "icon", "children", "expanded"];

  function assertExactKeys(value, allowed, label) {
    Object.keys(value).forEach(function (key) {
      runtime.assert(allowed.indexOf(key) >= 0, "C-28 treeSelect." + label + " received undeclared field " + key);
    });
  }

  function validateNodes(nodes, label, labels) {
    runtime.assert(Array.isArray(nodes) && nodes.length > 0, "C-28 treeSelect." + label + " must be a non-empty array");
    nodes.forEach(function (node, index) {
      var itemLabel = label + "[" + index + "]";
      runtime.assert(node && Object.prototype.toString.call(node) === "[object Object]", "C-28 treeSelect." + itemLabel + " must be an object");
      assertExactKeys(node, NODE_KEYS, itemLabel);
      runtime.assert(typeof node.label === "string" && node.label.trim(), "C-28 treeSelect." + itemLabel + ".label must be a non-empty string");
      runtime.assert(labels.indexOf(node.label) < 0, "C-28 treeSelect node labels must be unique; received " + node.label);
      labels.push(node.label);
      if (node.icon !== undefined) runtime.assert(typeof node.icon === "string" && node.icon.trim(), "C-28 treeSelect." + itemLabel + ".icon must be a non-empty string");
      if (node.expanded !== undefined) runtime.assert(typeof node.expanded === "boolean", "C-28 treeSelect." + itemLabel + ".expanded must be boolean");
      if (node.children !== undefined) validateNodes(node.children, itemLabel + ".children", labels);
    });
  }

  function selectedNavigationNodes(nodes, selected) {
    return nodes.map(function (node) {
      return {
        label: node.label,
        icon: node.icon,
        expanded: Boolean(node.expanded),
        selected: selected.indexOf(node.label) >= 0,
        children: node.children ? selectedNavigationNodes(node.children, selected) : []
      };
    });
  }

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-28 treeSelect.variant is unsupported");
    runtime.assert(STATES.indexOf(props.state) >= 0, "C-28 treeSelect.state is unsupported");
    runtime.assert(typeof props.open === "boolean", "C-28 treeSelect.open must be boolean");
    runtime.assert(Array.isArray(props.selected), "C-28 treeSelect.selected must be an array");
    runtime.assert(typeof props.query === "string", "C-28 treeSelect.query must be a string");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-28 treeSelect.label must be a non-empty string");
    var labels = [];
    validateNodes(props.nodes, "nodes", labels);
    props.selected.forEach(function (value, index) {
      runtime.assert(typeof value === "string" && value.trim(), "C-28 treeSelect.selected[" + index + "] must be a non-empty string");
      runtime.assert(labels.indexOf(value) >= 0, "C-28 treeSelect.selected value is not present in nodes: " + value);
      runtime.assert(props.selected.indexOf(value) === index, "C-28 treeSelect.selected values must be unique");
    });

    var navigation = props.variant === "基础树选择-导航";
    var single = props.variant === "基础树选择-单选";
    var checkable = props.variant === "勾选型树选择";
    if (navigation) {
      runtime.assert(props.state === "normal", "C-28 navigation supports only state=normal");
      runtime.assert(props.open === true, "C-28 navigation is persistent and requires open=true");
      runtime.assert(props.query === "", "C-28 navigation does not support query");
    }
    if (navigation || single) runtime.assert(props.selected.length <= 1, "C-28 " + props.variant + " supports at most one selected value");
    if ((props.state === "disabled" || props.state === "readonly") && props.open) runtime.assert(false, "C-28 locked states require open=false");
    if ((props.state === "loading" || props.state === "no-result") && !props.open) runtime.assert(false, "C-28 feedback states require open=true");
    if ((props.state === "loading" || props.state === "no-result") && props.query) runtime.assert(false, "C-28 feedback states do not accept query");

    if (navigation) {
      return {
        navigation: true,
        nodes: selectedNavigationNodes(props.nodes, props.selected),
        label: props.label
      };
    }
    return {
      navigation: false,
      nodes: props.nodes,
      selected: props.selected,
      state: props.state,
      open: props.open,
      query: props.query,
      multiple: !single,
      checkable: checkable,
      label: props.label
    };
  }

  function selectionValues(root) {
    if (root.matches("[data-tree-navigation]")) {
      var current = root.querySelector("[data-tree-nav-label][aria-current='page']");
      return current ? [current.textContent.trim()] : [];
    }
    var controls = Array.from(root.querySelectorAll("[data-tree-choice][aria-selected='true'], [data-tree-check]:checked"));
    if (root.dataset.checkedStrategy === "child") {
      controls = controls.filter(function (control) {
        return !control.closest("[data-tree-node]").querySelector(":scope > .source-tree-children");
      });
    }
    return controls.map(function (control) { return control.dataset.value || control.value; }).filter(function (value, index, list) {
      return list.indexOf(value) === index;
    });
  }

  function expandedValues(root) {
    if (root.matches("[data-tree-navigation]")) {
      return Array.from(root.querySelectorAll("[data-tree-nav-toggle][aria-expanded='true']")).map(function (control) {
        return control.closest("[data-tree-nav-node]").querySelector(":scope > .tree-nav-row [data-tree-nav-label]").textContent.trim();
      });
    }
    return Array.from(root.querySelectorAll("[data-tree-expand][aria-expanded='true']")).map(function (control) {
      return control.closest("[data-tree-node]").dataset.treeLabel;
    });
  }

  function snapshot(root) {
    var trigger = root.querySelector("[data-tree-trigger]");
    var search = root.querySelector("[data-tree-search]");
    return {
      open: trigger ? trigger.getAttribute("aria-expanded") === "true" : true,
      selected: selectionValues(root),
      expanded: expandedValues(root),
      query: search ? search.value : ""
    };
  }

  function sameValues(left, right) {
    return JSON.stringify(left) === JSON.stringify(right);
  }

  function bindProductionBridge(root, props) {
    root.setAttribute("data-component-interaction-source", "shared");
    var previous = snapshot(root);
    var timer = 0;

    function schedule() {
      global.clearTimeout(timer);
      timer = global.setTimeout(function () {
        var next = snapshot(root);
        if (next.open !== previous.open) {
          runtime.emit(root, next.open ? "b2b:tree-open" : "b2b:tree-close", { variant: props.variant, open: next.open });
        }
        if (!sameValues(next.selected, previous.selected)) {
          runtime.emit(root, "b2b:tree-change", { variant: props.variant, values: next.selected.slice() });
        }
        if (!sameValues(next.expanded, previous.expanded)) {
          runtime.emit(root, "b2b:tree-expand", { variant: props.variant, expanded: next.expanded.slice() });
        }
        if (next.query !== previous.query) {
          runtime.emit(root, "b2b:tree-search", { variant: props.variant, query: next.query });
        }
        previous = next;
      }, 0);
    }

    root.addEventListener("click", schedule);
    root.addEventListener("change", schedule);
    root.addEventListener("input", schedule);
    root.addEventListener("tree-source-state", schedule);
    return function cleanup() {
      global.clearTimeout(timer);
      root.removeEventListener("click", schedule);
      root.removeEventListener("change", schedule);
      root.removeEventListener("input", schedule);
      root.removeEventListener("tree-source-state", schedule);
    };
  }

  adapter.define({
    id: "C-28",
    name: "treeSelect",
    styles: ["C-28-tree-select/styles.css"],
    defaults: {
      variant: "勾选型树选择",
      state: "normal",
      open: false,
      nodes: [
        { label: "产品", children: [{ label: "设计" }, { label: "研发" }] },
        { label: "运营", children: [{ label: "客户成功" }] }
      ],
      selected: [],
      query: "",
      label: "层级选择"
    },
    rawProps: true,
    render: function render(props, H) {
      var options = sourceOptions(props);
      return options.navigation ? H.sourceNavigationTree(options) : H.sourceTreeSelect(options);
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-28 treeSelect does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var options = sourceOptions(props);
      if (options.navigation) {
        if (!root.matches(".tree-navigation-demo[data-tree-navigation]")) errors.push("C-28 navigation must preserve sourceNavigationTree anatomy");
        if (root.querySelectorAll("[data-tree-nav-label][aria-current='page']").length > 1) errors.push("C-28 navigation must keep a single current node");
      } else {
        var trigger = root.querySelector(":scope > [data-tree-trigger]");
        var panel = root.querySelector(":scope > [data-tree-panel]");
        var clear = root.querySelector(":scope > [data-tree-clear]");
        var locked = props.state === "disabled" || props.state === "readonly";
        if (!root.matches(".source-tree-select[data-tree-select]")) errors.push("C-28 picker must preserve sourceTreeSelect anatomy");
        if (!trigger || !panel || trigger.getAttribute("aria-expanded") !== String(panel.getAttribute("aria-hidden") === "false")) errors.push("C-28 trigger and panel ARIA state mismatch");
        if (trigger && !trigger.getAttribute("aria-label")) errors.push("C-28 trigger requires an accessible label");
        if (!locked && !clear) errors.push("C-28 unlocked picker requires the canonical clear control");
        if (locked && clear) errors.push("C-28 locked picker must not expose the clear control");
        if (clear && clear.hidden === Boolean(selectionValues(root).length)) errors.push("C-28 clear visibility must follow committed selection");
        if (root.dataset.multiple !== String(options.multiple)) errors.push("C-28 multiple mapping mismatch");
        if (root.dataset.checkable !== String(options.checkable)) errors.push("C-28 checkable mapping mismatch");
      }
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-28 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
