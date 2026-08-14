(function registerDatePickerRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = ["date", "date-range", "week", "month", "quarter", "year", "date-time", "date-time-range"];
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-19 variant");
    runtime.assert(typeof props.value === "string" && typeof props.placeholder === "string" && typeof props.label === "string" && props.label.trim(), "C-19 text props must be strings and label cannot be empty");
    ["open", "disabled", "error", "clearable", "showActions", "timeSeconds"].forEach(function (name) { runtime.assert(typeof props[name] === "boolean", "C-19 " + name + " must be boolean"); });
    var range = props.variant === "date-range" || props.variant === "date-time-range";
    var timed = props.variant === "date-time" || props.variant === "date-time-range";
    if (props.value) {
      var dates = props.value.match(/\d{4}-\d{2}-\d{2}/g) || [];
      runtime.assert(dates.length === (range ? 2 : 1) || ["week", "month", "quarter", "year"].indexOf(props.variant) >= 0, "C-19 value does not match variant granularity");
      if (timed) runtime.assert((props.value.match(/\d{2}:\d{2}(?::\d{2})?/g) || []).length === (range ? 2 : 1), "C-19 timed value requires one time per endpoint");
    }
    runtime.assert(timed || props.timeSeconds === false, "C-19 timeSeconds requires a date-time variant");
  }
  function sourceProps(props) {
    var range = props.variant === "date-range" || props.variant === "date-time-range";
    var timed = props.variant === "date-time" || props.variant === "date-time-range";
    return Object.assign({}, props, {
      mode: ["week", "month", "quarter", "year"].indexOf(props.variant) >= 0 ? props.variant : "date",
      range: range,
      withTime: timed
    });
  }
  global.B2B.components.canonicalAdapter.define({
    id: "C-19", name: "datePicker", rawProps: true,
    styles: ["C-19-date-picker/styles.css", "C-02-basic-button/styles.css"],
    defaults: { variant: "date", value: "2026-07-13", placeholder: "请选择日期", label: "选择日期", open: false, disabled: false, error: false, clearable: true, showActions: true, timeSeconds: false },
    render: function (props, H) { assertProps(props); return H.datePickerSpec(sourceProps(props)); },
    bind: function (root, props) {
      var previousValue = root.dataset.dateValue || "";
      var previousOpen = root.classList.contains("is-open");
      var previousPhase = root.dataset.dateRangePhase || "start";
      var queued = false;
      function flush() {
        queued = false;
        var open = root.classList.contains("is-open");
        var value = root.dataset.dateValue || "";
        var phase = root.dataset.dateRangePhase || "start";
        if (open !== previousOpen) runtime.emit(root, "b2b:date-picker-open", { open: open, variant: props.variant });
        if (value !== previousValue) runtime.emit(root, "b2b:date-picker-change", { value: value, variant: props.variant });
        if (phase !== previousPhase) runtime.emit(root, "b2b:date-picker-phase", { phase: phase, variant: props.variant });
        previousOpen = open; previousValue = value; previousPhase = phase;
      }
      function schedule() { if (!queued) { queued = true; global.queueMicrotask(flush); } }
      root.addEventListener("click", schedule); root.addEventListener("keydown", schedule);
      return function () { root.removeEventListener("click", schedule); root.removeEventListener("keydown", schedule); };
    },
    update: "rerender",
    validate: function (root, props) {
      var errors = []; assertProps(props);
      if (!root.matches(".date-picker-spec[data-date-picker]")) errors.push("C-19 canonical date-picker anatomy missing");
      if (props.variant === "date-time-range") {
        if (root.querySelectorAll(".date-calendar").length !== 1) errors.push("C-19 date-time-range must use one calendar panel");
        if (root.querySelectorAll("[data-date-range-phase]").length !== 2) errors.push("C-19 date-time-range phase controls missing");
      }
      return errors;
    }
  });
})(window);
