(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T2", name: "数据列表 / 管理表格", archetype: "list-management", primaryTask: "查找并操作结构化记录", preview: "list", auditStatus: "completed",
    references: ["响应式设计规范 · 数据表格", "P-006", "P-017", "P-023", "P-027", "P-030", "P-048"], shell: "管理后台或模块导航壳",
    variants: ["basic-table", "directory-table", "advanced-query"],
    regions: ["标题或 Tab", "搜索筛选", "批量操作", "数据表格", "分页"],
    slots: ["title", "primary-action", "filters", "table", "pagination"],
    states: ["default", "loading", "empty", "no-result", "error", "permission"],
    interactions: ["搜索与筛选即时反馈", "行选择显示批量操作", "分页与行操作可用键盘访问"],
    responsive: "保持表格语义；M/L 行内上下 12px，XS/S 放宽为 16px；目录在断点处折叠，表格内部滚动，移动操作映射 ActionSheet，分页简化。",
    constraints: ["不转换为卡片墙", "不发明列", "工具栏与表格紧邻"]
  });
})();
