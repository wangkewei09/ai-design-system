(function registerBreadcrumbRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-13 renderer requires components/runtime/core.js");

  var variants = ["single-level", "two-level", "three-level", "four-level", "collapsed-history", "component-context"];
  var exactLevels = { "single-level": 1, "two-level": 2, "three-level": 3, "four-level": 4 };

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-13 variant");
    runtime.assert(Array.isArray(props.items), "C-13 items must be an array");
    runtime.assert(props.items.length > 0, "C-13 items cannot be empty");
    props.items.forEach(function (item, index) {
      runtime.assert(typeof item === "string" && item.trim(), "C-13 item " + index + " must be a non-empty string");
    });
    if (exactLevels[props.variant]) {
      runtime.assert(props.items.length === exactLevels[props.variant], "C-13 " + props.variant + " requires exactly " + exactLevels[props.variant] + " items");
    }
    if (props.variant === "collapsed-history") runtime.assert(props.items.length >= 4, "C-13 collapsed-history requires at least four items");
    if (props.variant === "component-context") runtime.assert(props.items.length >= 1, "C-13 component-context requires at least one item");
    runtime.assert(props.variant === "collapsed-history" || props.open === false, "C-13 open=true is supported only by collapsed-history");
    runtime.assert(props.longLabelIndex === null || Number.isInteger(props.longLabelIndex), "C-13 longLabelIndex must be an integer or null");
    if (props.longLabelIndex !== null) {
      runtime.assert(props.variant !== "collapsed-history", "C-13 collapsed-history does not support longLabelIndex");
      runtime.assert(props.longLabelIndex >= 1 && props.longLabelIndex < props.items.length - 1, "C-13 longLabelIndex must identify a non-root ancestor label");
    }
  }

  function sourceOptions(props) {
    var options = {};
    if (props.variant === "collapsed-history") {
      options.collapsed = true;
      options.open = props.open;
      options.history = props.items.slice(1, -2);
    }
    if (props.variant === "component-context") options.context = true;
    if (props.longLabelIndex !== null) {
      options.long = true;
      options.longIndex = props.longLabelIndex;
    }
    return options;
  }

  function visibleItems(root) {
    return Array.from(root.children).map(function (child) {
      if (child.matches(".breadcrumb-link, .breadcrumb-current")) return child.textContent.trim();
      if (child.matches(".breadcrumb-tooltip-anchor")) {
        var link = child.querySelector(".breadcrumb-link");
        return link ? link.textContent.trim() : null;
      }
      return null;
    }).filter(Boolean);
  }

  function levelVariant(count) {
    return count === 1 ? "single-level" : count === 2 ? "two-level" : count === 3 ? "three-level" : "four-level";
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    var more = root.querySelector("[data-breadcrumb-more]");
    var previousOpen = Boolean(more && more.classList.contains("is-open"));
    var scheduled = false;
    var observer = null;

    function emitToggle() {
      scheduled = false;
      if (!more || !more.isConnected) return;
      var open = more.classList.contains("is-open");
      if (open === previousOpen) return;
      previousOpen = open;
      runtime.emit(root, "b2b:breadcrumb-history-toggle", {
        variant: "collapsed-history",
        open: open,
        currentLabel: root.dataset.currentLabel
      });
    }

    if (more) {
      observer = new MutationObserver(function () {
        if (scheduled) return;
        scheduled = true;
        global.queueMicrotask(emitToggle);
      });
      observer.observe(more, { subtree: true, attributes: true, attributeFilter: ["class", "aria-expanded", "hidden"] });
    }

    function onNavigate(event) {
      var items = visibleItems(root);
      event.detail.items = items.slice();
      event.detail.currentLabel = root.dataset.currentLabel;
      event.detail.variant = root.classList.contains("is-context") ? "component-context" : levelVariant(items.length);
      root.dataset.variant = event.detail.variant;
    }

    root.addEventListener("b2b:breadcrumb-navigate", onNavigate);
    return function cleanup() {
      if (observer) observer.disconnect();
      root.removeEventListener("b2b:breadcrumb-navigate", onNavigate);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-13",
    name: "breadcrumb",
    styles: ["C-13-breadcrumb/styles.css"],
    defaults: {
      variant: "collapsed-history",
      items: ["工作台", "项目管理", "设计系统", "组件规范", "面包屑"],
      open: false,
      longLabelIndex: null
    },
    render: function render(props, H) {
      assertProps(props);
      return H.breadcrumbSpec(props.items, sourceOptions(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-13 breadcrumb does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var current = root.querySelectorAll(":scope > .breadcrumb-current");
      var live = root.querySelector(":scope > .breadcrumb-live[aria-live='polite']");
      var positions = Array.from(root.children).filter(function (child) {
        return child.matches(".breadcrumb-link, .breadcrumb-current, .breadcrumb-tooltip-anchor, [data-breadcrumb-more]");
      });
      var separators = root.querySelectorAll(":scope > .breadcrumb-separator");
      if (!root.matches("nav.breadcrumb-spec[data-breadcrumb]")) errors.push("C-13 root must preserve breadcrumbSpec anatomy");
      if (root.getAttribute("aria-label") !== "面包屑") errors.push("C-13 navigation label is missing");
      if (current.length !== 1 || current[0].getAttribute("aria-current") !== "page") errors.push("C-13 must have exactly one current page");
      if (!live) errors.push("C-13 polite live region is missing");
      if (separators.length !== Math.max(0, positions.length - 1)) errors.push("C-13 separator count does not match visible positions");
      if (root.dataset.currentLabel !== (current[0] && current[0].textContent.trim())) errors.push("C-13 current label metadata is out of sync");

      var initialState = root.dataset.currentLabel === props.items[props.items.length - 1];
      if (initialState && props.variant === "collapsed-history") {
        var more = root.querySelector(":scope > [data-breadcrumb-more]");
        var trigger = more && more.querySelector(":scope > button");
        var history = more && more.querySelector(":scope > .breadcrumb-history[role='menu']");
        if (!more || !trigger || !history) errors.push("C-13 collapsed history anatomy is incomplete");
        if (history && history.querySelectorAll(":scope > [role='menuitem']").length !== props.items.length - 3) errors.push("C-13 collapsed history item count mismatch");
        if (trigger && trigger.getAttribute("aria-expanded") !== String(props.open)) errors.push("C-13 history trigger aria-expanded mismatch");
        if (history && history.hidden === props.open) errors.push("C-13 history visibility mismatch");
      }
      if (initialState && props.variant !== "collapsed-history" && root.querySelector("[data-breadcrumb-more]")) errors.push("C-13 non-collapsed variant contains history anatomy");
      if (initialState && props.variant === "component-context" && !root.classList.contains("is-context")) errors.push("C-13 component-context marker is missing");
      if (initialState && props.longLabelIndex !== null) {
        var longLink = root.querySelector(".breadcrumb-tooltip-anchor > .breadcrumb-link.is-long");
        if (!longLink || longLink.textContent.trim() !== props.items[props.longLabelIndex]) errors.push("C-13 long label tooltip anatomy mismatch");
        if (longLink && !longLink.getAttribute("aria-describedby")) errors.push("C-13 long label must describe its tooltip");
      }
      return errors;
    }
  });
})(window);
