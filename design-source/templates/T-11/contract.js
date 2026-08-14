(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T11", name: "首页全屏 / 管理后台概览", archetype: "fluid-grid-dashboard", primaryTask: "用稳定列、槽宽和内容优先级组织企业管理后台首页", preview: "fluid-grid", auditStatus: "completed",
    references: ["响应式设计规范 · 首页全屏", "用户提供参考 · 首页全屏 XL—XS", "P-013", "P-022"],
    shell: "顶部导航 + 12 列流式内容区",
    variants: ["12-column-fluid", "8+4-dashboard", "stacked-mobile"],
    components: ["C-12 Navigation", "C-02/03 Button", "C-32 Avatar", "C-42 Tag", "C-49 Alert", "C-18 Data Visualization", "C-15 Pagination"],
    regions: ["组织摘要", "权益指标", "趋势分析", "应用管理"],
    slots: ["summary", "metrics", "primary-chart", "application-list"],
    states: ["default", "loading", "partial-data", "empty"],
    interactions: ["筛选与操作直接复用现有 Select 和 Button", "指标、图表和列表共享同一内容边界", "窄屏按任务优先级重排而非等比缩放"],
    responsive: "XL/L 使用 12 列流式栅格，主次区域 7+5；M 保持双栏；S/XS 改为单列并收紧列数，不改变组件自身交互。",
    constraints: ["Margin 与 Gutter 使用现有间距 Token", "组件不得跨越未声明栅格线", "移动端不缩小桌面组件冒充适配", "只使用当前组件库"]
  });
})();
