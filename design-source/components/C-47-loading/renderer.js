(function registerLoadingRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = ["spinner", "skeleton", "overlay"];
  var spinnerSizes = ["small", "medium", "large"];
  var layouts = ["horizontal", "vertical", "profile", "card"];
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-47 variant");
    runtime.assertEnum(props.size, spinnerSizes, "C-47 size");
    runtime.assertEnum(props.layout, layouts, "C-47 layout");
    runtime.assert(props.text === false || typeof props.text === "string" && props.text.trim(), "C-47 text must be false or a non-empty string");
    runtime.assert(typeof props.avatar === "boolean" && typeof props.image === "boolean" && typeof props.inverse === "boolean" && typeof props.neutral === "boolean", "C-47 state props must be boolean");
    runtime.assert(props.variant === "skeleton" || ["horizontal", "vertical"].indexOf(props.layout) >= 0, "C-47 spinner/overlay layout must be horizontal or vertical");
    runtime.assert(props.variant !== "skeleton" || ["profile", "card"].indexOf(props.layout) >= 0, "C-47 skeleton layout must be profile or card");
    runtime.assert(props.variant === "spinner" || !props.inverse && !props.neutral, "C-47 inverse/neutral are spinner-only");
  }
  global.B2B.components.canonicalAdapter.define({
    id: "C-47", name: "loading", styles: ["C-47-loading/styles.css"], interactive: false,
    defaults: { variant: "spinner", size: "medium", text: "Description Copy", layout: "horizontal", avatar: true, image: false, inverse: false, neutral: false },
    render: function (props, H) { assertProps(props); return H.sourceLoading(props); },
    update: "rerender",
    validate: function (root, props) {
      var errors = []; assertProps(props);
      if (props.variant === "spinner" && !root.matches(".source-loading-spin[role=status]")) errors.push("C-47 spinner anatomy mismatch");
      if (props.variant === "skeleton" && !root.matches(".source-loading-skeleton")) errors.push("C-47 skeleton anatomy mismatch");
      if (props.variant === "overlay" && !root.matches(".source-loading-overlay[role=status]")) errors.push("C-47 overlay anatomy mismatch");
      return errors;
    }
  });
})(window);
