(function registerFormRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-20 renderer requires components/runtime/core.js");

  var variants = ["基础表单", "组合表单", "分组表单", "分步表单", "联动表单"];
  var sizes = ["small", "medium", "large"];
  var spacings = ["small", "large"];
  var labelLayouts = ["top", "left"];

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-20 variant");
    runtime.assertEnum(props.size, sizes, "C-20 size");
    runtime.assertEnum(props.spacing, spacings, "C-20 spacing");
    runtime.assertEnum(props.labelLayout, labelLayouts, "C-20 labelLayout");
    runtime.assert([1, 2].indexOf(props.columns) >= 0, "C-20 columns must be 1 or 2");
    runtime.assert(typeof props.title === "string" && props.title.trim(), "C-20 title cannot be empty");

    if (props.variant === "基础表单") {
      runtime.assert(props.spacing === "small", "C-20 基础表单 does not expose grouped spacing");
      runtime.assert(!props.errors, "C-20 基础表单 does not expose grouped error state");
      return;
    }
    if (props.variant === "组合表单" || props.variant === "分组表单") {
      runtime.assert(props.size === "medium", "C-20 组合/分组表单 use the canonical medium control size");
      runtime.assert(props.columns === 1, "C-20 组合/分组表单 use the canonical single-column anatomy");
      runtime.assert(props.labelLayout === "top", "C-20 组合/分组表单 use the canonical top label layout");
      runtime.assert(props.title === "Form title", "C-20 组合/分组表单 do not expose a form title");
      return;
    }
    runtime.assert(props.size === "medium", "C-20 分步/联动表单 use the canonical medium control size");
    runtime.assert(props.spacing === "small", "C-20 分步/联动表单 do not expose grouped spacing");
    runtime.assert(!props.errors, "C-20 分步/联动表单 do not expose grouped error state");
    runtime.assert(props.columns === 1, "C-20 分步/联动表单 use the canonical single-column anatomy");
    runtime.assert(props.labelLayout === "top", "C-20 分步/联动表单 use the canonical top label layout");
    runtime.assert(props.title === "Form title", "C-20 分步/联动表单 do not expose a form title");
  }

  function renderCanonical(props, H) {
    assertProps(props);
    if (props.variant === "组合表单") return H.combinationForm(props.spacing, props.errors);
    if (props.variant === "分组表单") return H.groupedForm(props.spacing, props.errors);
    if (props.variant === "分步表单") return H.stepForm();
    if (props.variant === "联动表单") return H.linkedForm();
    return H.basicForm({ title: props.title, columns: props.columns, horizontal: props.labelLayout === "left", size: props.size });
  }

  function repeatSnapshot(root) {
    return { items: root.querySelectorAll(".form-repeat-item").length, groups: root.querySelectorAll("[data-form-compound-card]").length };
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    root.dataset.size = props.size;
    root.dataset.spacing = props.spacing;
    root.dataset.errors = String(Boolean(props.errors));
    root.setAttribute("aria-label", props.variant === "基础表单" ? props.title : props.variant);

    var previousStep = root.dataset.step || "";
    var previousRepeat = repeatSnapshot(root);
    var previousLinked = root.querySelector("[data-linked-department]");
    var previousLinkedHidden = previousLinked ? previousLinked.hidden : null;
    var scheduled = false;
    function flush() {
      scheduled = false;
      var nextStep = root.dataset.step || "";
      if (nextStep !== previousStep) {
        runtime.emit(root, "b2b:form-step-change", { variant: props.variant, step: Number(nextStep), source: "canonical-interaction" });
        previousStep = nextStep;
      }
      var nextRepeat = repeatSnapshot(root);
      if (nextRepeat.items !== previousRepeat.items || nextRepeat.groups !== previousRepeat.groups) {
        runtime.emit(root, "b2b:form-structure-change", { variant: props.variant, repeatItems: nextRepeat.items, compoundGroups: nextRepeat.groups, source: "canonical-interaction" });
        previousRepeat = nextRepeat;
      }
      var linked = root.querySelector("[data-linked-department]");
      var linkedHidden = linked ? linked.hidden : null;
      if (linkedHidden !== previousLinkedHidden) {
        runtime.emit(root, "b2b:form-linkage-change", { variant: props.variant, scope: linkedHidden ? "all" : "department", departmentVisible: linkedHidden === false, source: "canonical-interaction" });
        previousLinkedHidden = linkedHidden;
      }
    }

    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-step", "hidden"] });

    function onInput(event) {
      var control = event.target.closest("input, textarea");
      if (!control || !root.contains(control)) return;
      runtime.emit(root, "b2b:form-input", { variant: props.variant, field: control.getAttribute("aria-label") || control.name || "field", value: control.value });
    }
    function onClick(event) {
      var cancel = event.target.closest(".source-form-actions button[type='button']");
      if (cancel && root.contains(cancel)) runtime.emit(root, "b2b:form-cancel", { variant: props.variant });
      var finalStep = event.target.closest("[data-form-next]");
      if (!finalStep || !root.contains(finalStep)) return;
      global.queueMicrotask(function () {
        if (finalStep.disabled && finalStep.textContent === "已提交") runtime.emit(root, "b2b:form-submit", { variant: props.variant, valid: true, source: "step-complete" });
      });
    }
    function onSubmit() {
      global.queueMicrotask(function () {
        var invalid = root.querySelectorAll("[aria-invalid='true'], .form-field.is-error").length;
        runtime.emit(root, "b2b:form-submit", { variant: props.variant, valid: invalid === 0, invalidFields: invalid, source: "native-submit" });
      });
    }

    root.addEventListener("input", onInput);
    root.addEventListener("click", onClick);
    root.addEventListener("submit", onSubmit);
    return function cleanup() {
      observer.disconnect();
      root.removeEventListener("input", onInput);
      root.removeEventListener("click", onClick);
      root.removeEventListener("submit", onSubmit);
    };
  }

  function validateCanonical(root, props) {
    var errors = [];
    if (!root.matches("form.source-form")) errors.push("C-20 root must preserve source-form anatomy");
    if (root.getAttribute("aria-label") !== (props.variant === "基础表单" ? props.title : props.variant)) errors.push("C-20 form accessible name mismatch");
    if (props.variant === "基础表单") {
      if (!root.querySelector(":scope > .source-form-fields") || !root.querySelector(":scope > .source-form-actions")) errors.push("C-20 basic form fields or actions are missing");
      if (root.classList.contains("is-two-column") !== (props.columns === 2)) errors.push("C-20 basic form columns mismatch");
      if (root.classList.contains("is-label-left") !== (props.labelLayout === "left")) errors.push("C-20 basic form label layout mismatch");
      if (!root.classList.contains("is-size-" + props.size)) errors.push("C-20 basic form size class mismatch");
    }
    if (props.variant === "组合表单") {
      if (!root.matches(".is-combination-form.is-spacing-" + props.spacing)) errors.push("C-20 combination anatomy or spacing mismatch");
      if (root.querySelectorAll(":scope > .field").length !== 2 || !root.querySelector(".source-affix-input") || !root.querySelector(".source-combination-input")) errors.push("C-20 combination form must preserve the canonical compound controls");
      if (root.classList.contains("has-errors") !== Boolean(props.errors)) errors.push("C-20 combination error state mismatch");
    }
    if (props.variant === "分组表单") {
      if (!root.matches(".is-grouped.is-compound.is-spacing-" + props.spacing)) errors.push("C-20 grouped anatomy or spacing mismatch");
      if (root.querySelectorAll(":scope > section").length !== 2) errors.push("C-20 grouped form must preserve two canonical groups");
      if (root.classList.contains("has-errors") !== Boolean(props.errors)) errors.push("C-20 grouped error state mismatch");
    }
    if (props.variant === "分步表单") {
      if (!root.matches(".is-step-form[data-form-steps]") || root.querySelectorAll("[data-step-target]").length !== 3 || root.querySelectorAll("[data-step-panel]").length !== 3) errors.push("C-20 step form anatomy is incomplete");
      if (root.querySelectorAll("[data-step-target][aria-current='step']").length !== 1) errors.push("C-20 step form must expose one current step");
      if (root.querySelectorAll("[data-step-target][tabindex='0']").length !== 1 || root.querySelectorAll("[data-step-panel][aria-hidden='false']").length !== 1) errors.push("C-20 step form focus or panel ARIA is incomplete");
    }
    if (props.variant === "联动表单") {
      if (!root.matches(".is-linked[data-linked-form]") || !root.querySelector('[role="radiogroup"]') || !root.querySelector("[data-linked-department]")) errors.push("C-20 linked form anatomy is incomplete");
    }
    return errors;
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-20",
    name: "form",
    styles: [
      "C-02-basic-button/styles.css",
      "C-03-text-button/styles.css",
      "C-04-icon-button/styles.css",
      "C-11-checkbox/styles.css",
      "C-14-steps/styles.css",
      "C-20-form/styles.css",
      "C-27-switch/styles.css",
      "C-22-radio/styles.css",
      "C-21-input/styles.css",
      "C-23-select/styles.css"
    ],
    defaults: { variant: "基础表单", size: "medium", spacing: "small", errors: false, title: "Form title", columns: 1, labelLayout: "top" },
    render: renderCanonical,
    bind: bindProductionBridge,
    update: function update() { runtime.assert(false, "C-20 form does not support update(); destroy and recreate the instance"); },
    validate: validateCanonical
  });
})(window);
