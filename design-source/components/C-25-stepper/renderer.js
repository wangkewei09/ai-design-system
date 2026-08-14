(function registerStepperRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-25 renderer requires components/runtime/core.js");

  var variants = ["默认步进器", "窄宽步进器", "长宽步进器", "最小值", "最大值", "错误"];
  var sizes = ["small", "medium", "large"];
  var widths = ["narrow", "default", "wide"];
  var states = ["normal", "disabled", "error"];
  var widthByVariant = {
    "默认步进器": "default",
    "窄宽步进器": "narrow",
    "长宽步进器": "wide",
    "最小值": "default",
    "最大值": "default",
    "错误": "default"
  };

  function stepperElement(root) {
    return root.matches("[data-source-stepper]") ? root : root.querySelector("[data-source-stepper]");
  }

  function currentValue(root) {
    return Number(stepperElement(root).querySelector("[data-stepper-input]").value);
  }

  function sourceState(props) {
    if (props.state === "disabled") return "disabled";
    if (props.variant === "错误") return "error";
    if (props.value <= props.min) return "min";
    if (props.value >= props.max) return "max";
    return "normal";
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-25 variant");
    runtime.assertEnum(props.size, sizes, "C-25 size");
    runtime.assertEnum(props.width, widths, "C-25 width");
    runtime.assertEnum(props.state, states, "C-25 state");
    ["value", "min", "max", "step"].forEach(function (name) {
      runtime.assert(Number.isInteger(props[name]), "C-25 " + name + " must be an integer");
    });
    runtime.assert(props.min >= 0, "C-25 min must be zero or greater; negative values use C-21 number input");
    runtime.assert(props.max > props.min, "C-25 max must be greater than min");
    runtime.assert(props.step > 0, "C-25 step must be greater than zero");
    runtime.assert(props.width === widthByVariant[props.variant], "C-25 " + props.variant + " requires width=" + widthByVariant[props.variant]);
    runtime.assert(props.width !== "narrow" || props.size === "small", "C-25 narrow width requires size=small to preserve the canonical 28px/80px visible input geometry");
    runtime.assert(props.width !== "wide" || props.size === "large", "C-25 wide width requires size=large to preserve the canonical 40px/220px geometry");
    runtime.assert((props.variant === "错误") === (props.state === "error"), "C-25 error state is owned by the 错误 variant");
    if (props.variant !== "错误") runtime.assert(props.value >= props.min && props.value <= props.max, "C-25 value must be within min and max outside the 错误 variant");
  }

  function eventDetail(root, props, source) {
    var value = currentValue(root);
    return {
      variant: props.variant,
      value: value,
      min: props.min,
      max: props.max,
      step: props.step,
      atMin: value <= props.min,
      atMax: value >= props.max,
      source: source
    };
  }

  function bindProductionBridge(root, props) {
    var stepper = stepperElement(root);
    var input = stepper.querySelector("[data-stepper-input]");
    var error = root.querySelector(".stepper-error");
    input.setAttribute("role", "spinbutton");
    input.setAttribute("aria-valuemin", String(props.min));
    input.setAttribute("aria-valuemax", String(props.max));
    input.setAttribute("aria-valuenow", input.value);
    if (error) {
      error.id = runtime.uid("c25-stepper-error");
      input.setAttribute("aria-describedby", error.id);
    }
    root.dataset.variant = props.variant;
    root.dataset.size = props.size;
    root.dataset.width = props.width;
    root.dataset.state = props.state;

    var previousValue = Number(input.value);
    var pending = false;
    var pendingSource = "interaction";
    var holdPoll = null;

    function flush() {
      pending = false;
      var nextValue = Number(input.value);
      input.setAttribute("aria-valuenow", input.value);
      if (nextValue === previousValue) return;
      previousValue = nextValue;
      runtime.emit(root, "b2b:stepper-change", eventDetail(root, props, pendingSource));
    }

    function schedule(source) {
      pendingSource = source;
      if (pending) return;
      pending = true;
      global.queueMicrotask(flush);
    }

    function onClick(event) {
      if (event.target.closest("[data-stepper-step]")) schedule("button");
    }
    function onInput(event) {
      if (event.target.matches("[data-stepper-input]")) schedule("input");
    }
    function onFocusOut(event) {
      if (event.target.matches("[data-stepper-input]")) schedule("blur");
    }
    function onKeyDown(event) {
      if (event.target.matches("[data-stepper-input]") && ["ArrowUp", "ArrowDown", "Home", "End"].indexOf(event.key) >= 0) schedule("keyboard");
    }
    function stopHoldPoll() {
      if (holdPoll !== null) global.clearInterval(holdPoll);
      holdPoll = null;
      schedule("hold");
    }
    function onPointerDown(event) {
      if (!event.target.closest("[data-stepper-step]:not(:disabled)")) return;
      if (holdPoll !== null) global.clearInterval(holdPoll);
      holdPoll = global.setInterval(function () { schedule("hold"); }, 50);
    }

    root.addEventListener("click", onClick);
    root.addEventListener("input", onInput);
    root.addEventListener("focusout", onFocusOut);
    root.addEventListener("keydown", onKeyDown);
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointerup", stopHoldPoll);
    root.addEventListener("pointercancel", stopHoldPoll);
    return function cleanup() {
      if (holdPoll !== null) global.clearInterval(holdPoll);
      root.removeEventListener("click", onClick);
      root.removeEventListener("input", onInput);
      root.removeEventListener("focusout", onFocusOut);
      root.removeEventListener("keydown", onKeyDown);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointerup", stopHoldPoll);
      root.removeEventListener("pointercancel", stopHoldPoll);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-25",
    name: "stepper",
    styles: ["C-25-stepper/styles.css"],
    defaults: {
      variant: "默认步进器",
      value: 5,
      min: 1,
      max: 999,
      step: 1,
      size: "medium",
      width: "default",
      state: "normal"
    },
    render: function render(props, H) {
      assertProps(props);
      return H.stepperSpec(Object.assign({}, props, { state: sourceState(props) }));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-25 stepper does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var stepper = stepperElement(root);
      var input = stepper && stepper.querySelector("[data-stepper-input]");
      var decrement = stepper && stepper.querySelector('[data-stepper-step="-1"]');
      var increment = stepper && stepper.querySelector('[data-stepper-step="1"]');
      var error = root.querySelector(".stepper-error");
      var value = input ? Number(input.value) : NaN;
      if (!stepper || !stepper.matches(".source-stepper[data-source-stepper]")) errors.push("C-25 root must preserve source-stepper anatomy");
      if (!input || !decrement || !increment || stepper.querySelectorAll("[data-stepper-step]").length !== 2) errors.push("C-25 decrement, input or increment anatomy is incomplete");
      if (stepper && (!stepper.classList.contains("is-size-" + props.size) || !stepper.classList.contains("is-width-" + props.width))) errors.push("C-25 size or width class mismatch");
      if (stepper && props.state === "disabled" && !stepper.classList.contains("is-disabled")) errors.push("C-25 disabled state class mismatch");
      if (stepper && props.variant === "错误" && !stepper.classList.contains("is-error")) errors.push("C-25 error state class mismatch");
      if (stepper && (stepper.dataset.min !== String(props.min) || stepper.dataset.max !== String(props.max) || stepper.dataset.step !== String(props.step))) errors.push("C-25 range data mismatch");
      if (input && (input.getAttribute("role") !== "spinbutton" || input.getAttribute("aria-valuemin") !== String(props.min) || input.getAttribute("aria-valuemax") !== String(props.max) || input.getAttribute("aria-valuenow") !== input.value)) errors.push("C-25 spinbutton ARIA mismatch");
      if (props.state === "disabled" && (!input.disabled || !decrement.disabled || !increment.disabled)) errors.push("C-25 disabled semantics mismatch");
      if (props.state !== "disabled" && decrement && decrement.disabled !== (value <= props.min)) errors.push("C-25 decrement boundary mismatch");
      if (props.state !== "disabled" && increment && increment.disabled !== (value >= props.max)) errors.push("C-25 increment boundary mismatch");
      if (props.variant === "错误" && (!error || input.getAttribute("aria-invalid") !== "true" || input.getAttribute("aria-describedby") !== error.id)) errors.push("C-25 error semantics mismatch");
      if (props.variant !== "错误" && error) errors.push("C-25 error text leaked into a non-error variant");
      return errors;
    }
  });
})(window);
