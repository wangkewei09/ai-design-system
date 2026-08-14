(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T8", name: "模态任务 / 模板选择", archetype: "modal-task", primaryTask: "在保留上下文时完成单一聚焦任务", preview: "modal", auditStatus: "completed",
    references: ["响应式设计规范 · Dialog/ActionSheet", "P-004", "P-007", "P-011"], shell: "原页面上下文 + 遮罩 + 模态层",
    variants: ["centered-dialog", "safe-margin-dialog", "fullscreen-dialog", "action-sheet"],
    regions: ["原页面上下文", "遮罩", "任务标题", "分类或搜索", "任务内容", "操作区"],
    slots: ["title", "navigation", "content", "actions"],
    states: ["default", "loading", "error", "destructive"],
    interactions: ["分类与搜索过滤任务选项", "Escape/关闭恢复原上下文", "选中内容后确认可用"],
    responsive: "先压缩外围留白，保持最小 32px 安全边距；达到最小宽度后映射为全屏 Dialog；Dropdown 类任务映射为 ActionSheet。",
    constraints: ["一次只聚焦一个任务", "关闭后恢复原位置和筛选", "长流程使用独立页面"]
  });
})();
