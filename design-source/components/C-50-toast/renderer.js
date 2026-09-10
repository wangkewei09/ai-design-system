(function registerToastRenderer(global) {
  "use strict";

  var components = global.B2B && global.B2B.components;
  var runtime = components && components.runtime;
  if (!runtime) throw new Error("C-50 renderer requires components/runtime/core.js");

  var variants = ["information", "success", "warning", "error", "loading"];

  function hasOwn(value, key) {
    return Object.prototype.hasOwnProperty.call(value, key);
  }

  function assertOptionalLabel(value, label) {
    runtime.assert(value === null || typeof value === "string", label + " must be string or null");
    if (typeof value === "string") runtime.assert(value.trim(), label + " cannot be empty");
  }

  function validateProps(props) {
    runtime.assertEnum(props.variant, variants, "C-50 variant");
    runtime.assertEnum(props.placement, ["inline", "top-center", "top-right", "bottom-center", "bottom-right"], "C-50 placement");
    runtime.assert(typeof props.text === "string" && props.text.trim(), "C-50 text cannot be empty");
    assertOptionalLabel(props.action, "C-50 action");
    assertOptionalLabel(props.secondAction, "C-50 secondAction");
    runtime.assert(!props.secondAction || props.action, "C-50 secondAction requires a primary action");
    runtime.assert(typeof props.closable === "boolean", "C-50 closable must be boolean");
    runtime.assert(typeof props.multiline === "boolean", "C-50 multiline must be boolean");
    runtime.assert(typeof props.showIcon === "boolean", "C-50 showIcon must be boolean");
    runtime.assert(Number.isInteger(props.duration), "C-50 duration must be an integer number of milliseconds");
    runtime.assert(props.duration === 0 || props.duration >= 3000 && props.duration <= 10000, "C-50 duration must be 0 or between 3000 and 10000 milliseconds");
    runtime.assert(props.variant !== "loading" || props.duration === 0, "C-50 loading is persistent and requires duration=0");
    runtime.assert(!props.action || props.duration === 0 || props.duration >= 6000, "C-50 actionable toast duration must be 0 or at least 6000 milliseconds");
    runtime.assert(props.variant === "loading" || props.duration > 0 || props.closable, "C-50 persistent non-loading toast requires a close control");
  }

  components.canonicalAdapter.define({
    id: "C-50",
    name: "toast",
    rawProps: true,
    styles: ["C-50-toast/styles.css", "C-02-basic-button/styles.css"],
    interactive: false,
    defaults: {
      variant: "information",
      text: "This is a global prompt for a message",
      action: null,
      secondAction: null,
      closable: true,
      multiline: false,
      showIcon: true,
      duration: 4000,
      placement: "inline"
    },
    render: function renderToast(props, helpers) {
      validateProps(props);
      return helpers.sourceToast({
        variant: props.variant,
        text: props.text,
        action: props.action,
        secondAction: props.secondAction,
        closable: props.closable,
        multiline: props.multiline,
        icon: props.showIcon,
        placement: props.placement
      });
    },
    bind: function bindToast(root, props) {
      return global.B2BDesignSource.bindSourceToast(root, { duration: props.duration });
    },
    update: function rejectToastUpdate() {
      runtime.assert(false, "C-50 toast does not support update(); destroy and recreate the instance");
    },
    validate: function validateToast(owner, props) {
      var errors = [];
      var root = owner.matches(".source-toast-owner") ? (document.getElementById(owner.getAttribute("aria-owns")) || owner.querySelector("[data-source-toast]")) : owner;
      if (!root) return ["C-50 surface missing"];
      if (props.placement !== "inline" && owner.dataset.toastPlacement !== props.placement) errors.push("C-50 placement owner mismatch");
      if (owner.getAttribute("aria-owns") && (!root.parentElement || root.parentElement.dataset.toastViewport !== props.placement || root.parentElement.parentElement !== document.body)) errors.push("C-50 viewport portal ownership mismatch");
      var sourceKind = props.variant === "information" ? "info" : props.variant;
      var text = root.querySelector(":scope > [data-source-toast-text]");
      var actions = root.querySelectorAll(":scope > [data-source-toast-actions] > [data-source-toast-action]");
      var close = root.querySelector(":scope > [data-source-toast-close]");
      var expectedActions = Number(Boolean(props.action)) + Number(Boolean(props.secondAction));
      if (!root.matches(".toast-spec.source-toast[data-source-toast][role='status'][aria-live='polite']")) errors.push("C-50 root must preserve canonical toast anatomy");
      if (!root.classList.contains("is-" + sourceKind)) errors.push("C-50 semantic source class mismatch");
      if (root.classList.contains("is-multiline") !== props.multiline) errors.push("C-50 multiline source class mismatch");
      if (!text || text.textContent.trim() !== props.text.trim()) errors.push("C-50 text mismatch");
      if (actions.length !== expectedActions) errors.push("C-50 action anatomy count mismatch");
      if (Boolean(close) !== props.closable) errors.push("C-50 close anatomy mismatch");
      if (props.showIcon !== Boolean(root.querySelector(":scope > .b2b-icon"))) errors.push("C-50 icon anatomy mismatch");
      if (hasOwn(props, "duration") && props.variant === "loading" && props.duration !== 0) errors.push("C-50 loading timer mismatch");
      return errors;
    }
  });
})(window);
