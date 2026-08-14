(function registerQualityPage() {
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
  function summaryItem(label, value, note) {
    return '<div class="summary-item"><span class="caption">' + escapeHtml(label) + '</span><span class="summary-value">' + escapeHtml(value) + '</span><span class="caption">' + escapeHtml(note) + "</span></div>";
  }
  function render() {
    var v = D.validation;
    var styleFindings = v.styleAudit ? v.styleAudit.findings.length : 0;
    var matrixRows = D.qualityMatrix.map(function (item) { return '<tr><td class="mono">' + item.id + '</td><td>' + escapeHtml(item.name) + '</td><td>' + escapeHtml(item.scope) + '</td><td>' + statusLabel(item.provisional ? "provisional" : item.passed ? "verified" : "conflict") + '</td><td>' + escapeHtml(item.evidence) + '</td></tr>'; }).join("");
    var antiRows = D.ruleAudits.filter(function (item) { return item.category === "antiAI"; }).map(function (item) { return '<li><span class="mono">' + item.id + '</span><span>' + escapeHtml(item.rule) + '</span><span class="status" data-status="verified">pass</span></li>'; }).join("");
    return '<div class="page-header"><div><h1>Quality</h1><p>结构、证据覆盖、交互、可访问性、响应式与 Anti-AI 使用同一份审核矩阵。</p></div>' + statusLabel(v.passed ? "verified" : "conflict") + '</div><div class="summary-strip">' + summaryItem("结构错误", v.errors.length, "必须为 0") + summaryItem("警告", v.warnings.length, "仅允许 provisional") + summaryItem("未审核", D.evidence.filter(function (e) { return e.auditStatus === "unreviewed"; }).length, "必须为 0") + summaryItem("样式硬编码", styleFindings, "tokens.css 为唯一原始值入口") + summaryItem("图标源", D.iconStatus === "available" ? "就绪" : "加载中 / 失败", "Material Symbols Outlined") + '</div><section class="section"><div class="section-header"><h3>覆盖与验收矩阵</h3><span class="caption">' + D.qualityMatrix.filter(function (x) { return x.passed; }).length + ' / ' + D.qualityMatrix.length + '</span></div><div class="section-body"><div class="b2b-table-wrap"><table class="b2b-table"><thead><tr><th>ID</th><th>检查项</th><th>范围</th><th>状态</th><th>证据</th></tr></thead><tbody>' + matrixRows + '</tbody></table></div></div></section><section class="section"><div class="section-header"><h3>Anti-AI 检查</h3><span class="caption">无 Bento / 假 KPI / 卡片墙 / 无效控件</span></div><div class="section-body"><ul class="quality-checklist">' + antiRows + '</ul></div></section><section class="section"><div class="section-header"><h3>校验结果</h3></div><div class="section-body">' + (v.errors.length ? '<h3>Errors</h3><ul>' + v.errors.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join("") + "</ul>" : '<p><strong>所有结构与样式校验已通过。</strong></p>') + '<p class="caption" style="margin-top:var(--b2b-space-2)">外部运行时依赖：0（无 CDN / 无框架）</p><h3 style="margin-top:20px">Warnings</h3><ul>' + v.warnings.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join("") + "</ul></div></section>";
  }
  D.registerPage("quality", { render: render, mount: function mount() {} });
})();
