(function registerColorPickerRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;

  function assertCombination(props) {
    if (props.variant === "full") {
      runtime.assert(props.dropdown === false, "C-10 colorPicker.dropdown is only valid when variant is simple");
      return;
    }
    runtime.assert(props.variant === "simple", "C-10 colorPicker.variant must be full or simple");
    if (props.open) runtime.assert(props.dropdown === true, "C-10 colorPicker.open requires dropdown=true when variant is simple");
  }

  function colorSnapshot(root) {
    return {
      value: root.dataset.colorHex || null,
      alpha: Number(root.dataset.colorAlphaValue || 100)
    };
  }

  function bindEvents(root, props) {
    var previousOpen = props.variant === "full" ? root.classList.contains("is-custom-open") : root.classList.contains("is-open");
    var previousColor = colorSnapshot(root);
    var observer = new MutationObserver(function () {
      var nextOpen = props.variant === "full" ? root.classList.contains("is-custom-open") : root.classList.contains("is-open");
      var nextColor = colorSnapshot(root);
      if (nextColor.value && (nextColor.value !== previousColor.value || nextColor.alpha !== previousColor.alpha)) {
        runtime.emit(root, "b2b:color-change", { variant: props.variant, value: nextColor.value, alpha: nextColor.alpha });
      }
      if (nextOpen !== previousOpen) {
        runtime.emit(root, nextOpen ? "b2b:color-picker-open" : "b2b:color-picker-close", { variant: props.variant, dropdown: Boolean(props.dropdown), open: nextOpen });
      }
      previousColor = nextColor;
      previousOpen = nextOpen;
    });
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ["class", "data-color-hex", "data-color-alpha-value"] });
    return function () { observer.disconnect(); };
  }

  function validateGridLayout(root, selector, label, errors) {
    var grid = root.querySelector(selector);
    if (!grid) return;
    var styles = global.getComputedStyle(grid);
    if (styles.display !== "grid") errors.push(label + " color grid must use CSS Grid");
    var template = String(styles.gridTemplateColumns || "").trim();
    var repeat = template.match(/^repeat\(\s*(\d+)\s*,/);
    var columnCount = repeat ? Number(repeat[1]) : template.split(/\s+/).filter(Boolean).length;
    if (columnCount !== 6) errors.push(label + " color grid must render six columns");
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-10",
    name: "colorPicker",
    styles: ["C-10-color-picker/styles.css"],
    defaults: { variant: "full", dropdown: false, open: false },
    render: function render(props, H) {
      assertCombination(props);
      return H.sourceColorPicker({
        variant: props.variant,
        dropdown: props.dropdown,
        open: props.open
      });
    },
    bind: bindEvents,
    update: function update() {
      runtime.assert(false, "C-10 colorPicker does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      if (props.variant === "full" && (!root.matches(".color-picker-spec.is-full") || !root.querySelector(".color-grid.is-full-grid") || !root.querySelector(".color-custom-panel"))) errors.push("full color picker requires preset palette and custom panel");
      if (props.variant === "full" && root.classList.contains("is-custom-open") !== props.open) errors.push("full color picker open state mismatch");
      if (props.variant === "simple" && !root.querySelector(".color-grid.is-simple-grid")) errors.push("simple color picker requires compact preset palette");
      if (props.variant === "simple" && props.dropdown && (!root.matches("[data-simple-color-picker]") || !root.querySelector("[data-color-trigger]") || !root.querySelector("[data-simple-color-panel]"))) errors.push("simple dropdown requires source trigger, controller and panel anatomy");
      if (props.variant === "simple" && !props.dropdown && !root.matches(".color-picker-spec.is-simple")) errors.push("simple inline picker must render the source inline palette");
      if (props.variant === "simple" && props.dropdown && root.classList.contains("is-open") !== props.open) errors.push("simple dropdown open state mismatch");
      validateGridLayout(root, props.variant === "full" ? ".color-grid.is-full-grid" : ".color-grid.is-simple-grid", props.variant, errors);
      return errors;
    }
  });
})(window);
