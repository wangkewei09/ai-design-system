(function registerCardRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["basic", "interactive", "selected", "with-cover"];
  var STYLES = ["bordered", "flat", "muted", "radius-small", "radius-medium", "shadow-small", "shadow-medium", "shadow-large", "border-shadow"];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-34 card.variant is unsupported");
    runtime.assert(STYLES.indexOf(props.style) >= 0, "C-34 card.style is unsupported");
    ["title", "body", "meta", "icon"].forEach(function (key) { runtime.assert(typeof props[key] === "string", "C-34 card." + key + " must be a string"); });
    runtime.assert(props.title.trim() && props.body.trim(), "C-34 card title and body must be non-empty");
    runtime.assert(typeof props.draggable === "boolean" && typeof props.headerAction === "boolean" && typeof props.footerAction === "boolean", "C-34 card boolean props are invalid");
    if (props.variant === "interactive") {
      runtime.assert(props.style === "bordered" && !props.draggable && !props.headerAction && !props.footerAction, "C-34 interactive uses the frozen whole-card source without nested actions or drag");
    }
    if (props.variant === "with-cover") runtime.assert(props.style === "bordered" && !props.draggable, "C-34 with-cover uses the frozen bordered non-draggable source");
    return props;
  }

  function bindProductionBridge(root, props) {
    root.setAttribute("data-component-interaction-source", "shared");
    var timer = 0;
    function click(event) {
      if (props.variant === "interactive") {
        global.clearTimeout(timer);
        timer = global.setTimeout(function () {
          runtime.emit(root, "b2b:card-activate", { variant: props.variant });
          runtime.emit(root, "b2b:card-selection-change", { variant: props.variant, selected: root.getAttribute("aria-pressed") === "true" });
        }, 0);
        return;
      }
      var action = event.target.closest && event.target.closest("header button, footer button");
      if (action) runtime.emit(root, "b2b:card-action", { variant: props.variant, action: action.closest("header") ? "header" : "footer" });
    }
    function dragstart() { runtime.emit(root, "b2b:card-drag-start", { variant: props.variant }); }
    function dragend() { runtime.emit(root, "b2b:card-drag-end", { variant: props.variant }); }
    root.addEventListener("click", click); root.addEventListener("dragstart", dragstart); root.addEventListener("dragend", dragend);
    return function cleanup() { global.clearTimeout(timer); root.removeEventListener("click", click); root.removeEventListener("dragstart", dragstart); root.removeEventListener("dragend", dragend); };
  }

  adapter.define({
    id: "C-34", name: "card", styles: ["C-34-card/styles.css"], rawProps: true,
    defaults: { variant: "with-cover", style: "bordered", title: "Universe Design System", body: "Enterprise design language and component library.", meta: "Design system", icon: "description", draggable: false, headerAction: true, footerAction: true },
    render: function render(props, H) { return H.sourceCard(sourceOptions(props)); },
    bind: bindProductionBridge,
    update: function update() { runtime.assert(false, "C-34 card does not support update(); destroy and recreate the instance"); },
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      if (props.variant === "interactive" && !root.matches("button.source-card.is-interactive[aria-pressed]")) errors.push("C-34 interactive anatomy missing");
      if (props.variant !== "interactive" && !root.matches("article.source-design-card")) errors.push("C-34 article anatomy missing");
      if (props.variant === "selected" && root.getAttribute("aria-selected") !== "true") errors.push("C-34 selected semantics missing");
      if (props.variant === "with-cover" && !root.querySelector(":scope > .card-cover")) errors.push("C-34 cover anatomy missing");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-34 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
