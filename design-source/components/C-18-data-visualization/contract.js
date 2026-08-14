(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-18", "数据可视化", "以准确、清晰、可比较的方式呈现数据关系，并帮助用户发现结构、趋势与异常。", "chart", "标题与说明|绘图区|坐标轴|数据标记|图例|Tooltip|辅助线|状态反馈", "comparison-bar|trend-line|composition-donut|distribution-scatter|relationship-flow|funnel|map", "responsive-plot|12-label|1-axis|8-legend-gap", "default|hover|selected|loading|empty|error|partial-data|disabled", "先根据比较、趋势、构成、分布、关系、流程或地理位置选择图形，不因为版面空缺添加图表。分类色按确认顺序使用，连续数据使用同色明度序列；同一图中控制系列数量并确保文本/形状辅助识别。坐标轴从可解释的基线开始，图例顺序与绘图顺序一致；Tooltip 显示当前数据点与单位。禁止装饰性 3D、无业务含义渐变和伪造 KPI。加载、空、错误和部分数据状态必须可区分。", "chart.color.*|chart.axis.*|chart.grid.*|chart.legend.*|chart.tooltip.*|chart.state.*|motion.fast"]);
})();
