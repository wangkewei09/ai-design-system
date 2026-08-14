(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-03", name: "通栏与同行模块", preview: "full-row", sources: ["L-03"], confidence: "verified", auditStatus: "completed",
    purpose: "组织同一业务行中的通栏或等权模块，并在跨断点时保持业务行边界。",
    regions: ["Full-width row", "Equal-height modules", "Row gap"],
    anatomy: ["12 span", "6 + 6", "4 + 4 + 4"],
    states: ["single", "equal-two", "equal-three", "stacked"],
    behavior: ["同行模块等高", "空间不足时整行换行", "本行模块不流入另一业务行"],
    responsive: "12 栏通栏保持；等权模块从 3 列变 2 列再变 1 列。",
    sourceNotes: "还原规范中的通栏排版、同行等高和每页最多三种分栏方式。",
    rules: ["同一行使用一致高度", "一页不超过三种分栏方式", "末行不为填空任意拉伸", "保持 DOM 语义顺序"]
  });
})();
