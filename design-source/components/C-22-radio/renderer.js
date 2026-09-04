(function registerRadioRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-22 renderer requires components/runtime/core.js");

  var variants = ["基础单选", "按钮型单选"];
  var layouts = ["vertical", "horizontal", "list"];
  var sizes = ["small", "medium", "large"];

  function assertStringArray(values, label, allowEmpty) {
    runtime.assert(Array.isArray(values), label + " must be an array");
    if (!allowEmpty) runtime.assert(values.length > 0, label + " cannot be empty");
    values.forEach(function (value, index) {
      runtime.assert(typeof value === "string" && value.trim(), label + " item " + index + " must be a non-empty string");
    });
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-22 variant");
    runtime.assertEnum(props.layout, layouts, "C-22 layout");
    runtime.assertEnum(props.size, sizes, "C-22 size");
    assertStringArray(props.labels, "C-22 labels", false);
    runtime.assert(props.labels.length >= 2, "C-22 requires at least two directly comparable options");
    assertStringArray(props.values, "C-22 values", true);
    runtime.assert(Number.isInteger(props.selected), "C-22 selected must be an integer index");
    runtime.assert(props.selected >= -1 && props.selected < props.labels.length, "C-22 selected must be -1 or an existing option index");
    runtime.assert(typeof props.groupLabel === "string" && props.groupLabel.trim(), "C-22 groupLabel cannot be empty");
    if (props.values.length) {
      runtime.assert(props.variant === "按钮型单选", "C-22 values are supported only by 按钮型单选");
      runtime.assert(props.values.length === props.labels.length, "C-22 values must match labels length");
      runtime.assert(new Set(props.values).size === props.values.length, "C-22 values must be unique");
    }
    if (props.variant === "基础单选") {
      runtime.assert(props.size === "medium", "C-22 基础单选 uses its fixed 16px source control and requires size=medium");
      runtime.assert(!props.disabled, "C-22 基础单选 canonical group factory does not expose a controlled disabled state");
    } else {
      runtime.assert(props.layout === "vertical", "C-22 按钮型单选 does not expose basic-radio layout modes");
      runtime.assert(!props.long, "C-22 按钮型单选 truncates long labels automatically and does not use long=true");
    }
  }

  function sourceProps(props) {
    if (props.variant === "按钮型单选") {
      var buttonProps = {
        labels: props.labels,
        selected: props.selected,
        size: props.size,
        state: props.disabled ? "disabled" : "default",
        groupLabel: props.groupLabel
      };
      if (props.values.length) buttonProps.values = props.values;
      return buttonProps;
    }
    return {
      labels: props.labels,
      selected: props.selected,
      horizontal: props.layout === "horizontal",
      list: props.layout === "list",
      long: props.long
    };
  }

  function selectedIndex(root) {
    return Array.from(root.querySelectorAll('input[type="radio"]')).findIndex(function (input) { return input.checked; });
  }

  function decodeHtml(value) {
    var field = document.createElement("textarea");
    field.innerHTML = String(value);
    return field.value;
  }

  function eventDetail(root, props) {
    var index = selectedIndex(root);
    var input = index >= 0 ? root.querySelectorAll('input[type="radio"]')[index] : null;
    var copy = input && input.parentElement.querySelector(".radio-copy, .radio-button > span");
    var label = copy ? copy.textContent : null;
    return {
      variant: props.variant,
      selectedIndex: index,
      label: label,
      value: input ? (props.variant === "按钮型单选" ? input.value : label) : null
    };
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    root.dataset.layout = props.layout;
    root.dataset.size = props.size;
    root.setAttribute("aria-label", decodeHtml(props.groupLabel));
    if (props.disabled) root.setAttribute("aria-disabled", "true");

    function onChange(event) {
      if (!event.target.matches('input[type="radio"]')) return;
      global.queueMicrotask(function () {
        runtime.emit(root, "b2b:radio-change", eventDetail(root, props));
      });
    }
    root.addEventListener("change", onChange);
    return function cleanup() { root.removeEventListener("change", onChange); };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-22",
    name: "radio",
    styles: ["C-22-radio/styles.css"],
    defaults: {
      variant: "基础单选",
      labels: ["Option 1", "Option 2", "Option 3"],
      values: [],
      selected: 0,
      layout: "vertical",
      long: false,
      size: "medium",
      disabled: false,
      groupLabel: "单选选项"
    },
    render: function render(props, H) {
      assertProps(props);
      return props.variant === "按钮型单选"
        ? H.radioButtonGroup(sourceProps(props))
        : H.radioGroupSpec(sourceProps(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-22 radio does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var inputs = root.querySelectorAll('input[type="radio"]');
      var checked = root.querySelectorAll('input[type="radio"]:checked');
      if (root.getAttribute("role") !== "radiogroup") errors.push("C-22 root must preserve radiogroup semantics");
      if (root.getAttribute("aria-label") !== decodeHtml(props.groupLabel)) errors.push("C-22 group accessible label mismatch");
      if (inputs.length !== props.labels.length) errors.push("C-22 option anatomy count mismatch");
      if (checked.length > 1) errors.push("C-22 radiogroup contains multiple checked inputs");
      if (props.variant === "基础单选") {
        if (!root.matches(".radio-group-spec")) errors.push("C-22 基础单选 must preserve radio-group-spec anatomy");
        if (root.querySelectorAll(".radio-spec > input + .radio-control + .radio-copy").length !== props.labels.length) errors.push("C-22 basic option anatomy is incomplete");
        if (root.classList.contains("is-horizontal") !== (props.layout === "horizontal")) errors.push("C-22 horizontal layout mismatch");
        if (root.classList.contains("is-list") !== (props.layout === "list")) errors.push("C-22 list layout mismatch");
        if (root.querySelectorAll(".radio-spec.is-long").length !== (props.long ? props.labels.length : 0)) errors.push("C-22 long-copy alignment mismatch");
        if (root.querySelectorAll(".radio-label-tooltip[role='tooltip']").length !== (props.long ? props.labels.length : 0)) errors.push("C-22 basic long-copy Tooltip anatomy mismatch");
      } else {
        if (!root.matches(".radio-button-group[data-radio-button-group]")) errors.push("C-22 按钮型单选 must preserve radio-button-group anatomy");
        if (!root.classList.contains("is-" + props.size)) errors.push("C-22 button size class mismatch");
        if (root.querySelectorAll(".radio-button > input + span").length !== props.labels.length) errors.push("C-22 button option anatomy is incomplete");
        if (root.querySelectorAll(".radio-button > .radio-label-tooltip[role='tooltip']").length !== props.labels.length) errors.push("C-22 button Tooltip anatomy is incomplete");
        if (props.disabled && (root.querySelectorAll("input:disabled").length !== props.labels.length || root.getAttribute("aria-disabled") !== "true")) errors.push("C-22 disabled semantics mismatch");
      }
      Array.from(inputs).forEach(function (input) {
        var tooltipId = input.getAttribute("aria-describedby");
        if (tooltipId && !root.querySelector("#" + tooltipId)) errors.push("C-22 Tooltip description target is missing");
      });
      return errors;
    }
  });
})(window);
