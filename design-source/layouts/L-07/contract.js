(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-07", name: "响应动作与组件映射", preview: "responsive-actions", sources: ["L-07", "C-08", "C-15", "C-40", "C-45", "C-46"], confidence: "verified", auditStatus: "completed",
    purpose: "为模块和组件定义可审核的响应动作，避免只靠统一缩放或随意隐藏内容。",
    regions: ["Module boundary", "Priority", "Transformation", "Mapped component"],
    anatomy: ["stack", "scale", "stretch", "scroll", "collapse", "mapping"],
    states: ["desktop", "tablet", "mobile"],
    behavior: ["文本优先换行", "二维内容内部滚动", "次要操作折叠", "组件能力按平台映射"],
    responsive: "Dialog → 全屏 Dialog；Dropdown → ActionSheet；Pagination → 前后翻页与总数；Table 调整密度和操作入口。",
    sourceNotes: "覆盖规范中的换行、伸缩、不删文字、定宽增高、内部滚动、更多折叠和组件映射。",
    rules: ["先响应容器再响应模块再响应内容", "核心任务不可隐藏", "页面不得水平滚动", "映射后的组件继续使用现有完成组件"]
  });
})();
