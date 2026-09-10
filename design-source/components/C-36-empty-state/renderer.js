(function registerEmptyStateRenderer(global) {
  "use strict";

  var adapter = global.B2B.components.canonicalAdapter;

  function assertSourceProps(props) {
    if (typeof props.title === "boolean" && props.title !== false) {
      throw new Error("[B2B components] C-36 title boolean only accepts false");
    }
    if (typeof props.title === "string" && !props.title.trim()) {
      throw new Error("[B2B components] C-36 title must be non-empty or false");
    }
    if (!props.description.trim()) {
      throw new Error("[B2B components] C-36 description must be non-empty");
    }
    if (props.variant === "not-found" && props.size === "compact") {
      throw new Error("[B2B components] C-36 404 only supports standard size");
    }
  }

  adapter.define({
    id: "C-36",
    name: "emptyState",
    styles: ["C-36-empty-state/styles.css"],
    interactive: false,
    defaults: {
      surface: "white",
      size: "standard",
      title: false,
      description: "暂无数据",
      primary: "",
      secondary: ""
    },
    render: function renderEmptyState(props, H) {
      assertSourceProps(props);
      return H.emptyStateSpec({
        variant: props.variant,
        surface: props.surface,
        compact: props.size === "compact",
        title: props.title,
        description: props.description,
        primary: props.primary,
        secondary: props.secondary
      });
    },
    bind: function bindEmptyStateActions(root, props, runtime) {
      function onClick(event) {
        var action = event.target.closest && event.target.closest(".source-empty-actions > button");
        if (!action || !root.contains(action)) return;
        runtime.emit(root, "b2b:empty-state-action", {
          protocolVersion: runtime.apiProtocolVersion,
          componentId: "C-36",
          variant: props.variant,
          action: action.classList.contains("is-primary") ? "primary" : "secondary",
          label: action.textContent.trim()
        });
      }
      root.addEventListener("click", onClick);
      return function unbindEmptyStateActions() { root.removeEventListener("click", onClick); };
    },
    update: function rejectInPlaceUpdate(nextProps, element, instance, currentProps, runtime) {
      runtime.assert(Object.keys(nextProps).length === 0, "C-36 does not support in-place update; destroy and recreate the instance");
    },
    validate: function validateEmptyState(root, props) {
      var errors = [];
      var illustration = root.querySelector(":scope > .source-empty-illustration");
      var description = root.querySelector(":scope > p");
      var actions = root.querySelector(":scope > .source-empty-actions");
      var buttons = actions ? actions.querySelectorAll(":scope > button") : [];
      var expectedActions = (props.primary ? 1 : 0) + (props.secondary ? 1 : 0);
      if (!root.classList.contains("source-empty-state")) errors.push("canonical empty-state root is missing");
      if (!root.classList.contains("is-" + props.surface)) errors.push("surface class is out of sync");
      var image = illustration && illustration.querySelector("img");
      var asset = props.variant + "-" + props.surface + "-" + props.size + ".png";
      if (!image || !image.src.endsWith("/" + asset) || image.alt !== "") errors.push("Sketch illustration is out of sync");
      if (image && image.complete && image.naturalWidth === 0) errors.push("Sketch illustration failed to load");
      if (root.classList.contains("is-compact") !== (props.size === "compact")) errors.push("size class is out of sync");
      if (!illustration || illustration.getAttribute("aria-hidden") !== "true") errors.push("illustration anatomy or ARIA is missing");
      if (!description) errors.push("description anatomy is missing");
      if (props.title === false && root.querySelector(":scope > strong")) errors.push("title=false must omit title anatomy");
      if (props.title !== false && !root.querySelector(":scope > strong")) errors.push("title anatomy is missing");
      if (!actions || buttons.length !== expectedActions) errors.push("action anatomy is out of sync");
      if (props.primary && (!buttons[0] || !buttons[0].classList.contains("is-primary"))) errors.push("primary action hierarchy is missing");
      return errors;
    }
  });
})(window);
