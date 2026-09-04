(function registerTimePickerRenderer(global) {
  "use strict";

  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["time", "range", "12-hour", "24-hour", "with-date"];
  var STATES = ["default", "selected", "disabled", "error"];
  var SIZES = [28, 32, 40];

  function timePattern(seconds) { return seconds ? /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/ : /^([01]\d|2[0-3]):[0-5]\d$/; }
  function dateTimePattern(seconds) { return seconds ? /^\d{4}-(0[1-9]|1[0-2])-([0-2]\d|3[01]) ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/ : /^\d{4}-(0[1-9]|1[0-2])-([0-2]\d|3[01]) ([01]\d|2[0-3]):[0-5]\d$/; }
  function minutes(value) {
    var parts = value.split(":").map(Number);
    return parts[0] * 60 + parts[1] + (parts[2] || 0) / 60;
  }
  function sizeName(size) { return size === 28 ? "small" : size === 40 ? "large" : "medium"; }

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-30 timePicker.variant is unsupported");
    runtime.assert(STATES.indexOf(props.state) >= 0, "C-30 timePicker.state is unsupported");
    runtime.assert(SIZES.indexOf(props.size) >= 0, "C-30 timePicker.size is unsupported");
    runtime.assert(typeof props.value === "string", "C-30 timePicker.value must be a string");
    runtime.assert(typeof props.open === "boolean", "C-30 timePicker.open must be boolean");
    runtime.assert(typeof props.seconds === "boolean", "C-30 timePicker.seconds must be boolean");
    runtime.assert(typeof props.footer === "boolean", "C-30 timePicker.footer must be boolean");
    runtime.assert(typeof props.clearable === "boolean", "C-30 timePicker.clearable must be boolean");
    runtime.assert(Number.isInteger(props.disabledBefore) && props.disabledBefore >= 0 && props.disabledBefore <= 23, "C-30 timePicker.disabledBefore must be an integer from 0 to 23");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-30 timePicker.label must be a non-empty string");
    runtime.assert(props.state !== "disabled" || !props.open, "C-30 disabled state requires open=false");
    runtime.assert(props.state !== "selected" || props.value, "C-30 selected state requires a value");
    runtime.assert(props.variant === "with-date" || props.footer === false, "C-30 footer is only supported by the with-date variant");

    if (props.variant === "with-date") {
      runtime.assert(dateTimePattern(props.seconds).test(props.value), "C-30 with-date value must use YYYY-MM-DD HH:mm" + (props.seconds ? ":ss" : ""));
      runtime.assert(props.size === 32, "C-30 with-date source supports only size=32");
      runtime.assert(props.disabledBefore === 0, "C-30 with-date source does not expose disabledBefore");
    } else if (props.variant === "range") {
      var values = props.value.split(/\s+-\s+/);
      runtime.assert(values.length === 2 && values.every(function (value) { return timePattern(props.seconds).test(value); }), "C-30 range value must contain two valid times separated by ' - '");
      runtime.assert(minutes(values[1]) >= minutes(values[0]), "C-30 range end must not be earlier than start");
      runtime.assert(values.every(function (value) { return Number(value.slice(0, 2)) >= props.disabledBefore; }), "C-30 range value cannot select a disabled hour");
    } else {
      runtime.assert(props.value === "" || timePattern(props.seconds).test(props.value), "C-30 value has an invalid time format");
      if (props.value) runtime.assert(Number(props.value.slice(0, 2)) >= props.disabledBefore, "C-30 value cannot select a disabled hour");
    }

    return {
      variant: props.variant,
      state: props.state,
      size: sizeName(props.size),
      value: props.value,
      open: props.open,
      seconds: props.seconds,
      footer: props.footer,
      clearable: props.clearable,
      disabledBefore: props.disabledBefore,
      label: props.label
    };
  }

  function snapshot(root, variant) {
    var values = variant === "with-date"
      ? [root.querySelector("[data-date-picker]").dataset.dateValue]
      : Array.from(root.matches("[data-time-picker]") ? [root] : root.querySelectorAll("[data-time-picker]")).map(function (picker) { return picker.querySelector("input").value; });
    var open = Array.from(root.querySelectorAll("[data-time-trigger], [data-date-trigger]")).some(function (trigger) { return trigger.getAttribute("aria-expanded") === "true"; });
    return { values: values, value: variant === "range" ? values.join(" - ") : values[0], open: open };
  }

  function bindProductionBridge(root, props) {
    root.setAttribute("data-component-interaction-source", "shared");
    var previous = snapshot(root, props.variant);
    var timer = 0;
    var pendingAction = "";
    function schedule(event) {
      var confirm = event.target.closest && event.target.closest("[data-time-done], [data-date-confirm]");
      var clear = event.target.closest && event.target.closest("[data-time-clear], [data-date-clear]");
      if (confirm) pendingAction = "confirm";
      if (clear) pendingAction = "clear";
      global.clearTimeout(timer);
      timer = global.setTimeout(function () {
        var next = snapshot(root, props.variant);
        if (next.open !== previous.open) runtime.emit(root, next.open ? "b2b:time-open" : "b2b:time-close", { variant: props.variant, open: next.open });
        if (next.value !== previous.value) runtime.emit(root, "b2b:time-change", { variant: props.variant, value: next.value });
        if (pendingAction === "confirm") runtime.emit(root, "b2b:time-confirm", { variant: props.variant, value: next.value });
        if (pendingAction === "clear") runtime.emit(root, "b2b:time-clear", { variant: props.variant, value: next.value });
        pendingAction = "";
        previous = next;
      }, 0);
    }
    root.addEventListener("click", schedule);
    root.addEventListener("input", schedule);
    root.addEventListener("change", schedule);
    root.addEventListener("keydown", schedule);
    return function cleanup() {
      global.clearTimeout(timer);
      root.removeEventListener("click", schedule);
      root.removeEventListener("input", schedule);
      root.removeEventListener("change", schedule);
      root.removeEventListener("keydown", schedule);
    };
  }

  adapter.define({
    id: "C-30",
    name: "timePicker",
    styles: ["C-30-time-picker/styles.css", "C-19-date-picker/styles.css"],
    defaults: { variant: "range", state: "default", size: 32, value: "09:00 - 18:00", open: false, seconds: false, footer: false, clearable: true, disabledBefore: 0, label: "时间范围" },
    rawProps: true,
    render: function render(props, H) { return H.sourceTimePicker(sourceOptions(props)); },
    bind: bindProductionBridge,
    update: function update() { runtime.assert(false, "C-30 timePicker does not support update(); destroy and recreate the instance"); },
    validate: function validate(root, props) {
      var errors = [];
      sourceOptions(props);
      if (props.variant === "with-date") {
        if (!root.matches(".time-calendar-combo[data-time-with-date]") || root.querySelectorAll("[data-date-picker]").length !== 1 || root.querySelector("[data-time-picker]")) errors.push("C-30 with-date must preserve the canonical combined date-time anatomy");
      } else if (props.variant === "range") {
        if (!root.matches(".time-range-demo[data-time-range]") || root.querySelectorAll("[data-time-picker]").length !== 2) errors.push("C-30 range must preserve two canonical time-picker roots");
      } else if (!root.matches(".source-time-picker[data-time-picker]")) errors.push("C-30 time variants must preserve sourceTimePicker anatomy");
      Array.from(root.querySelectorAll("[data-time-trigger], [data-date-trigger]")).forEach(function (trigger) {
        var panel = document.getElementById(trigger.getAttribute("aria-controls"));
        if (panel && trigger.getAttribute("aria-expanded") !== String(!panel.hidden)) errors.push("C-30 trigger/panel ARIA mismatch");
      });
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-30 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
