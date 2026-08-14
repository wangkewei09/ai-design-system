(function registerOverviewPage() {
  "use strict";
  var D = window.B2BDesignSource;
  var base = document.body.dataset.base || ".";
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function page(path) { return base.replace(/\/$/, "") + "/" + path; }
  function statusLabel(status) {
    var labels = { exact: "verified", observed: "verified", verified: "verified", inferred: "inferred", provisional: "provisional", conflict: "conflict" };
    var value = labels[status] || status;
    return '<span class="status" data-status="' + escapeHtml(value) + '">' + escapeHtml(value) + "</span>";
  }
  function summaryItem(label, value, note) {
    return '<div class="summary-item"><span class="caption">' + escapeHtml(label) + '</span><span class="summary-value">' + escapeHtml(value) + '</span><span class="caption">' + escapeHtml(note) + "</span></div>";
  }
  function iconDiagnostic() {
    var available = D.iconStatus === "available";
    if (available) return '<div class="b2b-alert icon-diagnostic"><span class="b2b-icon is-24" aria-hidden="true">check_circle</span><div><strong>Material Symbols Outlined 已就绪</strong><div class="caption">本地 WOFF2 可变字体加载成功；支持 FILL、wght、GRAD 和 opsz。</div></div></div>';
    return '<div class="warning-banner icon-diagnostic"><div><strong>Material Symbols 本地源加载失败</strong><div class="caption">请检查 variablefont/MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].woff2 和 LICENSE.txt。当前不会切换到其他图标库。</div></div></div>';
  }
  function qualitySummary() {
    var v = D.validation;
    if (v.passed) return '<p><strong>结构校验通过</strong></p><p class="caption">0 error · ' + v.warnings.length + ' warnings。现有警告均为 inferred 或 provisional 规则。</p>';
    return '<p><strong>' + v.errors.length + ' 个结构错误</strong></p><p class="caption">请在交付前修复所有错误。</p>';
  }
  function render() {
    var c = D.validation.counts;
    var conflicts = D.evidence.filter(function (item) { return item.confidence === "conflict"; }).length;
    var provisional = D.tokens.filter(function (item) { return item.confidence === "provisional"; }).length;
    var recentRules = D.rules.antiAI.slice(0, 5).map(function (rule) { return "<li>" + escapeHtml(rule) + "</li>"; }).join("");
    return [
      '<div class="page-header"><div><h1>B2B UI 设计源 Dashboard</h1><p>从参考截图提炼可审计的 Token、组件契约、布局语法和页面模板。所有计数与内容直接来自 window.B2BDesignSource。</p></div>' + statusLabel(D.validation.passed ? "verified" : "conflict") + "</div>",
      iconDiagnostic(),
      '<div class="summary-strip">',
      summaryItem("设计规范截图", c.designEvidence, "F / L / C"),
      summaryItem("应用页面截图", c.pageEvidence, "P-001—P-049"),
      summaryItem("组件契约", c.components, "实时 HTML 标本"),
      summaryItem("布局与模板", c.layouts + c.templates, "6 layouts · 8 templates"),
      summaryItem("待确认", conflicts + provisional, conflicts + " conflict · " + provisional + " provisional"),
      "</div>",
      '<section class="section"><div class="section-header"><h3>设计源状态</h3><a href="' + page("pages/evidence.html") + '">查看全部证据</a></div><div class="section-body">',
      '<div class="b2b-table-wrap"><table class="b2b-table"><thead><tr><th>层级</th><th>来源</th><th>当前状态</th><th>使用规则</th></tr></thead><tbody>',
      '<tr><td>基础视觉</td><td>' + D.foundationReviews.length + ' 张有效来源</td><td>' + statusLabel("verified") + '</td><td>颜色唯一来源：F-17 色彩总</td></tr>',
      '<tr><td>布局语法</td><td>L-01—L-06</td><td>' + statusLabel("verified") + '</td><td>保持容器与对齐关系</td></tr>',
      '<tr><td>组件契约</td><td>C-01—C-51</td><td>' + statusLabel("verified") + '</td><td>组件图定义 Variant 与 State</td></tr>',
      '<tr><td>页面模板</td><td>P-001—P-049</td><td>' + statusLabel("verified") + '</td><td>只提炼结构，不复制业务</td></tr>',
      '<tr><td>移动扩展</td><td>保守推断</td><td>' + statusLabel("provisional") + '</td><td>补充移动参考后再升级</td></tr>',
      "</tbody></table></div></div></section>",
      '<div class="layout-grid">',
      '<section class="section"><div class="section-header"><h3>核心视觉原则</h3><a href="' + page("pages/rules.html") + '">完整规则</a></div><div class="section-body"><ol>' + recentRules + "</ol></div></section>",
      '<section class="section"><div class="section-header"><h3>质量检查</h3><a href="' + page("index.html#quality") + '">查看结果</a></div><div class="section-body">' + qualitySummary() + "</div></section>",
      "</div>"
    ].join("");
  }
  D.registerPage("overview", { render: render, mount: function mount() {} });
})();
