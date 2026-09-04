(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-18", "数据可视化", "以准确、清晰、可比较的方式呈现比较、趋势、流程、占比、分布、排名与关系数据。", "chart", "图表标题|辅助说明|轴|刻度|可选 X/Y 轴标题|图例|标准工具栏|图形框架|数据标记|Tooltip|圆形标签|可选总和|状态反馈", "basic-column|grouped-column|stacked-column|percent-stacked-column|basic-bar|grouped-bar|stacked-bar|rose|pie|donut|nested-donut|basic-line|smooth-line|step-line|basic-area|smooth-area|step-area|stacked-area|percent-stacked-area|radar|sankey|basic-funnel|conversion-funnel|liquid|scatter|histogram|heatmap|word-cloud|column-line-combo", "responsive-plot|desktop-bottom-legend|mobile-top-legend|marks-first-adaptation", "default|hover|selected|loading|empty|error|partial-data|disabled", "按飞书七类展示意图选择图形。默认使用统一的亮色图表色 Token；需要突出数值深浅时可切换同色阶，切换图表类型不改变当前配色。桌面图例默认底部居中，移动端优先置顶；单系列可自动隐藏。饼/环外部标签使用中性文字和系列色连接线，环图总和可选。桌面 Tooltip 由 hover/focus 触发，移动端固定于图表上方并由触摸触发。响应式保留顺序为图形、图例、轴、网格。折线不超过 5 系列、饼环少于 9 类、漏斗不超过 12 阶段、雷达至少 4 维、基础面积不超过 3 系列。禁止 3D、无业务含义渐变和伪造数据。", "chart.color.*|chart.axis.*|chart.grid.*|chart.legend.*|chart.tooltip.*|chart.state.*|motion.fast"]);
})();
