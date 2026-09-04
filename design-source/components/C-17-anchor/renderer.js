(function registerAnchorRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-17 renderer requires components/runtime/core.js");

  var variants = ["standard-vertical", "standard-horizontal", "hierarchical-vertical", "hierarchical-horizontal"];
  var variantOptions = {
    "standard-vertical": { horizontal: false, nested: false },
    "standard-horizontal": { horizontal: true, nested: false },
    "hierarchical-vertical": { horizontal: false, nested: true },
    "hierarchical-horizontal": { horizontal: true, nested: true }
  };

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-17 variant");
    runtime.assert(Array.isArray(props.sections) && props.sections.length >= 2, "C-17 sections must contain at least two items");
    props.sections.forEach(function (section, index) {
      runtime.assert(section && Object.prototype.toString.call(section) === "[object Object]", "C-17 section must be a plain object at index " + index);
      var unknown = Object.keys(section).filter(function (key) { return ["label", "content"].indexOf(key) < 0; });
      runtime.assert(unknown.length === 0, "C-17 section has undeclared fields at index " + index + ": " + unknown.join(", "));
      runtime.assert(typeof section.label === "string" && section.label.trim(), "C-17 section label cannot be empty at index " + index);
      runtime.assert(typeof section.content === "string" && section.content.trim(), "C-17 section content cannot be empty at index " + index);
    });
    runtime.assert(Number.isInteger(props.active) && props.active >= -1 && props.active < props.sections.length, "C-17 active must be -1 or a valid section index");
    runtime.assert(props.disabledIndex === null || Number.isInteger(props.disabledIndex) && props.disabledIndex >= 0 && props.disabledIndex < props.sections.length, "C-17 disabledIndex must be null or a valid section index");
    runtime.assert(props.disabledIndex === null || props.disabledIndex !== props.active, "C-17 active item cannot be disabled");
    runtime.assert(!props.loadingFailure || props.active >= 0, "C-17 loadingFailure requires an active item");
  }

  function selectedIndex(root) {
    return Array.from(root.querySelectorAll("[data-anchor-target]")).findIndex(function (item) {
      return item.classList.contains("is-selected") && item.getAttribute("aria-current") === "location";
    });
  }

  function eventDetail(root, props, active) {
    var item = active >= 0 ? root.querySelectorAll("[data-anchor-target]")[active] : null;
    return {
      variant: props.variant,
      active: active,
      label: active >= 0 ? props.sections[active].label : null,
      target: item ? item.dataset.anchorTarget : null
    };
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    var previous = selectedIndex(root);
    var scheduled = false;
    function flush() {
      scheduled = false;
      var next = selectedIndex(root);
      if (next === previous) return;
      previous = next;
      runtime.emit(root, "b2b:anchor-change", eventDetail(root, props, next));
    }
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ["class", "aria-current"] });
    return function cleanup() {
      observer.disconnect();
      var navigation = root.querySelector("[data-anchor-spec]");
      if (navigation && typeof navigation._b2bDisconnectAnchorMarker === "function") navigation._b2bDisconnectAnchorMarker();
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-17",
    name: "anchor",
    styles: ["C-17-anchor/styles.css"],
    defaults: {
      variant: "hierarchical-vertical",
      active: 0,
      disabledIndex: null,
      loadingFailure: false
    },
    rawProps: true,
    render: function render(props, H) {
      assertProps(props);
      var options = variantOptions[props.variant];
      return H.anchorComposition({
        horizontal: options.horizontal,
        nested: options.nested,
        sections: props.sections,
        selected: props.active,
        disabledIndex: props.disabledIndex,
        loadingFailure: props.loadingFailure,
        idPrefix: runtime.uid("b2b-anchor")
      });
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-17 anchor does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var options = variantOptions[props.variant];
      var navigation = root.querySelector("[data-anchor-spec]");
      var content = root.querySelector("[data-anchor-scroll-content]");
      var items = Array.from(root.querySelectorAll("[data-anchor-target]"));
      var sections = Array.from(root.querySelectorAll("[data-anchor-section]"));
      var selected = selectedIndex(root);
      if (!root.matches("div.anchor-scroll-demo[data-anchor-scroll-demo]")) errors.push("C-17 root must preserve anchor-scroll-demo composition anatomy");
      if (!navigation || navigation.getAttribute("aria-label") !== "页面锚点") errors.push("C-17 nav aria-label mismatch");
      if (!content || content.tabIndex !== 0) errors.push("C-17 scroll content anatomy mismatch");
      if (items.length !== props.sections.length || sections.length !== props.sections.length) errors.push("C-17 item/section count mismatch");
      if (root.classList.contains("is-horizontal") !== options.horizontal || navigation && navigation.classList.contains("is-horizontal") !== options.horizontal) errors.push("C-17 horizontal anatomy mismatch");
      if (navigation && navigation.classList.contains("is-nested") !== options.nested) errors.push("C-17 hierarchy anatomy mismatch");
      if (root.querySelectorAll(".anchor-item.is-child").length !== (options.nested ? Math.min(2, Math.max(0, items.length - 1)) : 0)) errors.push("C-17 child anatomy mismatch");
      if (selected !== props.active) errors.push("C-17 selected index mismatch");
      items.forEach(function (item, index) {
        var section = sections[index];
        if (item.dataset.anchorTarget !== "section-" + (index + 1)) errors.push("C-17 target hook mismatch at index " + index);
        if (item.getAttribute("aria-current") !== String(index === props.active ? "location" : "false")) errors.push("C-17 aria-current mismatch at index " + index);
        if (item.disabled !== (index === props.disabledIndex)) errors.push("C-17 disabled state mismatch at index " + index);
        if (item.title !== props.sections[index].label) errors.push("C-17 title mismatch at index " + index);
        if (!section || !item.getAttribute("aria-controls") || item.getAttribute("aria-controls") !== section.id) errors.push("C-17 aria-controls mismatch at index " + index);
        if (!section || !section.querySelector("strong") || !section.querySelector("p") || section.querySelector("strong").textContent !== props.sections[index].label || section.querySelector("p").textContent !== props.sections[index].content) errors.push("C-17 safe-text section mismatch at index " + index);
      });
      if (props.loadingFailure) {
        var activeItem = items[props.active];
        if (!activeItem || !activeItem.querySelector(".b2b-icon") || activeItem.textContent.indexOf("Loading failed") < 0) errors.push("C-17 loading-failure anatomy mismatch");
      }
      return errors;
    }
  });
})(window);
