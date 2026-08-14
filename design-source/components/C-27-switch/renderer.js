(function registerSwitchRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-27 renderer requires components/runtime/core.js");

  var variants = ["base"];
  var states = ["on-normal", "on-disabled", "on-loading", "off-normal", "off-disabled", "off-loading"];
  var sizes = ["medium", "small"];

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-27 variant");
    runtime.assertEnum(props.state, states, "C-27 state");
    runtime.assertEnum(props.size, sizes, "C-27 size");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-27 label cannot be empty");
  }

  function isLocked(state) {
    return state.indexOf("disabled") >= 0 || state.indexOf("loading") >= 0;
  }

  function bindProductionBridge(root, props) {
    var previous = root.getAttribute("aria-checked");
    var observer = new MutationObserver(function () {
      var checked = root.getAttribute("aria-checked");
      if (checked === previous) return;
      previous = checked;
      runtime.emit(root, "b2b:switch-change", {
        checked: checked === "true",
        state: (checked === "true" ? "on" : "off") + "-normal",
        size: props.size,
        label: props.label
      });
    });
    observer.observe(root, { attributes: true, attributeFilter: ["aria-checked"] });
    return function cleanup() { observer.disconnect(); };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-27",
    name: "switch",
    styles: ["C-27-switch/styles.css"],
    defaults: {
      variant: "base",
      state: "off-normal",
      size: "medium",
      label: "切换设置"
    },
    render: function render(props, H) {
      assertProps(props);
      return H.sourceSwitch({ state: props.state, size: props.size, label: props.label });
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-27 switch does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var checked = root.getAttribute("aria-checked");
      var expectedLoading = props.state.indexOf("loading") >= 0;
      if (!root.matches("button.b2b-switch.source-switch[role='switch']")) errors.push("C-27 root must preserve sourceSwitch button anatomy");
      if (checked !== "true" && checked !== "false") errors.push("C-27 aria-checked must be boolean text");
      if (!root.classList.contains("is-" + props.size)) errors.push("C-27 size class mismatch");
      if (root.disabled !== isLocked(props.state)) errors.push("C-27 disabled/loading semantics mismatch");
      if (root.classList.contains("is-loading") !== expectedLoading) errors.push("C-27 loading class mismatch");
      if (expectedLoading && !root.querySelector(".button-spinner.b2b-icon")) errors.push("C-27 loading icon missing");
      if (!expectedLoading && root.querySelector(".button-spinner")) errors.push("C-27 normal state must not render a loading icon");
      if (root.getAttribute("aria-label") !== props.label) errors.push("C-27 aria-label mismatch");
      if (isLocked(props.state) && checked !== String(props.state.indexOf("on-") === 0)) errors.push("C-27 locked state checked value mismatch");
      return errors;
    }
  });
})(window);
