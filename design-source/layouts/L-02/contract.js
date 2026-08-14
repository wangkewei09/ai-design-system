(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-02", name: "全屏与固定宽容器", preview: "container", sources: ["L-02"], confidence: "verified", auditStatus: "completed",
    purpose: "根据任务密度选择全屏或固定宽内容容器，避免所有页面使用同一种宽度策略。",
    regions: ["Viewport", "Page margin", "Content container", "Optional reading column"],
    anatomy: ["Fluid", "Fixed 1136", "Reading extension"],
    states: ["fluid", "fixed", "reading"],
    behavior: ["数据密集页面吸收可用宽度", "聚焦任务保持固定宽并居中", "超宽屏通过留白控制阅读"],
    responsive: "小于固定宽时容器自动减去左右 margin；XS/S 使用 16px margin，M 以上使用 24px。",
    sourceNotes: "全屏用于表格、工具和图表；固定宽用于表单、单一内容、首页和站点，推荐宽度 1136px。",
    rules: ["先选容器再选内部分栏", "固定宽不等于固定像素溢出", "页面不得产生水平滚动", "Reading 是项目扩展而非规范强制值"]
  });
})();
