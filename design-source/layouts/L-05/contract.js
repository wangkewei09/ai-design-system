(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-05", name: "三栏主次布局", preview: "three-column", sources: ["L-05"], confidence: "verified", auditStatus: "completed",
    purpose: "表达两个辅助区与一个主区的稳定关系，避免把三栏继续拆成碎片化网格。",
    regions: ["Context A", "Context B / Main", "Main / Context C"],
    anatomy: ["3/3/6", "3/4/5", "3/6/3"],
    states: ["3/3/6", "3/4/5", "3/6/3", "two-column", "single-column"],
    behavior: ["主区优先获得空间", "中等宽度收起最低优先级辅助区", "手机只保留单一任务流"],
    responsive: "宽屏保持三栏；S 转主区加覆盖层；XS 按语义顺序单列。",
    sourceNotes: "直接还原飞书规范示例中的 3/3/6、3/4/5 和 3/6/3。",
    rules: ["三栏必须有明确主区", "不在每栏继续深层嵌套", "辅助区可映射为 Drawer", "隐藏只用于低优先级非核心信息"]
  });
})();
