(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T9", name: "表单 / 说明 / 流程任务", archetype: "form-workflow", primaryTask: "按业务顺序录入、校验并提交结构化信息", preview: "form", auditStatus: "completed",
    references: ["响应式设计规范 · 表单/Description", "P-035"], shell: "固定宽或全屏内容容器",
    variants: ["fixed-single", "fixed-double", "fluid-multi-column", "description"],
    regions: ["任务标题或步骤", "提示", "字段分组", "关联对象", "协议", "提交操作"],
    slots: ["title", "steps", "notice", "form-groups", "related-data", "actions"],
    states: ["default", "editing", "validating", "submitting", "success", "error"],
    interactions: ["字段使用现有 Input/Select/Checkbox 交互", "步骤与关联字段同步", "提交前显示组件级校验"],
    responsive: "全屏表单由 4 → 3 → 2 → 1 列；固定宽表单由双列变单列；XS 操作区位于安全区上方。",
    constraints: ["表单按业务语义分组", "长字段通栏", "不把每个字段包装成卡片", "使用现有表单组件"]
  });
})();
