(function registerBadgeRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["dot", "character-solid", "character-plain", "icon-status", "corner-triangle", "corner-rectangle", "corner-flag"];
  var COLORS = ["red", "gray", "green", "blue"];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-33 badge.variant is unsupported");
    runtime.assert(COLORS.indexOf(props.color) >= 0, "C-33 badge.color is unsupported");
    runtime.assert(typeof props.text === "string", "C-33 badge.text must be a string");
    runtime.assert(typeof props.icon === "string", "C-33 badge.icon must be a string");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-33 badge.label must be a non-empty string");
    if (props.variant === "dot") {
      runtime.assert([6, 8, 10].indexOf(props.size) >= 0, "C-33 dot size must be 6, 8 or 10");
      runtime.assert(["fill", "inner-stroke", "fill-stroke"].indexOf(props.appearance) >= 0, "C-33 dot appearance is unsupported");
    } else {
      runtime.assert(props.size === 14, "C-33 non-dot variants require size=14");
    }
    if (props.variant === "character-solid") {
      runtime.assert(props.text.trim() && (props.text === "…" || Array.from(props.text).length <= 3), "C-33 character-solid text must contain at most three characters or …");
      runtime.assert(["fill", "fill-stroke"].indexOf(props.appearance) >= 0, "C-33 character-solid appearance is unsupported");
    }
    if (props.variant === "character-plain") {
      runtime.assert(props.text.trim(), "C-33 character-plain text is required");
      runtime.assert(["light", "dark"].indexOf(props.appearance) >= 0, "C-33 character-plain appearance is unsupported");
    }
    if (props.variant === "icon-status") {
      runtime.assert(props.icon.trim(), "C-33 icon-status icon is required");
      runtime.assert(["fill", "fill-stroke"].indexOf(props.appearance) >= 0, "C-33 icon-status appearance is unsupported");
    }
    if (props.variant.indexOf("corner-") === 0) {
      runtime.assert(props.color === "red" && props.appearance === "fill", "C-33 corner badges use the frozen red fill source");
    }
    return props;
  }

  adapter.define({
    id: "C-33",
    name: "badge",
    styles: ["C-33-badge/styles.css"],
    interactive: false,
    rawProps: true,
    defaults: { variant: "character-solid", color: "red", size: 14, text: "99+", icon: "check", appearance: "fill", label: "99 unread items" },
    render: function render(props, H) { return H.sourceBadge(sourceOptions(props)); },
    bind: function bind(root, props) { root.setAttribute("role", "img"); root.setAttribute("aria-label", props.label); },
    update: "rerender",
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      if (props.variant === "character-plain" && !root.matches(".badge-plain-number")) errors.push("C-33 character-plain anatomy missing");
      else if (props.variant.indexOf("corner-") === 0 && !root.matches(".source-corner-badge.is-" + props.variant.slice(7))) errors.push("C-33 corner anatomy missing");
      else if (["dot", "character-solid", "icon-status"].indexOf(props.variant) >= 0 && !root.matches(".source-badge")) errors.push("C-33 badge anatomy missing");
      if (root.getAttribute("role") !== "img" || root.getAttribute("aria-label") !== props.label) errors.push("C-33 accessible label mismatch");
      return errors;
    }
  });
})(window);
