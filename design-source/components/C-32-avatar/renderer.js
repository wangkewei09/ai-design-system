(function registerAvatarRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = ["image", "text", "icon", "group", "with-status"];
  var sizes = [24, 32, 40, 48, 64];
  var shapes = ["round", "squircle"];
  var statuses = ["online", "offline"];
  var itemKeys = ["text", "image", "fallback", "icon", "label"];
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-32 variant");
    runtime.assertEnum(props.size, sizes, "C-32 size");
    runtime.assertEnum(props.shape, shapes, "C-32 shape");
    runtime.assertEnum(props.status, statuses, "C-32 status");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-32 label cannot be empty");
    runtime.assert(typeof props.text === "string" && typeof props.fallback === "string" && props.fallback.trim(), "C-32 text/fallback must be strings and fallback cannot be empty");
    runtime.assert(props.image === null || typeof props.image === "string" && props.image.trim(), "C-32 image must be null or a non-empty URL string");
    runtime.assert(props.icon === null || typeof props.icon === "string" && props.icon.trim(), "C-32 icon must be null or a non-empty string");
    runtime.assert(typeof props.loading === "boolean" && typeof props.expanded === "boolean", "C-32 state props must be boolean");
    runtime.assert(Array.isArray(props.items), "C-32 items must be an array");
    runtime.assert(Number.isInteger(props.maxVisible) && props.maxVisible >= 1 && props.maxVisible <= 5, "C-32 maxVisible must be 1–5");
    props.items.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), "C-32 items[" + index + "] must be an object");
      var unknown = Object.keys(item).filter(function (key) { return itemKeys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, "C-32 items[" + index + "] received unsupported fields: " + unknown.join(", "));
      runtime.assert(typeof item.label === "string" && item.label.trim(), "C-32 items[" + index + "].label is required");
    });
    runtime.assert(props.variant === "image" ? Boolean(props.image) : props.image === null, "C-32 image URL is supported only by variant=image and is required there");
    runtime.assert(props.variant === "icon" ? Boolean(props.icon) : props.icon === null, "C-32 icon is supported only by variant=icon and is required there");
    runtime.assert(props.variant === "group" ? props.items.length > 0 : props.items.length === 0, "C-32 items are required only by variant=group");
    runtime.assert(props.variant === "group" || !props.expanded, "C-32 expanded requires variant=group");
  }
  global.B2B.components.canonicalAdapter.define({
    id: "C-32", name: "avatar", styles: ["C-32-avatar/styles.css"], interactive: false, rawProps: true,
    defaults: { variant: "text", text: "林", image: null, fallback: "林", icon: null, size: 32, label: "林七七", shape: "round", loading: false, status: "online", items: [], maxVisible: 5, expanded: false },
    render: function (props, H) { assertProps(props); return H.sourceAvatar(props); },
    bind: function (root, props) {
      function setExpanded(expanded, source) {
        var trigger = root.querySelector("[data-avatar-overflow]");
        var panel = root.querySelector(".avatar-overflow-panel");
        if (!trigger || !panel) return false;
        trigger.setAttribute("aria-expanded", String(expanded)); panel.hidden = !expanded; props.expanded = expanded;
        runtime.emit(root, "b2b:avatar-overflow-change", { expanded: expanded, hiddenCount: Math.max(0, props.items.length - props.maxVisible), source: source });
        return true;
      }
      function click(event) { var trigger = event.target.closest("[data-avatar-overflow]"); if (trigger && root.contains(trigger)) setExpanded(trigger.getAttribute("aria-expanded") !== "true", "pointer"); }
      function keydown(event) { if (event.key === "Escape" && props.expanded) { event.preventDefault(); setExpanded(false, "keyboard"); var trigger = root.querySelector("[data-avatar-overflow]"); if (trigger) trigger.focus(); } }
      function imageError(event) { if (!event.target.matches("[data-avatar-image]")) return; var avatar = event.target.closest(".source-avatar"); if (avatar) { avatar.classList.add("is-fallback"); runtime.emit(root, "b2b:avatar-fallback", { label: avatar.getAttribute("aria-label") }); } }
      root.addEventListener("click", click); root.addEventListener("keydown", keydown); root.addEventListener("error", imageError, true);
      if (props.expanded) setExpanded(true, "api");
      return function () { root.removeEventListener("click", click); root.removeEventListener("keydown", keydown); root.removeEventListener("error", imageError, true); };
    },
    update: "rerender",
    validate: function (root, props) {
      var errors = []; assertProps(props);
      if (props.variant === "group" && !root.matches(".avatar-runtime-group.source-avatar-group[role=group]")) errors.push("C-32 group anatomy mismatch");
      if (props.variant === "with-status" && !root.querySelector(":scope > .avatar-runtime-presence.is-" + props.status)) errors.push("C-32 presence anatomy mismatch");
      if (["image", "text", "icon"].indexOf(props.variant) >= 0 && !root.matches(".source-avatar")) errors.push("C-32 avatar anatomy mismatch");
      if (props.variant === "image" && !root.querySelector("[data-avatar-image]")) errors.push("C-32 image anatomy missing");
      if (props.variant === "group" && root.querySelectorAll(":scope > .source-avatar:not(.is-overflow)").length !== Math.min(props.items.length, props.maxVisible)) errors.push("C-32 visible group count mismatch");
      return errors;
    }
  });
})(window);
