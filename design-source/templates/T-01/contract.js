(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T1", name: "工作台 / 门户首页", archetype: "portal-home", primaryTask: "进入重点任务与最近对象", preview: "portal", auditStatus: "completed",
    references: ["响应式设计规范 · 首页", "P-009", "P-013", "P-022"], shell: "两层或三层导航壳",
    variants: ["full-width", "fixed-1136", "priority-reorder"],
    regions: ["页面上下文", "快捷操作", "重点模块", "应用或摘要入口", "最近访问"],
    slots: ["title", "quick-actions", "priority-content", "recent-items"],
    states: ["default", "loading", "empty", "permission"],
    interactions: ["快捷操作进入真实任务", "最近对象支持键盘选择", "导航保持当前模块上下文"],
    responsive: "支持全屏与 1136px 固定宽；XS/S 隐藏低优先级模块并按任务优先级重排 A/B 两栏。",
    constraints: ["不默认添加 KPI", "入口模块保持轻量", "不在首页堆完整业务表单"]
  });
})();
