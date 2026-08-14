(function registerDrawerRenderer(global) {
  "use strict";

  var components = global.B2B && global.B2B.components;
  var runtime = components && components.runtime;
  if (!runtime) throw new Error("C-46 renderer requires components/runtime/core.js");

  var variants = ["right", "left", "top", "bottom", "detail", "form"];
  var sizes = ["small", "medium", "large"];
  var alignments = ["right", "left"];
  var modeByVariant = {
    right: "overlay",
    left: "overlay-left",
    top: "overlay-top",
    bottom: "overlay-bottom",
    detail: "overlay",
    form: "overlay"
  };

  function assertOptionalText(value, label) {
    if (value === undefined) return;
    runtime.assert(typeof value === "string", label + " must be a string");
    runtime.assert(value.trim().length > 0, label + " cannot be empty");
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-46 variant");
    runtime.assertEnum(props.size, sizes, "C-46 size");
    if (props.align !== undefined) runtime.assertEnum(props.align, alignments, "C-46 align");
    assertOptionalText(props.title, "C-46 title");
    assertOptionalText(props.body, "C-46 body");
    assertOptionalText(props.description, "C-46 description");
    assertOptionalText(props.primary, "C-46 primary");
    assertOptionalText(props.secondary, "C-46 secondary");
    runtime.assert(["top", "bottom"].indexOf(props.variant) < 0 || props.size === "small", "C-46 top/bottom variants require size=small because canonical geometry has one fixed horizontal-drawer height");
    runtime.assert(props.variant !== "form" || props.body === undefined, "C-46 form variant owns its source form content and does not accept body");
    if (props.actions === false) {
      runtime.assert(props.align === undefined && props.primary === undefined && props.secondary === undefined, "C-46 align/primary/secondary require actions=true");
    }
  }

  function factoryOptions(props) {
    return {
      mode: modeByVariant[props.variant],
      size: props.size,
      title: props.title,
      body: props.body,
      description: props.description,
      actions: props.actions,
      align: props.align,
      primary: props.primary,
      secondary: props.secondary,
      form: Boolean(props._form),
      avatar: Boolean(props._avatar),
      tag: Boolean(props._tag),
      operations: Boolean(props._operations),
      tabs: Boolean(props._tabs),
      scroll: Boolean(props._scroll)
    };
  }

  function bindProductionBridge(root, props) {
    var drawer = root.querySelector(":scope > .source-drawer");
    var close = drawer && drawer.querySelector(":scope > header > button[aria-label='关闭']");
    var source = "close";
    var emitted = false;

    function rememberSource(event) {
      if (close && event.target.closest("button") === close) source = "close";
    }

    var observer = new MutationObserver(function () {
      if (!drawer.hidden || emitted) return;
      emitted = true;
      runtime.emit(root, "b2b:drawer-close", {
        variant: props.variant,
        source: source
      });
    });
    observer.observe(drawer, { attributes: true, attributeFilter: ["hidden"] });
    root.addEventListener("click", rememberSource);
    return function cleanup() {
      observer.disconnect();
      root.removeEventListener("click", rememberSource);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-46",
    name: "drawer",
    styles: [
      "C-46-drawer/styles.css",
      "C-10-color-picker/styles.css",
      "C-02-basic-button/styles.css",
      "C-21-input/styles.css",
      "C-32-avatar/styles.css",
      "C-42-tag/styles.css"
    ],
    render: function render(props, helpers) {
      assertProps(props);
      return helpers.drawerSpec(factoryOptions(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-46 drawer does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var drawer = root.querySelector(":scope > .source-drawer");
      var header = drawer && drawer.querySelector(":scope > header");
      var main = drawer && drawer.querySelector(":scope > main");
      var footer = drawer && drawer.querySelector(":scope > footer");
      if (!root.matches(".source-drawer-stage.is-" + modeByVariant[props.variant])) errors.push("C-46 stage mode does not match variant");
      if (!root.querySelector(":scope > .drawer-parent")) errors.push("C-46 parent context anatomy is missing");
      if (!drawer || !drawer.classList.contains("is-" + props.size)) errors.push("C-46 drawer size anatomy is missing");
      if (!header || !main) errors.push("C-46 header or main anatomy is missing");
      if (drawer && header && drawer.getAttribute("aria-label") !== header.querySelector("strong").textContent) errors.push("C-46 accessible title does not match rendered title");
      if (header && !header.querySelector(":scope > button[aria-label='关闭']")) errors.push("C-46 canonical close control is missing");
      if ((props.actions !== false) !== Boolean(footer)) errors.push("C-46 footer anatomy does not match actions prop");
      if (footer && !footer.classList.contains("is-" + (props.align || "right"))) errors.push("C-46 footer alignment does not match align prop");
      if (props._form && root.querySelectorAll(".drawer-form-demo .b2b-input").length !== 6) errors.push("C-46 form variant must preserve six canonical fields");
      if (props._avatar && !header.querySelector(".source-avatar")) errors.push("C-46 detail avatar anatomy is missing");
      if (props._tag && !header.querySelector(".source-tag")) errors.push("C-46 detail tag anatomy is missing");
      if (props._operations && header.querySelectorAll(".drawer-header-actions .b2b-button").length !== 3) errors.push("C-46 header operations anatomy is incomplete");
      if (props._tabs && header.querySelectorAll(".drawer-tabs button").length !== 5) errors.push("C-46 tabs anatomy is incomplete");
      if (props._scroll && !main.classList.contains("is-scroll")) errors.push("C-46 scroll anatomy is missing");
      return errors;
    }
  });
})(window);
