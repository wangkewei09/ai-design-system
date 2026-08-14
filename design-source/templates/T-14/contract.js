(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T14", name: "对齐操作区 / 筛选结果", archetype: "aligned-action-workspace", primaryTask: "统一标题、筛选、表格与操作按钮的边缘和基线", preview: "alignment", auditStatus: "completed",
    references: ["响应式设计规范 · 表单与数据表格", "用户提供参考 · 对齐", "P-006", "P-017", "P-035"],
    shell: "管理内容区 + 同边界工具栏",
    variants: ["edge-aligned-toolbar", "baseline-actions", "stacked-filters"],
    components: ["C-12 Navigation", "C-21 Input", "C-23 Select", "C-40 Table", "C-42 Tag", "C-15 Pagination", "C-02/03 Button"],
    regions: ["标题操作", "筛选字段", "批量反馈", "结果表格", "分页"],
    slots: ["title", "primary-action", "filters", "selection", "table", "pagination"],
    states: ["default", "filtered", "selected", "empty"],
    interactions: ["输入、选择器和按钮沿用现有高度体系", "表格选择触发现有批量操作", "分页与表格右边缘对齐"],
    responsive: "L/M 保持单行筛选与统一基线；S 允许两行但保持字段标签和控件边缘；XS 操作堆叠为单列，表格内部滚动。",
    constraints: ["同组控件共用基线", "主操作保持右对齐或移动端通栏", "不使用负边距修补错位", "只使用当前组件库"]
  });
})();
