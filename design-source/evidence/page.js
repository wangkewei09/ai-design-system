(function registerEvidencePage() {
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
    var covered = D.coverage.filter(function (item) { return item.covered; }).length;
    return '<div class="page-header"><div><h1>Evidence</h1><p>' + D.evidence.length + ' 条原始证据均有审核状态与结论映射；原图只在打开详情时加载。</p></div>' + statusLabel("verified") + '</div><div class="summary-strip">' + summaryItem("证据总数", D.evidence.length, "F / L / C / P") + summaryItem("已审核", D.evidence.filter(function (x) { return x.auditStatus === "reviewed"; }).length, "必须全部") + summaryItem("已映射", covered, "必须等于证据总数") + summaryItem("未映射", D.coverage.length - covered, "必须为 0") + '</div><div class="filterbar"><label for="evidenceGroup">来源</label><select id="evidenceGroup"><option value="">全部</option><option value="foundation">Foundation</option><option value="layout">Layout</option><option value="component">Component</option><option value="page">Page</option></select><label for="evidenceConfidence">可信度</label><select id="evidenceConfidence"><option value="">全部</option><option value="exact">exact</option><option value="observed">observed</option><option value="inferred">inferred</option><option value="provisional">provisional</option><option value="conflict">conflict</option></select><label for="evidenceSearch">搜索</label><input id="evidenceSearch" type="search" placeholder="编号、名称、映射目标"></div><div id="evidenceTable"></div>';
  }
  function renderTable() {
    var container = document.getElementById("evidenceTable");
    if (!container) return;
    var group = document.getElementById("evidenceGroup").value;
    var confidence = document.getElementById("evidenceConfidence").value;
    var query = document.getElementById("evidenceSearch").value.toLowerCase();
    var items = D.evidence.filter(function (item) {
      var coverage = D.coverage.find(function (entry) { return entry.sourceId === item.id; });
      var targets = coverage ? coverage.tokens.concat(coverage.components, coverage.layouts, coverage.templates).join(" ") + (coverage.supporting ? " supporting" : "") : "";
      return (!group || item.group === group) && (!confidence || item.confidence === confidence) && (!query || [item.id, item.name, item.file, item.pageType, targets].join(" ").toLowerCase().indexOf(query) >= 0);
    });
    container.innerHTML = '<div class="evidence-result-count">显示 ' + items.length + ' / ' + D.evidence.length + ' 条</div><div class="b2b-table-wrap"><table class="b2b-table"><thead><tr><th>ID</th><th>名称</th><th>类型</th><th>尺寸</th><th>可信度</th><th>结论</th><th>映射目标</th><th>操作</th></tr></thead><tbody>' + items.map(function (item) {
      var coverage = D.coverage.find(function (entry) { return entry.sourceId === item.id; });
      var targets = coverage.tokens.concat(coverage.components, coverage.layouts, coverage.templates);
      if (coverage.supporting) targets.push("supporting");
      return '<tr><td class="mono">' + item.id + '</td><td>' + escapeHtml(item.name) + '<div class="caption">' + escapeHtml(item.file) + '</div></td><td>' + escapeHtml(item.pageType || item.category) + '</td><td>' + item.width + '×' + item.height + '</td><td>' + statusLabel(item.confidence) + '</td><td class="evidence-conclusion">' + escapeHtml(item.conclusion) + '</td><td class="evidence-targets">' + targets.slice(0, 5).map(function (target) { return '<span>' + escapeHtml(target) + '</span>'; }).join("") + (targets.length > 5 ? '<small>+' + (targets.length - 5) + '</small>' : '') + '</td><td><button class="b2b-button is-text" data-inspect-evidence="' + item.id + '">查看原图</button></td></tr>';
    }).join("") + "</tbody></table></div>";
  }
  function renderDetail(item) {
    var coverage = D.coverage.find(function (entry) { return entry.sourceId === item.id; });
    var targets = coverage.tokens.concat(coverage.components, coverage.layouts, coverage.templates);
    if (coverage.supporting) targets.push("supporting structural reference");
    return '<p class="caption">' + escapeHtml(item.id + " · " + item.width + "×" + item.height + " · " + item.confidence) + '</p><dl class="contract-list"><dt>结论</dt><dd>' + escapeHtml(item.conclusion) + '</dd><dt>证据区域</dt><dd>' + escapeHtml(item.evidenceRegion) + '</dd><dt>审核状态</dt><dd>' + escapeHtml(item.auditStatus) + '</dd><dt>映射目标</dt><dd>' + escapeHtml(targets.join(" / ")) + '</dd></dl>' + D.evidenceAssetMarkup(item);
  }
  D.registerPage("evidence", { render: render, mount: function mount() {}, renderTable: renderTable, renderDetail: renderDetail });
})();
