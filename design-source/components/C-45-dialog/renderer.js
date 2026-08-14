(function registerDialogRenderer(global) {
  "use strict";
  var components = global.B2B.components;
  var runtime = components.runtime;
  var variants = ["confirmation", "form", "task", "destructive"];
  var sizes = ["small", "medium", "large", "extra-large"];
  var fieldKeys = ["label", "value", "placeholder"];
  var taskKeys = ["label", "checked"];
  var defaults = { variant: "confirmation", title: "确认操作？", body: "完成后将立即生效。", description: "", size: "small", open: false, closable: true, closeOnBackdrop: true, closeOnEscape: true, confirmLabel: "确认", cancelLabel: "取消", fields: [], items: [] };
  function assertItems(items, keys, label) {
    runtime.assert(Array.isArray(items), label + " must be an array");
    items.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), label + "[" + index + "] must be an object");
      var unknown = Object.keys(item).filter(function (key) { return keys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, label + "[" + index + "] received unsupported fields: " + unknown.join(", "));
      runtime.assert(typeof item.label === "string" && item.label.trim(), label + "[" + index + "].label is required");
    });
  }
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-45 variant"); runtime.assertEnum(props.size, sizes, "C-45 size");
    ["title", "body", "description", "confirmLabel", "cancelLabel"].forEach(function (name) { runtime.assert(typeof props[name] === "string", "C-45 " + name + " must be a string"); });
    runtime.assert(props.title.trim() && props.confirmLabel.trim(), "C-45 title and confirmLabel cannot be empty");
    ["open", "closable", "closeOnBackdrop", "closeOnEscape"].forEach(function (name) { runtime.assert(typeof props[name] === "boolean", "C-45 " + name + " must be boolean"); });
    assertItems(props.fields, fieldKeys, "C-45 fields"); assertItems(props.items, taskKeys, "C-45 items");
    runtime.assert(props.variant === "form" ? props.fields.length > 0 : props.fields.length === 0, "C-45 fields belong only to variant=form");
    runtime.assert(props.variant === "task" ? props.items.length > 0 : props.items.length === 0, "C-45 items belong only to variant=task");
  }
  function shell(props) {
    var H = global.B2BDesignSource.componentFactories || global.B2BDesignSource.componentSpecimenHelpers;
    var template = document.createElement("template"); template.innerHTML = H.sourceDialogShell(props).trim();
    var root = template.content.firstElementChild;
    root.setAttribute("data-component-reference", "C-45"); root.setAttribute("data-component-renderer", "dialog");
    return root;
  }
  runtime.define({
    id: "C-45", name: "dialog",
    styles: ["C-45-dialog/styles.css", "C-02-basic-button/styles.css", "C-04-icon-button/styles.css", "C-11-checkbox/styles.css", "C-21-input/styles.css"],
    create: function (input) {
      var props = runtime.resolveProps("C-45", input, defaults); assertProps(props);
      var root = shell(props); var children = []; var restoreFocus = null;
      function destroyChildren() { children.splice(0).forEach(function (instance) { instance.destroy(); }); }
      function child(api, childProps, slot) { var instance = api.create(childProps); instance.mount(slot); children.push(instance); return instance; }
      function compose() {
        destroyChildren();
        var closeSlot = root.querySelector("[data-dialog-close-slot]");
        var content = root.querySelector("[data-dialog-content-slot]");
        var cancelSlot = root.querySelector("[data-dialog-cancel-slot]");
        var confirmSlot = root.querySelector("[data-dialog-confirm-slot]");
        if (props.closable) child(components.iconButton, { variant: "Button_Icon", icon: "close", label: "关闭", size: 28 }, closeSlot).element.setAttribute("data-dialog-action", "close");
        child(components.basicButton, { variant: "secondary-gray", label: props.cancelLabel, size: "medium" }, cancelSlot).element.setAttribute("data-dialog-action", "cancel");
        child(components.basicButton, { variant: props.variant === "destructive" ? "danger" : "primary", label: props.confirmLabel, size: "medium" }, confirmSlot).element.setAttribute("data-dialog-action", "confirm");
        if (props.variant === "form") props.fields.forEach(function (field) {
          var wrapper = document.createElement("label"); wrapper.className = "dialog-composed-field"; var label = document.createElement("strong"); label.textContent = field.label; wrapper.appendChild(label); content.appendChild(wrapper);
          child(components.input, { variant: "基础输入框", label: field.label, value: field.value || "", placeholder: field.placeholder || "请输入" }, wrapper);
        });
        if (props.variant === "task") child(components.checkbox, { variant: "group", label: "任务列表", selectAllLabel: "全选", items: props.items, checked: false, description: null }, content);
      }
      function setOpen(open, source, emit) {
        if (open && !root.open) { restoreFocus = document.activeElement; root.showModal(); document.body.classList.add("is-dialog-open"); var focusable = root.querySelector("button,input,textarea,select,[tabindex]:not([tabindex='-1'])"); if (focusable) focusable.focus(); }
        if (!open && root.open) { root.close(); document.body.classList.remove("is-dialog-open"); if (restoreFocus && restoreFocus.focus) restoreFocus.focus(); }
        props.open = open; if (emit !== false) runtime.emit(root, "b2b:dialog-open-change", { open: open, source: source, variant: props.variant });
      }
      function action(event) { var target = event.target.closest("[data-dialog-action]"); if (!target || !root.contains(target)) return; var name = target.dataset.dialogAction; runtime.emit(root, "b2b:dialog-action", { action: name, variant: props.variant }); setOpen(false, name, true); }
      function backdrop(event) { if (event.target === root && props.closeOnBackdrop) { runtime.emit(root, "b2b:dialog-action", { action: "backdrop", variant: props.variant }); setOpen(false, "backdrop", true); } }
      function cancel(event) { if (!props.closeOnEscape) { event.preventDefault(); return; } event.preventDefault(); runtime.emit(root, "b2b:dialog-action", { action: "escape", variant: props.variant }); setOpen(false, "escape", true); }
      return runtime.createInstance(root, {
        onMount: function () { compose(); root.addEventListener("click", action); root.addEventListener("click", backdrop); root.addEventListener("cancel", cancel); if (props.open) setOpen(true, "api", false); return function () { destroyChildren(); root.removeEventListener("click", action); root.removeEventListener("click", backdrop); root.removeEventListener("cancel", cancel); if (root.open) root.close(); document.body.classList.remove("is-dialog-open"); }; },
        update: function (next) {
          var candidate = Object.assign({}, props, next || {}); assertProps(candidate);
          var wasMounted = root.parentElement; setOpen(false, "update", false); destroyChildren();
          var replacement = shell(candidate); Array.from(root.attributes).forEach(function (attribute) { root.removeAttribute(attribute.name); }); Array.from(replacement.attributes).forEach(function (attribute) { root.setAttribute(attribute.name, attribute.value); }); root.replaceChildren.apply(root, Array.from(replacement.childNodes));
          Object.keys(props).forEach(function (key) { delete props[key]; }); Object.assign(props, candidate); if (wasMounted) compose(); if (props.open) setOpen(true, "update", true);
        },
        validate: function () {
          var errors = []; assertProps(props);
          if (!root.matches("dialog.source-native-dialog.source-dialog-composed")) errors.push("C-45 modal shell anatomy missing");
          if (root.querySelectorAll("[data-component-reference='C-02']").length !== 2) errors.push("C-45 must compose two real C-02 action renderers");
          if (props.closable && root.querySelectorAll("[data-component-reference='C-04']").length !== 1) errors.push("C-45 must compose one real C-04 close renderer");
          if (props.variant === "form" && root.querySelectorAll("[data-component-reference='C-21']").length !== props.fields.length) errors.push("C-45 form child renderer count mismatch");
          if (props.variant === "task" && root.querySelectorAll("[data-component-reference='C-11']").length !== 1) errors.push("C-45 task child renderer missing");
          return errors;
        }
      });
    }
  });
})(window);
