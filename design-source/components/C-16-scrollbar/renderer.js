(function registerScrollbarRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-16 renderer requires components/runtime/core.js");

  var variants = ["vertical-light", "horizontal-light", "vertical-dark", "horizontal-dark", "cross-axis"];
  var appearances = ["default", "thin"];
  var visibilityModes = ["always", "hover-reveal"];
  var sourcePropsByVariant = {
    "vertical-light": { horizontal: false, dark: false, cross: false },
    "horizontal-light": { horizontal: true, dark: false, cross: false },
    "vertical-dark": { horizontal: false, dark: true, cross: false },
    "horizontal-dark": { horizontal: true, dark: true, cross: false },
    "cross-axis": { horizontal: false, dark: false, cross: true }
  };

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-16 variant");
    runtime.assertEnum(props.appearance, appearances, "C-16 appearance");
    runtime.assertEnum(props.visibility, visibilityModes, "C-16 visibility");
    runtime.assert(Array.isArray(props.items), "C-16 items must be a string array");
    runtime.assert(props.items.every(function (item) { return typeof item === "string" && item.trim().length > 0; }), "C-16 items must contain only non-empty strings");
    var minimum = props.variant === "horizontal-light" || props.variant === "horizontal-dark" ? 4 : 6;
    runtime.assert(props.items.length >= minimum, "C-16 " + props.variant + " requires at least " + minimum + " items to guarantee source-backed overflow");
  }

  function scrollbarSnapshot(root) {
    var viewport = root.querySelector("[data-scrollbar-viewport]");
    return {
      scrollTop: Math.round(viewport.scrollTop),
      scrollLeft: Math.round(viewport.scrollLeft),
      maxTop: Math.round(Math.max(0, viewport.scrollHeight - viewport.clientHeight)),
      maxLeft: Math.round(Math.max(0, viewport.scrollWidth - viewport.clientWidth))
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-16",
    name: "scrollbar",
    styles: ["C-16-scrollbar/styles.css"],
    defaults: {},
    rawProps: true,
    render: function renderScrollbar(props, H) {
      assertProps(props);
      return H.scrollbarSpec(Object.assign({}, sourcePropsByVariant[props.variant], {
        appearance: props.appearance,
        visibility: props.visibility,
        items: props.items.slice()
      }));
    },
    bind: function bindScrollbar(root, props, R) {
      root.dataset.variant = props.variant;
      root.dataset.scrollbarAppearance = props.appearance;
      root.dataset.scrollbarVisibility = props.visibility;
      var viewport = root.querySelector("[data-scrollbar-viewport]");
      if (viewport && viewport.dataset.scrollbarBound !== "true") {
        root.dispatchEvent(new CustomEvent("b2b:specimens-rendered", {
          bubbles: true,
          detail: { root: root.parentElement || root }
        }));
      }
      function onScroll() {
        if (props.visibility === "hover-reveal") {
          root.classList.add("is-scrolling");
          global.clearTimeout(root._b2bScrollbarRevealTimer);
          root._b2bScrollbarRevealTimer = global.setTimeout(function () {
            root.classList.remove("is-scrolling");
            root._b2bScrollbarRevealTimer = null;
          }, 480);
        }
        R.emit(root, "b2b:scrollbar-scroll", scrollbarSnapshot(root));
      }
      viewport.addEventListener("scroll", onScroll, { passive: true });
      return function cleanupScrollbar() {
        viewport.removeEventListener("scroll", onScroll);
        global.clearTimeout(root._b2bScrollbarRevealTimer);
        root._b2bScrollbarRevealTimer = null;
        root.classList.remove("is-scrolling");
        if (root._b2bScrollbarResizeObserver) root._b2bScrollbarResizeObserver.disconnect();
        root._b2bScrollbarResizeObserver = null;
        root._b2bUpdateThumbs = null;
      };
    },
    update: function rejectScrollbarUpdate() {
      runtime.assert(false, "C-16 does not support update(); destroy and recreate with a legal variant");
    },
    validate: function validateScrollbar(root, props) {
      var errors = [];
      var viewport = root.querySelector("[data-scrollbar-viewport]");
      var tracks = Array.from(root.querySelectorAll("[data-scrollbar-track]"));
      var thumbs = Array.from(root.querySelectorAll("[data-scrollbar-thumb]"));
      var horizontal = props.variant === "horizontal-light" || props.variant === "horizontal-dark";
      var dark = props.variant === "vertical-dark" || props.variant === "horizontal-dark";
      var cross = props.variant === "cross-axis";
      if (!root.matches("[data-scrollbar-spec]")) errors.push("canonical scrollbar root is missing");
      if (root.dataset.variant !== props.variant) errors.push("scrollbar variant metadata mismatch");
      if (root.dataset.scrollbarAppearance !== props.appearance) errors.push("scrollbar appearance metadata mismatch");
      if (root.dataset.scrollbarVisibility !== props.visibility) errors.push("scrollbar visibility metadata mismatch");
      if (!viewport) errors.push("scrollbar viewport is missing");
      if (tracks.length !== (cross ? 2 : 1)) errors.push("scrollbar track count mismatch");
      if (thumbs.length !== tracks.length) errors.push("scrollbar thumb count mismatch");
      if (root.classList.contains("is-horizontal") !== horizontal) errors.push("scrollbar horizontal class mismatch");
      if (root.classList.contains("is-dark") !== dark) errors.push("scrollbar dark class mismatch");
      if (root.classList.contains("is-cross") !== cross) errors.push("scrollbar cross-axis class mismatch");
      if (root.classList.contains("is-thin") !== (props.appearance === "thin")) errors.push("scrollbar thin class mismatch");
      if (root.classList.contains("is-hover-reveal") !== (props.visibility === "hover-reveal")) errors.push("scrollbar hover-reveal class mismatch");
      if (Boolean(root.querySelector(".scrollbar-corner")) !== cross) errors.push("scrollbar cross-axis corner mismatch");
      var contentSelector = horizontal ? ".scrollbar-wide-content > span" : ".scrollbar-tall-content > span";
      var renderedItems = Array.from(root.querySelectorAll(contentSelector)).map(function (item) { return item.textContent; });
      if (JSON.stringify(renderedItems) !== JSON.stringify(props.items)) errors.push("scrollbar business items mismatch");
      if (root.querySelector(contentSelector + " > *")) errors.push("scrollbar business item markup escaped incorrectly");
      tracks.forEach(function (track) {
        var thumb = track.querySelector("[data-scrollbar-thumb]");
        var axis = track.dataset.axis;
        if (!thumb) return;
        if (thumb.getAttribute("role") !== "scrollbar") errors.push(axis + " thumb role mismatch");
        if (thumb.getAttribute("aria-orientation") !== axis) errors.push(axis + " thumb orientation mismatch");
        if (thumb.getAttribute("aria-valuemin") !== "0") errors.push(axis + " thumb minimum mismatch");
        if (!thumb.hasAttribute("aria-valuemax") || !thumb.hasAttribute("aria-valuenow") || !thumb.hasAttribute("aria-valuetext")) errors.push(axis + " thumb value ARIA missing");
      });
      return errors;
    }
  });
})(window);
