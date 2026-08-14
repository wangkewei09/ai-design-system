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
    runtime.assert(props.title === false || typeof props.title === "string" && props.title.trim().length > 0, "C-48 title must be a non-empty string or false");
    runtime.assert(typeof props.text === "string", "C-48 text must be a string");
    nonBlankOrEmpty(props.tag, "tag");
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
      tag: props.tag,
      primary: props.primary,
      secondary: props.secondary,
      closable: props.closable,
      icon: props.variant !== "without-icon",
      custom: props.variant === "custom"
    };
  }

  adapter.define({
    id: "C-48",
    name: "notification",
    styles: ["C-48-notification/styles.css", "C-02-basic-button/styles.css"],
    defaults: {
      variant: "information",
      title: "Message",
      text: "This is a message.",
      tag: "",
      primary: "",
      secondary: "",
      closable: true
    },
    render: function renderNotification(props, helpers) {
      return helpers.notificationSpec(sourceProps(props));
    },
    bind: function bindNotificationEvents(root, props, R) {
      var close = root.querySelector(".notification-close");
      function onClick(event) {
        var button = event.target.closest("button");
        if (!button || !root.contains(button)) return;
        if (button === close) {
          R.emit(root, "b2b:notification-close", { variant: props.variant, reason: "dismiss" });
          return;
        }
        if (!button.closest("footer")) return;
        R.emit(root, "b2b:notification-action", {
          variant: props.variant,
          action: button.classList.contains("is-primary") ? "primary" : "secondary",
          label: button.textContent.trim()
        });
      }
      root.addEventListener("click", onClick);
      return function removeNotificationEvents() { root.removeEventListener("click", onClick); };
    },
    update: function rejectNotificationUpdate(next, element, instance, props, R) {
      R.assert(false, "C-48 notification does not support update(); destroy and recreate the instance");
    },
    validate: function validateNotification(root, props) {
      var errors = [];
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
      if (Boolean(root.querySelector(".source-tag")) !== Boolean(props.tag)) errors.push("C-48 tag anatomy mismatch");
      if (root.querySelectorAll("footer .b2b-button").length !== actionCount) errors.push("C-48 action anatomy mismatch");
      return errors;
    }
  });
})(window);
