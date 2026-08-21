(function registerColorPickerRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var sizePixels = { mini: 24, small: 28, medium: 32, large: 36 };

  function assertCombination(props) {
    runtime.assert(["full", "simple", "value"].indexOf(props.variant) >= 0, "C-10 colorPicker.variant must be full, simple or value");
    runtime.assert(["swatch", "swatch-value"].indexOf(props.trigger) >= 0, "C-10 colorPicker.trigger must be swatch or swatch-value");
    runtime.assert(Object.prototype.hasOwnProperty.call(sizePixels, props.size), "C-10 colorPicker.size must be mini, small, medium or large");
    runtime.assert(/^#[0-9A-F]{6}$/i.test(props.value), "C-10 colorPicker.value must be a six-digit HEX color");
    runtime.assert(Number.isFinite(props.alpha) && props.alpha >= 0 && props.alpha <= 100, "C-10 colorPicker.alpha must be between 0 and 100");
    runtime.assert(!(props.disabled && props.open), "C-10 colorPicker cannot be disabled and open at the same time");
  }

  function colorSnapshot(root) {
    return { value: root.dataset.colorHex || null, alpha: Number(root.dataset.colorAlphaValue || 100) };
  }

  function eventDetail(root, props, extra) {
    var color = colorSnapshot(root);
    return Object.assign({
      variant: props.variant,
      trigger: props.trigger,
      size: props.size,
      value: color.value,
      alpha: color.alpha,
      transparent: color.alpha === 0,
      none: color.alpha === 0 && color.value === "#000000"
    }, extra || {});
  }

  function bindEvents(root, props) {
    var previousOpen = root.classList.contains("is-open");
    var previousColor = colorSnapshot(root);
    var observer = new MutationObserver(function () {
      var nextOpen = root.classList.contains("is-open");
      var nextColor = colorSnapshot(root);
      if (nextColor.value && (nextColor.value !== previousColor.value || nextColor.alpha !== previousColor.alpha)) {
        props.value = nextColor.value;
        props.alpha = nextColor.alpha;
        runtime.emit(root, "b2b:color-change", eventDetail(root, props));
      }
      if (nextOpen !== previousOpen) {
        props.open = nextOpen;
        runtime.emit(root, nextOpen ? "b2b:color-picker-open" : "b2b:color-picker-close", eventDetail(root, props, { open: nextOpen }));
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
    if (columnCount !== 6) errors.push(label + " color grid must render six columns; received " + template);
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-10",
    name: "colorPicker",
    styles: ["C-10-color-picker/styles.css"],
    defaults: { variant: "full", trigger: "swatch-value", size: "medium", value: "#004CFF", alpha: 100, open: false, disabled: false },
    render: function render(props, H) {
      props.value = String(props.value).toUpperCase();
      assertCombination(props);
      return H.sourceColorPicker({
        panelModel: props.variant,
        trigger: props.trigger,
        size: props.size,
        value: props.value,
        alpha: props.alpha,
        open: props.open,
        disabled: props.disabled
      });
    },
    bind: bindEvents,
    update: "rerender",
    validate: function validate(root, props) {
      var errors = [];
      var trigger = root.querySelector(":scope > [data-color-trigger]");
      var panel = root.querySelector(":scope > [data-color-panel]");
      if (!root.matches("[data-color-picker-control][data-color-picker]")) errors.push("color picker canonical control root is missing");
      if (!trigger || !panel) errors.push("color picker requires one trigger and one controlled panel");
      if (trigger && panel && trigger.getAttribute("aria-controls") !== panel.id) errors.push("trigger aria-controls must reference the panel");
      if (trigger && trigger.getAttribute("aria-expanded") !== String(props.open)) errors.push("trigger aria-expanded mismatch");
      if (panel && panel.getAttribute("aria-hidden") !== String(!props.open)) errors.push("panel aria-hidden mismatch");
      if (root.classList.contains("is-open") !== props.open) errors.push("controlled open state mismatch");
      if (root.dataset.colorModel !== props.variant || root.dataset.colorTriggerVariant !== props.trigger || root.dataset.colorSize !== props.size) errors.push("orthogonal prop markers mismatch");
      if (props.trigger === "swatch" && trigger && trigger.querySelector("[data-color-output]")) errors.push("swatch trigger must not render a value label");
      if (props.trigger === "swatch-value" && trigger && !trigger.querySelector("[data-color-output]")) errors.push("swatch-value trigger requires a value label");
      if (props.variant === "full" && (!root.querySelector(".color-grid.is-full-grid") || !root.querySelector("[data-color-more]") || !root.querySelector("[data-color-custom]"))) errors.push("full panel requires presets, More color and adjustment anatomy");
      if (props.variant === "simple" && (!root.querySelector(".color-grid.is-simple-grid") || root.querySelector("[data-color-custom]"))) errors.push("simple panel must contain only the compact preset grid");
      if (props.variant === "value" && (!root.querySelector("[data-color-custom]") || root.querySelector(".color-grid"))) errors.push("value panel must contain adjustment anatomy without presets");
      if (props.variant !== "value") validateGridLayout(root, ".color-grid", props.variant, errors);
      if (trigger && Math.round(trigger.getBoundingClientRect().height) !== sizePixels[props.size]) errors.push(props.size + " trigger height must be " + sizePixels[props.size] + "px");
      if (props.disabled && trigger && !trigger.disabled) errors.push("disabled prop must disable the trigger");
      if (root.dataset.colorHex !== String(props.value).toUpperCase() || Number(root.dataset.colorAlphaValue) !== props.alpha) errors.push("controlled color value mismatch");
      return errors;
    }
  });
})(window);
