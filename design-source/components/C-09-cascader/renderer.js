(function registerCascaderRenderer(global) {
  "use strict";

  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["single", "multiple", "searchable", "hover-expand"];
  var SIZES = ["mini", "small", "medium", "large", "xlarge"];
  var COLUMN_KEYS = ["items", "activeIndex", "hasChildren"];
  var ITEM_KEYS = ["label", "children", "child", "disabled", "loading", "selected", "active", "partial", "icon"];

  function assertExactKeys(value, allowed, label) {
    Object.keys(value).forEach(function (key) {
      runtime.assert(allowed.indexOf(key) >= 0, "C-09 cascader." + label + " received undeclared field " + key);
    });
  }

  function assertItem(item, label) {
    if (typeof item === "string") {
      runtime.assert(item.trim(), "C-09 cascader." + label + " must be a non-empty string");
      return;
    }
    runtime.assert(item && Object.prototype.toString.call(item) === "[object Object]", "C-09 cascader." + label + " must be a string or object");
    assertExactKeys(item, ITEM_KEYS, label);
    runtime.assert(typeof item.label === "string" && item.label.trim(), "C-09 cascader." + label + ".label must be a non-empty string");
    ["child", "disabled", "loading", "selected", "active", "partial"].forEach(function (key) {
      if (item[key] !== undefined) runtime.assert(typeof item[key] === "boolean", "C-09 cascader." + label + "." + key + " must be boolean");
    });
    if (item.icon !== undefined) runtime.assert(typeof item.icon === "string" && item.icon.trim(), "C-09 cascader." + label + ".icon must be a non-empty string");
    if (item.children !== undefined) {
      runtime.assert(Array.isArray(item.children) && item.children.length > 0, "C-09 cascader." + label + ".children must be a non-empty array");
      item.children.forEach(function (child, index) { assertItem(child, label + ".children[" + index + "]"); });
    }
    if (item.child === false) runtime.assert(!item.children, "C-09 cascader." + label + " cannot set child=false with children");
  }

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-09 cascader.variant is unsupported");
    runtime.assert(SIZES.indexOf(props.size) >= 0, "C-09 cascader.size must be mini, small, medium, large, or xlarge");
    runtime.assert(typeof props.placeholder === "string" && props.placeholder.trim(), "C-09 cascader.placeholder must be a non-empty string");
    runtime.assert(typeof props.valueLabel === "string", "C-09 cascader.valueLabel must be a string");
    runtime.assert(typeof props.open === "boolean", "C-09 cascader.open must be boolean");
    runtime.assert(props.tagDisplay === "all" || props.tagDisplay === "collapsed", "C-09 cascader.tagDisplay must be all or collapsed");
    runtime.assert(Array.isArray(props.tags), "C-09 cascader.tags must be an array");
    props.tags.forEach(function (tag, index) { runtime.assert(typeof tag === "string" && tag.trim(), "C-09 cascader.tags[" + index + "] must be a non-empty string"); });
    runtime.assert(Array.isArray(props.columns) && props.columns.length > 0, "C-09 cascader.columns must be a non-empty array");
    props.columns.forEach(function (column, columnIndex) {
      var label = "columns[" + columnIndex + "]";
      runtime.assert(column && Object.prototype.toString.call(column) === "[object Object]", "C-09 cascader." + label + " must be an object");
      assertExactKeys(column, COLUMN_KEYS, label);
      runtime.assert(Array.isArray(column.items) && column.items.length > 0, "C-09 cascader." + label + ".items must be a non-empty array");
      column.items.forEach(function (item, itemIndex) { assertItem(item, label + ".items[" + itemIndex + "]"); });
      runtime.assert(Number.isInteger(column.activeIndex) && column.activeIndex >= -1 && column.activeIndex < column.items.length, "C-09 cascader." + label + ".activeIndex must reference an item or be -1");
      runtime.assert(typeof column.hasChildren === "boolean", "C-09 cascader." + label + ".hasChildren must be boolean");
    });
    runtime.assert(props.variant === "multiple" || props.tags.length === 0, "C-09 cascader.tags is only valid for multiple");
    runtime.assert(props.variant !== "multiple" || !props.valueLabel, "C-09 multiple uses tags instead of valueLabel");
    runtime.assert(props.variant === "multiple" || props.tagDisplay === "all", "C-09 collapsed tagDisplay is only valid for multiple");
    return {
      variant: props.variant,
      size: props.size,
      placeholder: props.placeholder,
      valueLabel: props.valueLabel,
      open: props.open,
      columns: props.columns,
      tags: props.tags,
      tagDisplay: props.tagDisplay
    };
  }

  adapter.define({
    id: "C-09",
    name: "cascader",
    styles: ["C-09-cascader/styles.css"],
    defaults: {
      variant: "multiple",
      size: "medium",
      placeholder: "请选择",
      valueLabel: "",
      open: false,
      columns: [{ items: [{ label: "亚洲", children: [{ label: "中国" }, { label: "日本" }, { label: "新加坡" }] }, { label: "欧洲", children: [{ label: "法国" }, { label: "德国" }] }, { label: "美洲", children: [{ label: "美国" }, { label: "加拿大" }] }], activeIndex: -1, hasChildren: true }],
      tags: [],
      tagDisplay: "all"
    },
    rawProps: true,
    render: function render(props, H) {
      return H.sourceCascader(sourceOptions(props));
    },
    bind: function markSharedInteraction(root) {
      root.setAttribute("data-component-interaction-source", "shared");
    },
    update: function update() {
      runtime.assert(false, "C-09 cascader does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var trigger = root.querySelector(":scope > [data-cascader-trigger]");
      var panel = root.querySelector(":scope > [data-cascader-panel]");
      if (!root.matches(".cascader-demo[data-cascader-demo]")) errors.push("C-09 canonical cascader root is missing");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-09 must use the shared canonical cascader binder");
      if (!root.classList.contains("is-size-" + props.size) || root.dataset.cascadeSize !== String(props.size)) errors.push("C-09 size source mapping mismatch");
      if (root.dataset.cascadeTagDisplay !== props.tagDisplay) errors.push("C-09 tag display source mapping mismatch");
      if (root.classList.contains("is-multiple") !== (props.variant === "multiple")) errors.push("C-09 multiple variant mapping mismatch");
      if (root.classList.contains("is-searchable") !== (props.variant === "searchable")) errors.push("C-09 searchable variant mapping mismatch");
      if (root.classList.contains("is-hover-expand") !== (props.variant === "hover-expand")) errors.push("C-09 hover-expand variant mapping mismatch");
      if (!trigger || trigger.getAttribute("aria-expanded") !== String(props.open)) errors.push("C-09 trigger expanded ARIA mismatch");
      if (!panel || panel.getAttribute("aria-hidden") !== String(!props.open)) errors.push("C-09 panel hidden ARIA mismatch");
      if (root.querySelectorAll(":scope > [data-cascader-panel]").length !== 1) errors.push("C-09 requires exactly one canonical panel");
      if (root.querySelectorAll(".cascade-column").length < 1) errors.push("C-09 requires at least one canonical column");
      return errors;
    }
  });
})(window);
