(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-01", name: "响应式网格与断点", preview: "grid", sources: ["L-01"], confidence: "verified", auditStatus: "completed",
    purpose: "用同一套 4 / 8 / 12 栏网格连接手机、平板与桌面页面。",
    regions: ["Margin", "Column", "Gutter", "Content container"],
    anatomy: ["XS 4 columns", "S 8 columns", "M/L/XL 12 columns"],
    states: ["XS", "S", "M", "L", "XL"],
    behavior: ["按可用内容宽度选择断点", "断点内保持列数、gutter 与 margin 稳定", "只使用业务真正需要的断点"],
    responsive: "XS 0–599：4/8/16；S 600–1023：8/8/16；M 以上：12/16/24。",
    sourceNotes: "直接还原飞书规范的五档断点、网格列数、gutter 与 margin。",
    rules: ["以 8px 为 Web 基础网格", "12 栏只做 1/2/3/4/6/12 等分", "避免 5 等分和 7 等分", "Grid 只作用于内容区"]
  });
})();
