(function registerNotificationRenderer(global) {
  "use strict";

  var adapter = global.B2B.components.canonicalAdapter;
  var runtime = global.B2B.components.runtime;
  var variants = ["information", "success", "warning", "error", "without-icon", "custom"];
  var tones = {
    information: "info",
    success: "success",
    warning: "warning",
    error: "error",
    "without-icon": "info",
    custom: "info"
  };

  function nonBlankOrEmpty(value, label) {
    runtime.assert(typeof value === "string", "C-48 " + label + " must be a string");
    runtime.assert(!value || value.trim().length > 0, "C-48 " + label + " cannot contain whitespace only");
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-48 variant");
    runtime.assertEnum(props.placement, ["inline", "top-right", "bottom-right"], "C-48 placement");
    runtime.assert([0, 4000, 6000, 8000].indexOf(props.duration) >= 0, "C-48 duration must be 0, 4000, 6000 or 8000");
    runtime.assert(props.closable || props.duration > 0, "C-48 non-closable notification requires auto-dismiss duration");
    runtime.assert(props.title === false || typeof props.title === "string" && props.title.trim().length > 0, "C-48 title must be a non-empty string or false");
    runtime.assert(typeof props.text === "string", "C-48 text must be a string");
    nonBlankOrEmpty(props.primary, "primary");
    nonBlankOrEmpty(props.secondary, "secondary");
    runtime.assert(typeof props.closable === "boolean", "C-48 closable must be boolean");
    runtime.assert(!props.secondary || Boolean(props.primary), "C-48 secondary action requires a primary action");
  }

  function sourceProps(props) {
    assertProps(props);
    return {
      kind: tones[props.variant],
      title: props.title,
      text: props.text,
      primary: props.primary,
      secondary: props.secondary,
      closable: props.closable,
      placement: props.placement,
      icon: props.variant !== "without-icon",
      custom: props.variant === "custom"
    };
  }

  adapter.define({
    id: "C-48",
    name: "notification",
    rawProps: true,
    interactive: false,
    styles: ["C-48-notification/styles.css", "C-02-basic-button/styles.css"],
    defaults: {
      variant: "information",
      title: "Message",
      text: "This is a message.",
      primary: "",
      secondary: "",
      closable: true,
      duration: 4000,
      placement: "top-right"
    },
    render: function renderNotification(props, helpers) {
      return helpers.notificationSpec(sourceProps(props));
    },
    bind: function bindNotification(root, props) {
      return global.B2BDesignSource.bindSourceNotification(root, { duration: props.duration, variant: props.variant });
    },
    update: function rejectNotificationUpdate(next, element, instance, props, R) {
      R.assert(false, "C-48 notification does not support update(); destroy and recreate the instance");
    },
    validate: function validateNotification(owner, props) {
      var errors = [];
      var root = owner.matches(".source-notification-owner") ? (document.getElementById(owner.getAttribute("aria-owns")) || owner.firstElementChild) : owner;
      if (!root) return ["C-48 surface missing"];
      if (props.placement !== "inline" && owner.dataset.notificationPlacement !== props.placement) errors.push("C-48 placement owner mismatch");
      if (owner.hasAttribute("aria-owns") && (root.parentElement.dataset.notificationViewport !== props.placement || root.parentElement.parentElement !== document.body)) errors.push("C-48 portal ownership mismatch");
      var expectedTone = tones[props.variant];
      var icon = root.querySelector(":scope > .b2b-icon");
      var close = root.querySelector(".notification-close");
      var title = root.querySelector(":scope > div > strong");
      var body = root.querySelector(":scope > div > p");
      var actionCount = Number(Boolean(props.primary)) + Number(Boolean(props.secondary));
      if (!root.matches("article.notification-spec.source-notification.is-" + expectedTone + '[role="status"]')) errors.push("C-48 canonical notification anatomy or tone mismatch");
      if (Boolean(icon) !== (props.variant !== "without-icon" && props.variant !== "custom")) errors.push("C-48 icon anatomy mismatch");
      if (root.classList.contains("is-custom") !== (props.variant === "custom")) errors.push("C-48 custom anatomy mismatch");
      if (Boolean(root.querySelector(".notification-custom-area")) !== (props.variant === "custom")) errors.push("C-48 custom area mismatch");
      if (Boolean(close) !== props.closable) errors.push("C-48 close anatomy mismatch");
      if (close && close.getAttribute("aria-label") !== "关闭通知") errors.push("C-48 close accessible name mismatch");
      if (Boolean(title) !== (props.title !== false)) errors.push("C-48 title anatomy mismatch");
      if (Boolean(body) !== Boolean(props.text)) errors.push("C-48 body anatomy mismatch");
      if (root.querySelector(".source-tag")) errors.push("C-48 tags are not supported");
      if (root.querySelectorAll("footer .b2b-button").length !== actionCount) errors.push("C-48 action anatomy mismatch");
      return errors;
    }
  });
})(window);
