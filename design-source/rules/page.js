(function registerRulesPage() {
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
    var names = { antiAI: "Anti-AI UI", componentUsage: "组件使用", accessibility: "可访问性", responsive: "响应式", content: "内容规范" };
    return '<div class="page-header"><div><h1>Rules</h1><p>每条规则具有稳定 ID、执行方式、可信度和审核状态；“减少 AI 感”由可检查约束落实。</p></div>' + statusLabel("verified") + '</div><div class="summary-strip">' + summaryItem("规则总数", D.ruleAudits.length, "自动计算") + summaryItem("已审核", D.ruleAudits.filter(function (x) { return x.auditStatus === "reviewed"; }).length, "必须全部") + summaryItem("Anti-AI", D.rules.antiAI.length, "模板与审查") + summaryItem("可访问性", D.rules.accessibility.length, "语义与键盘") + '</div><div class="layout-grid">' + Object.keys(D.rules).map(function (key) {
      var audits = D.ruleAudits.filter(function (item) { return item.category === key; });
      return '<section class="section" style="margin-top:0"><div class="section-header"><h3>' + names[key] + '</h3><span class="caption">' + audits.length + ' rules</span></div><div class="section-body"><div class="rule-list">' + audits.map(function (item) { return '<article class="rule-row"><span class="mono">' + item.id + '</span><div><p>' + escapeHtml(item.rule) + '</p><small>' + escapeHtml(item.enforcement) + '</small></div>' + statusLabel(item.confidence) + '</article>'; }).join("") + "</div></div></section>";
    }).join("") + "</div>";
  }
  D.registerPage("rules", { render: render, mount: function mount() {} });
})();
