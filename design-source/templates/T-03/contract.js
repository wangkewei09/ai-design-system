(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T3", name: "主从详情 / 处理工作台", archetype: "master-detail", primaryTask: "选择对象、查看上下文并完成处理", preview: "master-detail", auditStatus: "completed",
    references: ["响应式设计规范 · 双栏映射", "P-014", "P-015"], shell: "对象列表 + 详情",
    variants: ["3+9", "3+6+3", "sequential-mobile"],
    regions: ["对象列表", "对象详情", "记录或关联数据", "固定动作区"],
    slots: ["master-list", "detail-header", "detail-content", "actions"],
    states: ["default", "loading", "empty", "error", "read-only"],
    interactions: ["选择左侧对象更新详情标题", "固定动作区不随正文滚出", "窄屏按列表到详情顺序导航"],
    responsive: "窄屏改为列表到详情的顺序导航，不同时挤压两栏。",
    constraints: ["关键动作始终可达", "选择态清晰", "详情不用卡片层层嵌套"]
  });
})();
