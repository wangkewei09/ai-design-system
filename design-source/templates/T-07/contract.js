(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T7", name: "知识文档 / 长内容", archetype: "knowledge-document", primaryTask: "阅读、定位并理解长内容", preview: "document", auditStatus: "completed",
    references: ["响应式设计规范 · 固定宽内容", "P-018", "P-019"], shell: "空间导航 + 文档树 + 阅读栏",
    variants: ["article+toc", "single-column-reading"],
    regions: ["空间导航", "文档树", "正文", "页内目录", "嵌入内容"],
    slots: ["tree", "article", "toc", "embedded-content"],
    states: ["default", "loading", "error", "permission"],
    interactions: ["文档树切换当前章节", "页内目录锚点跳转", "正文保持可读宽度"],
    responsive: "隐藏辅助目录但保留入口，正文维持可读宽度。",
    constraints: ["正文不在超宽屏铺满", "嵌入表格仍服从正文节奏", "滚动与目录状态同步"]
  });
})();
