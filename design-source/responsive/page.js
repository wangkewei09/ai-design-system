(function registerResponsivePage() {
  "use strict";
  var D = window.B2BDesignSource;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function statusLabel(status) {
    var labels = { exact: "verified", observed: "verified", verified: "verified", inferred: "inferred", provisional: "provisional", conflict: "conflict" };
    var value = labels[status] || status;
    return '<span class="status" data-status="' + escapeHtml(value) + '">' + escapeHtml(value) + "</span>";
  }

  function renderBands(framework) {
    return '<div class="responsive-band-grid">' + framework.breakpoints.map(function (band) {
      return '<article class="responsive-band-card"><div><strong>' + escapeHtml(band.name) + '</strong>' + statusLabel(band.confidence) + '</div><b>' + escapeHtml(band.range) + '</b><dl><dt>栅格</dt><dd>' + band.columns + ' 列</dd><dt>边距</dt><dd>' + escapeHtml(band.edge) + '</dd><dt>壳层</dt><dd>' + escapeHtml(band.shell) + "</dd></dl></article>";
    }).join("") + "</div>";
  }

  function renderMatrix(framework) {
    return '<div class="b2b-table-wrap"><table class="b2b-table"><thead><tr><th>布局对象</th><th>L ≥1440</th><th>M 1024–1439</th><th>S 768–1023</th><th>XS &lt;768</th></tr></thead><tbody>' + framework.responsiveMatrix.map(function (row) {
      return '<tr><td><strong>' + escapeHtml(row[0]) + '</strong></td><td>' + escapeHtml(row[1]) + '</td><td>' + escapeHtml(row[2]) + '</td><td>' + escapeHtml(row[3]) + '</td><td>' + escapeHtml(row[4]) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
  }

  function renderInnerMatrix(catalog) {
    return '<div class="b2b-table-wrap"><table class="b2b-table inner-responsive-matrix"><thead><tr><th>内容模块 / 组合</th><th>L ≥1440</th><th>M 1024–1439</th><th>S 768–1023</th><th>XS &lt;768</th></tr></thead><tbody>' + catalog.responsiveMatrix.map(function (row) {
      return '<tr><td><strong>' + escapeHtml(row[0]) + '</strong></td><td>' + escapeHtml(row[1]) + '</td><td>' + escapeHtml(row[2]) + '</td><td>' + escapeHtml(row[3]) + '</td><td>' + escapeHtml(row[4]) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
  }

  function renderProtocol() {
    var code = [
      "layout:",
      "  shell: admin | end-user | focused",
      "  container: fluid | bounded | reading",
      "  grid: { columns: 12, gutter: 16 }",
      "regions:",
      "  pageHeader: { priority: P0, span: 12 }",
      "  localNav: { priority: P0, action: overflow }",
      "  summary: { priority: P1, span: [3,3,3,3] }",
      "  toolbar: { priority: P0, action: collapse }",
      "  main: { priority: P0, span: 9, minWidth: 0 }",
      "  context: { priority: P1, span: 3, action: overlay }",
      "  actionBar: { priority: P0, span: 12, sticky: true }",
      "modules:",
      "  - { type: KPI, span: 3, evidence: P-042 }",
      "  - { type: CHART, span: 8, owns: [legend, filters] }",
      "  - { type: RANK, span: 4 }",
      "  - { type: TABLE, span: 12, owns: [toolbar, empty, pagination] }",
      "constraints:",
      "  - no-page-horizontal-scroll",
      "  - preserve-primary-action",
      "  - preserve-semantic-order"
    ].join("\n");
    return '<div class="responsive-protocol"><div><div><h3>AI 生成页面前的布局决策</h3><p class="caption">先输出结构化决策，再生成界面；窄屏只能从规定的转换动作中选择。</p></div><ol><li>选壳层：通用应用、管理后台或聚焦工作区。</li><li>选容器：fluid、bounded 或 reading。</li><li>为主区、辅助区和操作区分配优先级。</li><li>为每个尺寸档选择 stack、collapse、overflow、overlay 或 hide。</li><li>组件内部优先使用容器查询，不重复推断设备。</li></ol></div><pre><code>' + escapeHtml(code) + "</code></pre></div>";
  }

  function render() {
    var framework = D.applicationLayoutFramework;
    var catalog = D.applicationModuleLayoutCatalog;
    return '<div class="page-header"><div><h1>Responsive</h1><p>宽屏壳层、内容模块组合与重复模块关系来自截图；12 列构建层为 inferred，平板与移动行为保持 provisional。</p></div>' + statusLabel("provisional") + '</div><section class="section"><div class="section-header"><div><h2>可用宽度档位</h2><p class="caption">使用应用剩余可用宽度，不绑定设备型号。</p></div>' + statusLabel("inferred") + '</div><div class="section-body">' + renderBands(framework) + '</div></section><section class="section"><div class="section-header"><div><h2>页面区域降级矩阵</h2><p class="caption">尺寸变小时重新分配信息优先级，不是按比例缩小桌面页。</p></div>' + statusLabel("provisional") + '</div><div class="section-body">' + renderMatrix(framework) + '</div></section><section class="section"><div class="section-header"><div><h2>内容模块降级矩阵</h2><p class="caption">属性组、指标、图例、图表、排行与表格分别降级，保持模块归属和解释顺序。</p></div>' + statusLabel("provisional") + '</div><div class="section-body">' + renderInnerMatrix(catalog) + '</div></section><section class="section"><div class="section-header"><div><h2>页面响应与组件响应分层</h2><p class="caption">页面壳层由可用宽度决定；卡片、工具栏、图表等内部布局由自身容器决定。</p></div>' + statusLabel("inferred") + '</div><div class="section-body"><div class="b2b-table-wrap"><table class="b2b-table"><thead><tr><th>层级</th><th>触发条件</th><th>允许动作</th><th>不允许</th></tr></thead><tbody><tr><td>页面壳层</td><td>应用可用宽度</td><td>collapse / stack / overlay</td><td>按设备品牌分支</td></tr><tr><td>页面区域</td><td>内容优先级 P0–P3</td><td>reorder / overflow / hide P3</td><td>随机隐藏字段</td></tr><tr><td>组件内部</td><td>组件容器宽度</td><td>resize / wrap / replace</td><td>只读 window.innerWidth</td></tr></tbody></table></div></div></section><section class="section"><div class="section-header"><h2>布局输出协议</h2></div><div class="section-body">' + renderProtocol() + '</div></section><section class="section"><div class="section-header"><h2>验收规则</h2></div><div class="section-body"><ol>' + D.rules.responsive.map(function (rule) { return '<li style="margin-bottom:8px">' + escapeHtml(rule) + "</li>"; }).join("") + "</ol></div></section>";
  }

  D.registerPage("responsive", { render: render, mount: function mount() {} });
})();
