(function registerStepsRenderer(global) {
  "use strict";

  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = {
    "basic-horizontal": { vertical: false, simple: false, tabs: false },
    "basic-vertical": { vertical: true, simple: false, tabs: false },
    "simple-horizontal": { vertical: false, simple: true, tabs: false },
    "simple-vertical": { vertical: true, simple: true, tabs: false },
    "tab-step": { vertical: false, simple: false, tabs: true }
  };

  function assertTextList(value, name, allowEmpty) {
    runtime.assert(Array.isArray(value), "C-14 steps." + name + " must be an array");
    if (!allowEmpty) runtime.assert(value.length > 0, "C-14 steps." + name + " must not be empty");
    value.forEach(function (item, index) {
      runtime.assert(typeof item === "string" && item.trim(), "C-14 steps." + name + "[" + index + "] must be a non-empty string");
    });
  }

  function sourceOptions(props) {
    runtime.assert(VARIANTS[props.variant], "C-14 steps.variant is unsupported");
    assertTextList(props.labels, "labels", false);
    assertTextList(props.descriptions, "descriptions", true);
    runtime.assert(Number.isInteger(props.current) && props.current >= 0 && props.current < props.labels.length, "C-14 steps.current must reference an existing label");
    runtime.assert(props.descriptions.length === 0 || props.descriptions.length === props.labels.length, "C-14 steps.descriptions must be empty or match labels length");
    runtime.assert(typeof props.clickable === "boolean", "C-14 steps.clickable must be boolean");
    runtime.assert(typeof props.error === "boolean", "C-14 steps.error must be boolean");
    if (props.variant === "tab-step") {
      runtime.assert(props.clickable, "C-14 tab-step is source-proven only as interactive");
      runtime.assert(!props.error, "C-14 tab-step does not have a source-proven error state");
    }
    var shape = VARIANTS[props.variant];
    return {
      labels: props.labels.slice(),
      descriptions: props.descriptions.length ? props.descriptions.slice() : props.labels.map(function () { return ""; }),
      current: props.current,
      clickable: props.clickable,
      error: props.error,
      vertical: shape.vertical,
      simple: shape.simple,
      tabs: shape.tabs
    };
  }

  adapter.define({
    id: "C-14",
    name: "steps",
    styles: ["C-14-steps/styles.css"],
    defaults: {
      variant: "basic-horizontal",
      current: 1,
      labels: ["基本信息", "权限配置", "确认提交", "完成"],
      descriptions: ["填写项目基本信息", "设置成员与角色", "检查配置并提交", "流程处理完成"],
      clickable: true,
      error: false
    },
    rawProps: true,
    render: function render(props, H) {
      return H.stepsSpec(sourceOptions(props));
    },
    bind: function markSharedInteraction(root) {
      root.setAttribute("data-component-interaction-source", "shared");
    },
    update: function update() {
      runtime.assert(false, "C-14 steps does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var shape = VARIANTS[props.variant];
      var items = Array.from(root.querySelectorAll(":scope > [data-step-index]"));
      if (!root.matches("ol.steps.steps-spec[data-steps-spec]")) errors.push("C-14 canonical steps root is missing");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-14 must use the shared activateStep owner");
      if (items.length !== props.labels.length) errors.push("C-14 label count mismatch");
      if (root.classList.contains("is-vertical") !== shape.vertical || root.classList.contains("is-simple") !== shape.simple || root.classList.contains("is-tab-steps") !== shape.tabs) errors.push("C-14 variant class mismatch");
      if (root.classList.contains("is-static") !== !props.clickable) errors.push("C-14 clickable state mismatch");
      if (items.filter(function (item) { return item.getAttribute("aria-current") === "step"; }).length !== 1) errors.push("C-14 requires exactly one current step");
      if (shape.tabs && (root.getAttribute("role") !== "tablist" || items.some(function (item) { return item.getAttribute("role") !== "tab"; }))) errors.push("C-14 tab-step ARIA is incomplete");
      if (!shape.tabs && items.some(function (item) { return item.getAttribute("role") !== (props.clickable ? "button" : null); })) errors.push("C-14 progress-step role mismatch");
      return errors;
    }
  });
})(window);
