(function registerVisualizationPage() {
  "use strict";
  var D = window.B2BDesignSource;
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function statusLabel(status) {
    var labels = { exact: "verified", observed: "verified", verified: "verified", inferred: "inferred", provisional: "provisional", conflict: "conflict" };
    var value = labels[status] || status;
    return '<span class="status" data-status="' + escapeHtml(value) + '">' + escapeHtml(value) + "</span>";
  }
  function render() {
    var chartComponent = D.components.find(function (item) { return item.id === "C-18"; });
    return '<div class="page-header"><div><h1>Data Visualization</h1><p>按分析问题选择图表；颜色、图例、标签和空态服从同一视觉体系。</p></div>' + statusLabel("verified") + '</div><section class="section"><div class="section-header"><h3>分类色序列</h3><span class="caption">F-20 / C-18</span></div><div class="section-body"><div class="color-sequence"><span style="background:var(--b2b-chart-1)"></span><span style="background:var(--b2b-chart-2)"></span><span style="background:var(--b2b-chart-3)"></span><span style="background:var(--b2b-chart-4)"></span><span style="background:var(--b2b-chart-5)"></span><span style="background:var(--b2b-chart-6)"></span><span style="background:var(--b2b-chart-7)"></span><span style="background:var(--b2b-chart-8)"></span></div></div></section><section class="section"><div class="section-header"><h3>图表选择</h3></div><div class="section-body"><div class="layout-grid"><div><div class="chart-demo"><span></span><span></span><span></span><span></span><span></span></div></div><div><ol><li>比较：条形图或柱状图</li><li>趋势：折线图或时间序列柱图</li><li>构成：堆叠图；少量分类可用环图</li><li>分布：直方图、箱线图或散点图</li><li>转化：只在真实阶段数据下使用漏斗</li></ol></div></div></div></section><section class="section"><div class="section-header"><h3>组件契约</h3></div><div class="section-body"><p>' + escapeHtml(chartComponent.purpose) + '</p><p class="caption" style="margin-top:var(--b2b-space-2)">禁止为了装饰使用 3D、过多渐变和无意义动画。</p></div></section>';
  }
  D.registerPage("visualization", { render: render, mount: function mount() {} });
})();
