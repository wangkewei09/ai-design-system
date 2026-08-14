(function registerTimelineRenderer(global) {
  "use strict";

  var components = global.B2B && global.B2B.components;
  var runtime = components && components.runtime;
  if (!runtime) throw new Error("C-43 renderer requires components/runtime/core.js");

  var variants = ["vertical", "horizontal", "alternate", "breakpoint"];
  var spacings = ["compact", "standard", "spacious"];
  var itemStates = ["default", "done", "current", "waiting", "success", "warning", "error", "loading"];
  var itemFields = ["title", "state", "icon", "dot", "time", "datetime", "timePrefix", "tag", "avatars", "avatarOverflow", "person", "description", "inline"];

  function hasOwn(value, key) {
    return Object.prototype.hasOwnProperty.call(value, key);
  }

  function assertOptionalText(value, label, allowFalse) {
    if (allowFalse && value === false) return;
    runtime.assert(typeof value === "string" && value.trim(), label + " must be a non-empty string" + (allowFalse ? " or false" : ""));
  }

  function validateItems(props) {
    runtime.assert(Array.isArray(props.items) && props.items.length > 0, "C-43 items must contain at least one timeline item");
    props.items.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), "C-43 item " + index + " must be an object");
      var unknown = Object.keys(item).filter(function (field) { return itemFields.indexOf(field) < 0; });
      runtime.assert(!unknown.length, "C-43 item " + index + " received unsupported fields: " + unknown.join(", "));
      var state = item.state || "default";
      runtime.assertEnum(state, itemStates, "C-43 item " + index + " state");
      runtime.assert(hasOwn(item, "title"), "C-43 item " + index + " title is required");
      assertOptionalText(item.title, "C-43 item " + index + " title", true);
      if (hasOwn(item, "icon")) assertOptionalText(item.icon, "C-43 item " + index + " icon", false);
      if (hasOwn(item, "dot")) runtime.assert(typeof item.dot === "boolean", "C-43 item " + index + " dot must be boolean");
      runtime.assert(!(item.icon && item.dot), "C-43 item " + index + " icon and dot are mutually exclusive");
      if (hasOwn(item, "time")) assertOptionalText(item.time, "C-43 item " + index + " time", true);
      if (hasOwn(item, "datetime")) assertOptionalText(item.datetime, "C-43 item " + index + " datetime", false);
      if (hasOwn(item, "timePrefix")) runtime.assert(item.timePrefix === false, "C-43 item " + index + " timePrefix only accepts false");
      runtime.assert(item.time !== false || !hasOwn(item, "datetime"), "C-43 item " + index + " datetime requires visible time");
      runtime.assert(item.time !== false || !hasOwn(item, "timePrefix"), "C-43 item " + index + " timePrefix requires visible time");
      if (hasOwn(item, "tag")) assertOptionalText(item.tag, "C-43 item " + index + " tag", false);
      if (hasOwn(item, "avatars")) {
        runtime.assert(Array.isArray(item.avatars) && item.avatars.length > 0, "C-43 item " + index + " avatars must be a non-empty array");
        item.avatars.forEach(function (avatar, avatarIndex) {
          assertOptionalText(avatar, "C-43 item " + index + " avatar " + avatarIndex, false);
        });
      }
      if (hasOwn(item, "avatarOverflow")) runtime.assert(Number.isInteger(item.avatarOverflow) && item.avatarOverflow > 0 && Array.isArray(item.avatars), "C-43 item " + index + " avatarOverflow requires avatars and a positive integer");
      if (hasOwn(item, "person")) assertOptionalText(item.person, "C-43 item " + index + " person", false);
      if (hasOwn(item, "description")) assertOptionalText(item.description, "C-43 item " + index + " description", true);
      if (hasOwn(item, "inline")) runtime.assert(typeof item.inline === "boolean", "C-43 item " + index + " inline must be boolean");
      if (item.inline) {
        runtime.assert(item.title === false, "C-43 item " + index + " inline content requires title=false");
        runtime.assert(item.time === false, "C-43 item " + index + " inline content requires time=false");
        runtime.assert(!item.avatars && !hasOwn(item, "avatarOverflow"), "C-43 item " + index + " inline content does not render avatars");
      }
      runtime.assert(item.title !== false || item.description !== false || item.person || item.tag || item.avatars, "C-43 item " + index + " must expose visible content");
    });
  }

  function validateProps(props) {
    runtime.assertEnum(props.variant, variants, "C-43 variant");
    runtime.assertEnum(props.spacing, spacings, "C-43 spacing");
    runtime.assert(typeof props.collapsible === "boolean", "C-43 collapsible must be boolean");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-43 label cannot be empty");
    validateItems(props);
    runtime.assert(props.variant !== "horizontal" || props.spacing === "standard", "C-43 horizontal variant supports only standard spacing because the source layout has no visible compact or spacious geometry");
    runtime.assert(!props.collapsible || ["vertical", "alternate"].indexOf(props.variant) >= 0, "C-43 collapsible is supported only by vertical and alternate variants");
    runtime.assert(!props.collapsible || props.items.length > 2, "C-43 collapsible requires at least three items");
  }

  function sourceProps(props) {
    return {
      layout: props.variant === "vertical" || props.variant === "breakpoint" ? "right" : props.variant,
      spacing: props.spacing === "compact" ? "small" : props.spacing === "spacious" ? "large" : "medium",
      items: props.items,
      collapsible: props.collapsible,
      breakpoint: props.variant === "breakpoint",
      label: props.label
    };
  }

  components.canonicalAdapter.define({
    id: "C-43",
    name: "timeline",
    styles: ["C-32-avatar/styles.css", "C-42-tag/styles.css", "C-43-timeline/styles.css"],
    defaults: {
      variant: "vertical",
      spacing: "standard",
      items: [{ title: "Event node" }, { title: "Event node" }, { title: "Event node" }],
      collapsible: false,
      label: "时间轴"
    },
    render: function renderTimeline(props, helpers) {
      validateProps(props);
      return helpers.timelineSpec(sourceProps(props));
    },
    bind: function bindTimeline(root) {
      var trigger = root.querySelector("[data-timeline-collapse-trigger]");
      if (!trigger) return undefined;
      var previous = trigger.getAttribute("aria-expanded");
      var observer = new MutationObserver(function () {
        var expanded = trigger.getAttribute("aria-expanded");
        if (expanded === previous) return;
        previous = expanded;
        runtime.emit(root, expanded === "true" ? "b2b:timeline-expand" : "b2b:timeline-collapse", {
          expanded: expanded === "true",
          collapsedCount: Number(root.dataset.collapsedCount || 0)
        });
      });
      observer.observe(trigger, { attributes: true, attributeFilter: ["aria-expanded"] });
      return function cleanupTimelineBridge() { observer.disconnect(); };
    },
    update: function rejectTimelineUpdate() {
      runtime.assert(false, "C-43 timeline does not support update(); destroy and recreate the instance");
    },
    validate: function validateTimeline(root, props) {
      var errors = [];
      if (!root.matches("ol.source-timeline-spec")) errors.push("C-43 root must preserve source timeline anatomy");
      if (root.querySelectorAll(":scope > li:not(.timeline-live):not(.timeline-collapse-item)").length !== props.items.length) errors.push("C-43 item anatomy count mismatch");
      if (root.querySelectorAll(":scope > li.timeline-live[aria-live='polite']").length !== 1) errors.push("C-43 live region is missing");
      if (root.getAttribute("aria-label") !== props.label) errors.push("C-43 aria-label mismatch");
      if (props.variant === "vertical" && !root.matches(".is-right:not(.is-breakpoint)")) errors.push("C-43 vertical source class mismatch");
      if (props.variant === "horizontal" && !root.matches(".is-horizontal")) errors.push("C-43 horizontal source class mismatch");
      if (props.variant === "alternate" && !root.matches(".is-alternate")) errors.push("C-43 alternate source class mismatch");
      if (props.variant === "breakpoint" && !root.matches(".is-right.is-breakpoint")) errors.push("C-43 breakpoint source classes mismatch");
      if (props.collapsible && root.querySelectorAll("[data-timeline-collapse-trigger][aria-expanded='false']").length !== 1) errors.push("C-43 collapsible control is missing or has invalid initial ARIA");
      if (!props.collapsible && root.querySelector("[data-timeline-collapse-trigger]")) errors.push("C-43 unexpected collapse control");
      return errors;
    }
  });
})(window);
