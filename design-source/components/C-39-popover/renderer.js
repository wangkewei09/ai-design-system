(function registerPopoverRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["information", "interactive", "confirmation"];
  var SIZES = ["small", "large"];
  var POSITIONS = ["top", "bottom", "left", "right"];
  var ICONS = ["", "info", "check_circle", "warning", "error"];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-39 popover.variant is unsupported");
    runtime.assert(SIZES.indexOf(props.size) >= 0, "C-39 popover.size is unsupported");
    runtime.assert(POSITIONS.indexOf(props.position) >= 0, "C-39 popover.position is unsupported");
    runtime.assert(ICONS.indexOf(props.icon) >= 0, "C-39 popover.icon is unsupported");
    runtime.assert(typeof props.open === "boolean", "C-39 popover.open must be boolean");
    ["title", "content", "triggerLabel", "confirmText", "cancelText"].forEach(function (key) { runtime.assert(typeof props[key] === "string" && props[key].trim(), "C-39 popover." + key + " must be a non-empty string"); });
    if (props.variant === "information") runtime.assert(props.confirmText === "Confirm" && props.cancelText === "Cancel", "C-39 information has no action labels");
    if (props.variant === "confirmation") runtime.assert(["warning", "error"].indexOf(props.icon) >= 0, "C-39 confirmation requires warning or error icon source");
    return props;
  }

  function bind(root) {
    root.setAttribute("data-component-interaction-source", "shared");
  }

  adapter.define({
    id: "C-39", name: "popover", styles: ["C-39-popover/styles.css", "C-02-basic-button/styles.css"], rawProps: true,
    defaults: { variant: "confirmation", size: "small", position: "top", open: true, title: "Confirm action?", content: "This action cannot be undone.", icon: "warning", triggerLabel: "Open popover", confirmText: "Confirm", cancelText: "Cancel" },
    render: function render(props, H) { return H.sourcePopover(sourceOptions(props)); },
    bind: bind,
    update: function update() { runtime.assert(false, "C-39 popover does not support update(); destroy and recreate the instance"); },
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      var trigger = root.querySelector("[data-popover-trigger]"); var panel = root.querySelector("[data-popover-panel]");
      if (!root.matches(".popover-demo[data-popover-demo]") || !root.querySelector(":scope > .popover-anchor")) errors.push("C-39 canonical shell missing");
      if (!trigger || !panel || trigger.getAttribute("aria-controls") !== panel.id || trigger.getAttribute("aria-expanded") !== String(!panel.hidden)) errors.push("C-39 trigger/panel ARIA mismatch");
      if (panel && (panel.getAttribute("role") !== "dialog" || panel.getAttribute("aria-modal") !== "false")) errors.push("C-39 dialog semantics missing");
      var actionCount = root.querySelectorAll("[data-popover-cancel], [data-popover-confirm]").length;
      if ((props.variant === "information" && actionCount !== 0) || (props.variant !== "information" && actionCount !== 2)) errors.push("C-39 action anatomy mismatch");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-39 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
