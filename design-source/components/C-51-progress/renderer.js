(function registerProgressRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = ["line", "circle", "steps", "indeterminate"];
  var states = ["not-started", "progress", "success", "error"];
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-51 variant");
    runtime.assertEnum(props.state, states, "C-51 state");
    runtime.assert(Number.isFinite(props.value) && props.value >= 0 && props.value <= 100, "C-51 value must be between 0 and 100");
    runtime.assertEnum(props.valueSide, ["left", "right"], "C-51 valueSide");
    runtime.assert(props.variant === "circle" || props.valueSide === "left", "C-51 valueSide=right is available only for circle");
    runtime.assert(typeof props.valueLabel === "boolean", "C-51 valueLabel must be boolean");
    runtime.assert(Number.isInteger(props.steps) && props.steps >= 2 && props.steps <= 12, "C-51 steps must be an integer from 2 to 12");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-51 label cannot be empty");
    runtime.assert(props.variant === "steps" || props.steps === 5, "C-51 steps is configurable only for variant=steps");
    runtime.assert(props.variant !== "indeterminate" || props.state === "progress", "C-51 indeterminate requires state=progress");
    runtime.assert(props.state !== "success" || props.value === 100, "C-51 success requires value=100");
    runtime.assert(props.state !== "not-started" || props.value === 0, "C-51 not-started requires value=0");
  }
  global.B2B.components.canonicalAdapter.define({
    id: "C-51", name: "progress", styles: ["C-51-progress/styles.css"], interactive: false,
    defaults: { variant: "line", value: 50, state: "progress", valueLabel: true, valueSide: "left", steps: 5, label: "Progress" },
    render: function (props, H) { assertProps(props); return H.sourceProgress(props); },
    update: "rerender",
    validate: function (root, props) {
      var errors = []; assertProps(props);
      if (props.variant === "line" && !root.matches(".source-progress-line")) errors.push("C-51 line anatomy mismatch");
      if (props.variant === "circle" && !root.matches(".source-progress-circle")) errors.push("C-51 circle anatomy mismatch");
      if (props.variant === "steps" && !root.matches(".source-progress-steps")) errors.push("C-51 steps anatomy mismatch");
      if (props.variant === "indeterminate" && !root.matches(".source-progress-line.is-indeterminate") || props.variant === "indeterminate" && root.hasAttribute("aria-valuenow")) errors.push("C-51 indeterminate semantics mismatch");
      if (props.variant === "circle" && root.classList.contains("is-value-right") !== (props.valueSide === "right")) errors.push("C-51 value side mismatch");
      if (props.variant !== "indeterminate" && Number(root.getAttribute("aria-valuenow")) !== props.value) errors.push("C-51 value semantics mismatch");
      if (Boolean(root.querySelector(":scope > span")) !== props.valueLabel) errors.push("C-51 value label mismatch");
      return errors;
    }
  });
})(window);
