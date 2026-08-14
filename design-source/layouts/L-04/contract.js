(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-04", name: "双栏 A/B", preview: "two-column", sources: ["L-04"], confidence: "verified", auditStatus: "completed",
    purpose: "用有限的四种比例表达主内容与上下文、表单与预览、目录与正文的关系。",
    regions: ["Region A", "Gutter", "Region B"],
    anatomy: ["3/9", "9/3", "4/8", "8/4"],
    states: ["3/9", "9/3", "4/8", "8/4", "stacked"],
    behavior: ["较大分区可继续细分", "较小分区保持上下文", "窄屏按任务优先级堆叠"],
    responsive: "M/L/XL 使用 12 栏比例；S 可保持 8 栏主次；XS 进入单列。",
    sourceNotes: "直接还原飞书规范推荐的 3/9、9/3、4/8、8/4 四种双栏。",
    rules: ["不用任意百分比代替标准跨度", "先定义主次再选比例", "窄屏不硬压双栏", "视觉顺序服从任务顺序"]
  });
})();
