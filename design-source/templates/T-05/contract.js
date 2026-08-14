(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T5", name: "分析仪表盘", archetype: "analytics-dashboard", primaryTask: "监控、比较并定位异常", preview: "dashboard", auditStatus: "completed",
    references: ["响应式设计规范 · 首页/图表", "P-022", "P-036", "P-040", "P-042", "P-043", "P-044", "P-047"], shell: "管理后台内容区",
    variants: ["full-width-dashboard", "bounded-summary"],
    regions: ["时间和范围筛选", "有来源的指标摘要", "趋势或分布", "排名或明细"],
    slots: ["scope", "metrics", "primary-chart", "exception-list", "details"],
    states: ["default", "loading", "partial-data", "empty", "error"],
    interactions: ["范围切换更新结构状态", "图例可切换数据系列", "图表与明细共享筛选上下文"],
    responsive: "图表纵向重排，核心筛选与图例保持可达。",
    constraints: ["没有需求来源时不展示 KPI", "图表按分析问题选择", "禁止装饰性 3D 和无意义动画"]
  });
})();
