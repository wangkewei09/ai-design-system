(function registerPlaceholderRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["default", "failure", "custom"];
  var SIZES = [24, 36, 48, 64];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-38 placeholder.variant is unsupported");
    runtime.assert(SIZES.indexOf(props.size) >= 0, "C-38 placeholder.size must be 24, 36, 48 or 64");
    runtime.assert(typeof props.icon === "string" && (props.icon === "" || /^[a-z][a-z0-9_]*$/.test(props.icon)), "C-38 icon must be empty (automatic) or an icon name");
    var fixedIcon = props.variant === "failure" ? "broken_image" : "image";
    runtime.assert(props.variant === "custom" || !props.icon || props.icon === fixedIcon, "C-38 only custom placeholders accept other icons");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-38 placeholder.label must be a non-empty string");
    return props;
  }

  adapter.define({
    id: "C-38", name: "placeholder", styles: ["C-38-placeholder/styles.css"], interactive: false, rawProps: true,
    defaults: { variant: "default", icon: "", size: 36, label: "Image unavailable" },
    render: function render(props, H) { return H.sourcePlaceholder(sourceOptions(props)); },
    update: "rerender",
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      var glyph = props.icon || (props.variant === "failure" ? "broken_image" : "image");
      if (!root.querySelector(".b2b-icon.is-filled") || root.querySelector(".b2b-icon").textContent !== glyph) errors.push("C-38 icon is out of sync");
      if (!root.matches(".source-placeholder.is-" + props.variant)) errors.push("C-38 canonical anatomy mismatch");
      if (root.getAttribute("role") !== "img" || root.getAttribute("aria-label") !== props.label) errors.push("C-38 accessible label mismatch");
      if (Math.round(root.getBoundingClientRect().width) !== props.size || Math.round(root.getBoundingClientRect().height) !== props.size) errors.push("C-38 visible size mismatch");
      return errors;
    }
  });
})(window);
