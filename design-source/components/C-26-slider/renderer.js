(function registerSliderRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-26 renderer requires components/runtime/core.js");

  var variants = ["单滑块", "双滑块", "竖向滑块", "带节点滑块", "输入框联动", "数值图标"];

  function isFiniteNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-26 variant");
    runtime.assert(isFiniteNumber(props.min) && isFiniteNumber(props.max) && props.min < props.max, "C-26 min must be less than max");
    runtime.assert(isFiniteNumber(props.value) && props.value >= props.min && props.value <= props.max, "C-26 value must be within min and max");
    runtime.assert(isFiniteNumber(props.second) && props.second >= props.min && props.second <= props.max, "C-26 second must be within min and max");
    runtime.assert(isFiniteNumber(props.step) && props.step > 0 && props.step <= props.max - props.min, "C-26 step must be greater than zero and no larger than the range");
    runtime.assert(Array.isArray(props.markValues), "C-26 markValues must be an array");
    props.markValues.forEach(function (mark, index) {
      runtime.assert(isFiniteNumber(mark) && mark >= props.min && mark <= props.max, "C-26 markValues[" + index + "] must be within min and max");
      if (index > 0) runtime.assert(mark > props.markValues[index - 1], "C-26 markValues must be strictly increasing and unique");
    });

    if (props.variant === "单滑块") runtime.assert(!props.range, "C-26 单滑块 requires range=false");
    if (props.variant === "双滑块") runtime.assert(props.range, "C-26 双滑块 requires range=true");
    if (["带节点滑块", "输入框联动", "数值图标"].indexOf(props.variant) >= 0) {
      runtime.assert(!props.range, "C-26 " + props.variant + " requires range=false");
    }
    if (props.variant === "带节点滑块") {
      runtime.assert(props.markValues.length >= 2, "C-26 带节点滑块 requires at least two markValues");
    } else {
      runtime.assert(props.markValues.length === 0, "C-26 markValues are supported only by 带节点滑块");
    }
  }

  function sourceProps(props) {
    return Object.assign({}, props, {
      vertical: props.variant === "竖向滑块",
      marks: props.variant === "带节点滑块",
      withInput: props.variant === "输入框联动",
      icons: props.variant === "数值图标",
      state: props.disabled ? "disabled" : null
    });
  }

  function values(root) {
    return Array.from(root.querySelectorAll("[data-slider-range]")).map(function (input) { return Number(input.value); });
  }

  function sameValues(left, right) {
    return left.length === right.length && left.every(function (value, index) { return value === right[index]; });
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    root.dataset.disabled = String(Boolean(props.disabled));
    var previous = values(root);
    var scheduled = false;
    var pendingSource = "range";

    function schedule(source) {
      pendingSource = source || pendingSource;
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(function () {
        scheduled = false;
        var next = values(root);
        if (sameValues(next, previous)) return;
        previous = next;
        runtime.emit(root, "b2b:slider-change", {
          variant: props.variant,
          value: next[0],
          values: next.slice(),
          range: next.length === 2,
          source: pendingSource
        });
      });
    }
    function onInput(event) {
      schedule(event.target.matches("[data-slider-linked]") ? "linked-input" : "range-input");
    }
    function onClick(event) {
      if (event.target.closest(".source-slider-control") && !event.target.closest("[data-slider-range]")) schedule("track");
    }
    root.addEventListener("input", onInput);
    root.addEventListener("click", onClick);
    return function cleanup() {
      root.removeEventListener("input", onInput);
      root.removeEventListener("click", onClick);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-26",
    name: "slider",
    styles: ["C-26-slider/styles.css"],
    defaults: {
      variant: "单滑块",
      min: 0,
      max: 100,
      value: 40,
      second: 75,
      range: false,
      step: 1,
      markValues: [],
      tooltip: true,
      disabled: false
    },
    render: function render(props, H) {
      assertProps(props);
      return H.sourceSlider(sourceProps(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-26 slider does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var inputs = Array.from(root.querySelectorAll("[data-slider-range]"));
      var expectedRange = props.range ? 2 : 1;
      if (!root.matches(".source-slider-spec[data-source-slider]")) errors.push("C-26 root must preserve source-slider anatomy");
      if (!root.querySelector(".source-slider-control") || !root.querySelector(".source-slider-track") || !root.querySelector(".source-slider-geometry")) errors.push("C-26 control, track or geometry anatomy is incomplete");
      if (inputs.length !== expectedRange) errors.push("C-26 range input count mismatch");
      if (inputs[0] && inputs[0].getAttribute("aria-label") !== (props.range ? "范围起点" : "滑块数值")) errors.push("C-26 primary range accessible name mismatch");
      if (props.range && inputs[1] && inputs[1].getAttribute("aria-label") !== "范围终点") errors.push("C-26 secondary range accessible name mismatch");
      if (inputs.some(function (input) { return input.disabled !== props.disabled; })) errors.push("C-26 disabled native semantics mismatch");
      if (root.classList.contains("is-disabled") !== props.disabled) errors.push("C-26 disabled source state mismatch");
      if (props.variant === "竖向滑块" && (!root.classList.contains("is-vertical") || inputs.some(function (input) { return input.getAttribute("aria-orientation") !== "vertical"; }))) errors.push("C-26 vertical anatomy or ARIA mismatch");
      if (props.variant === "带节点滑块" && root.querySelectorAll(".source-slider-mark").length !== props.markValues.length) errors.push("C-26 mark anatomy count mismatch");
      if (props.variant === "输入框联动" && !root.querySelector("[data-slider-linked]")) errors.push("C-26 linked input anatomy is missing");
      if (props.variant === "数值图标" && root.querySelectorAll(":scope > .b2b-icon").length !== 2) errors.push("C-26 endpoint icon anatomy is missing");
      if (!props.tooltip && root.querySelector("[data-slider-output]")) errors.push("C-26 tooltip=false must omit source tooltip anatomy");
      return errors;
    }
  });
})(window);
