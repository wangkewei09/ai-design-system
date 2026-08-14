(function registerAccordionRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["single", "multiple", "bordered", "ghost"];
  var ARROWS = ["filled", "linear"];
  var STYLES = ["basic", "hot-zone", "region-zone", "content-muted"];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-35 accordion.variant is unsupported");
    runtime.assert(ARROWS.indexOf(props.arrow) >= 0, "C-35 accordion.arrow is unsupported");
    runtime.assert(STYLES.indexOf(props.style) >= 0, "C-35 accordion.style is unsupported");
    runtime.assert(Array.isArray(props.items) && props.items.length > 0, "C-35 accordion.items must be a non-empty array");
    props.items.forEach(function (item, index) {
      runtime.assert(item && Object.prototype.toString.call(item) === "[object Object]", "C-35 accordion item " + index + " must be an object");
      runtime.assert(typeof item.title === "string" && item.title.trim(), "C-35 accordion item " + index + " title is required");
      runtime.assert(typeof item.body === "string" && item.body.trim(), "C-35 accordion item " + index + " body is required");
      runtime.assert(typeof item.expanded === "boolean" && typeof item.disabled === "boolean" && typeof item.loading === "boolean", "C-35 accordion item " + index + " state must be boolean");
      runtime.assert(!(item.disabled && item.loading), "C-35 accordion item cannot be disabled and loading together");
    });
    if (props.variant === "single") runtime.assert(props.items.filter(function (item) { return item.expanded; }).length <= 1, "C-35 single allows at most one expanded item");
    return props;
  }

  function bindProductionBridge(root, props) {
    root.setAttribute("data-component-interaction-source", "shared");
    var timer = 0;
    function activate(event) {
      var trigger = event.target.closest && event.target.closest("[data-accordion-trigger]");
      if (!trigger || trigger.disabled) return;
      global.clearTimeout(timer);
      timer = global.setTimeout(function () {
        var triggers = Array.from(root.querySelectorAll("[data-accordion-trigger]"));
        runtime.emit(root, "b2b:accordion-change", { variant: props.variant, index: triggers.indexOf(trigger), expanded: trigger.getAttribute("aria-expanded") === "true" });
      }, 0);
    }
    root.addEventListener("click", activate);
    return function cleanup() { global.clearTimeout(timer); root.removeEventListener("click", activate); };
  }

  adapter.define({
    id: "C-35", name: "accordion", styles: ["C-35-accordion/styles.css"], rawProps: true,
    defaults: { variant: "multiple", arrow: "filled", style: "basic", items: [{ title: "Design specification", body: "Component anatomy, tokens and legal variants.", expanded: true, disabled: false, loading: false }, { title: "API parameters", body: "Renderer props, events and keyboard behavior.", expanded: true, disabled: false, loading: false }] },
    render: function render(props, H) { return H.sourceAccordion(sourceOptions(props)); },
    bind: bindProductionBridge,
    update: function update() { runtime.assert(false, "C-35 accordion does not support update(); destroy and recreate the instance"); },
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      if (!root.matches(".accordion-runtime-group")) errors.push("C-35 group anatomy missing");
      if (root.querySelectorAll(":scope > .source-accordion").length !== props.items.length) errors.push("C-35 item count mismatch");
      root.querySelectorAll("[data-accordion-trigger]").forEach(function (trigger) {
        var panel = root.querySelector("#" + trigger.getAttribute("aria-controls"));
        if (!panel || panel.getAttribute("role") !== "region" || panel.getAttribute("aria-labelledby") !== trigger.id) errors.push("C-35 trigger/panel ARIA mismatch");
        else if (trigger.getAttribute("aria-expanded") !== String(!panel.hidden)) errors.push("C-35 expanded state mismatch");
      });
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-35 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
