(function registerComponentsPage() {
  "use strict";
  var D = window.B2BDesignSource;
  var body = document.body;
  var base = body.dataset.base || ".";
  var fixedView = body.dataset.view || "dashboard";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function page(path) { return base.replace(/\/$/, "") + "/" + path; }
  function statusLabel(status) {
    var labels = { exact: "verified", observed: "verified", verified: "verified", inferred: "inferred", provisional: "provisional", conflict: "conflict" };
    var value = labels[status] || status;
    return '<span class="status" data-status="' + escapeHtml(value) + '">' + escapeHtml(value) + "</span>";
  }
  function renderRestorationPlan(selectedId) {
    var plan = D.componentRestoration;
    if (!plan) return "";
    var completed = plan.items.filter(function (item) { return item.status === "completed"; }).length;
    var active = plan.items.find(function (item) { return item.status === "in-progress"; });
    var checks = [["inventory", "源图盘点"], ["visual", "视觉复刻"], ["motion", "Arco 动效"], ["desktop", "桌面对比"], ["mobileKeyboard", "移动/键盘"]];
    var items = plan.items.map(function (item) {
      var isSelected = selectedId === item.id;
      var checkCount = Object.keys(item.checks).filter(function (key) { return item.checks[key]; }).length;
      return '<a class="restoration-item ' + (isSelected ? "is-selected " : "") + 'is-' + item.status + '" href="?component=' + encodeURIComponent(item.id) + '#components"><span class="restoration-index">' + String(item.sequence).padStart(2, "0") + '</span><span class="restoration-name">' + escapeHtml(item.id + " · " + item.title) + '</span><span class="restoration-count">' + checkCount + '/5</span><span class="status" data-status="' + item.status + '">' + escapeHtml(item.status) + "</span></a>";
    }).join("");
    var activeChecks = active ? checks.map(function (check) {
      return '<span class="restoration-check ' + (active.checks[check[0]] ? "is-done" : "") + '"><span class="b2b-icon" aria-hidden="true">' + (active.checks[check[0]] ? "check_circle" : "radio_button_unchecked") + "</span>" + escapeHtml(check[1]) + "</span>";
    }).join("") : "";
    return '<section class="restoration-plan"><div class="restoration-summary"><div><strong>逐组件复刻计划</strong><span>严格按 C-01—C-51 串行；未通过五项门槛不进入下一项。</span></div><div class="restoration-progress"><strong>' + completed + '/51</strong><span>已完成</span></div></div>' + (active ? '<div class="restoration-active"><span class="status" data-status="in-progress">in-progress</span><strong>' + escapeHtml(active.id + " · " + active.title) + '</strong><div class="restoration-checks">' + activeChecks + "</div></div>" : "") + '<details class="restoration-list"><summary>查看全部 51 项计划</summary><div>' + items + "</div></details></section>";
  }
  function render() {
    var selectedId = new URLSearchParams(location.search).get("component") || "";
    var selectedComponent = D.components.find(function (item) { return item.id === selectedId; });
    var pageTitle = selectedComponent ? selectedComponent.name : "Components";
    var pageDescription = selectedComponent && selectedComponent.id === "C-52" ? "可通过 API 参数配置的 AI 聊天框，包含消息、工具状态、附件与输入区。" : selectedComponent ? "当前文档严格对应源截图标题“" + selectedComponent.name + "”，不使用二次聚合分类。" : "按 C-01—C-51 源截图标题与原始顺序展示；每个标题对应一张独立规范截图。";
    var options = ['<option value="">全部截图标题</option>'].concat(D.components.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '" ' + (item.id === selectedId ? "selected" : "") + '>' + escapeHtml(item.id + " · " + item.name) + "</option>";
    })).join("");
    var categoryOptions = ['<option value="">全部截图分类</option>'].concat(Array.from(new Set(D.components.map(function (item) { return item.category; }))).map(function (category) {
      return '<option value="' + escapeHtml(category) + '">' + escapeHtml(category) + '</option>';
    })).join("");
    return [
      '<div class="page-header"><div><h1>' + escapeHtml(pageTitle) + '</h1><p>' + escapeHtml(pageDescription) + '</p></div>' + statusLabel("verified") + "</div>",
      renderRestorationPlan(selectedId),
      '<div class="filterbar"><label for="componentSource">截图标题</label><select id="componentSource">' + options + '</select><label for="componentCategory">截图分类</label><select id="componentCategory">' + categoryOptions + '</select><label for="componentConfidence">可信度</label><select id="componentConfidence"><option value="">全部</option><option value="observed">verified</option><option value="conflict">conflict</option></select><label for="demoState">标本状态</label><select id="demoState"><option value="default">Default</option><option value="hover">Hover</option><option value="focus">Focus</option><option value="active">Active</option><option value="selected">Selected</option><option value="disabled">Disabled</option><option value="loading">Loading</option><option value="error">Error</option></select><label for="componentViewport">视口</label><select id="componentViewport"><option value="desktop">Desktop verified</option><option value="mobile">Mobile provisional</option></select><label for="componentMapping">实现映射</label><select id="componentMapping"><option value="native">原生 HTML/CSS/JS</option><option value="future">未来 shadcn 映射（未启用）</option></select></div>',
      '<div id="componentGrid" class="component-grid ' + (fixedView.indexOf("components-") === 0 ? "is-spec-view " : "") + (selectedId ? "is-source-detail" : "") + '"></div>'
    ].join("");
  }
  function renderGrid() {
    var grid = document.getElementById("componentGrid");
    if (!grid) return;
    var selectedId = document.getElementById("componentSource").value;
    var category = document.getElementById("componentCategory").value;
    var confidence = document.getElementById("componentConfidence").value;
    var state = document.getElementById("demoState").value;
    var viewport = document.getElementById("componentViewport").value;
    var mapping = document.getElementById("componentMapping").value;
    var query = (new URLSearchParams(location.search).get("q") || "").toLowerCase();
    var items = D.components.filter(function (item) {
      var matchesSource = !selectedId || item.id === selectedId;
      var matchesCategory = !category || item.category === category;
      var matchesConfidence = !confidence || item.confidence === confidence;
      var haystack = [item.id, item.name, item.englishName, item.category, item.purpose, item.evidenceNotes, item.tokens.join(" ")].join(" ").toLowerCase();
      return matchesSource && matchesCategory && matchesConfidence && (mapping === "native" || item.futureMapping.indexOf("暂不启用") < 0) && (!query || haystack.indexOf(query) >= 0);
    });
    var detailed = Boolean(selectedId) || fixedView.indexOf("components-") === 0;
    grid.classList.toggle("is-mobile-preview", viewport === "mobile");
    grid.innerHTML = items.length ? items.map(function (component) {
      var source = D.evidence.find(function (item) { return item.id === component.sources[0]; });
      return '<article class="component-card ' + (detailed ? "is-spec-card" : "") + '" data-component-card="' + component.id + '"><div class="component-card-head"><div><strong>' + escapeHtml(component.name) + '</strong><small>' + escapeHtml(source ? component.id + " · 源截图标题 · " + source.file : component.id + " · AI聊天框") + '</small></div><div class="component-head-status">' + statusLabel(component.confidence) + '<span class="status" data-status="' + component.restoration.status + '">' + escapeHtml(component.restoration.status) + '</span></div></div><div class="component-preview demo" data-demo-state="' + escapeHtml(state) + '">' + D.componentSpecimens.render(component, !detailed) + '</div><div class="component-evidence-note"><strong>源图结论</strong><span>' + escapeHtml(component.evidenceNotes) + '</span></div><div class="component-card-foot"><span>' + escapeHtml(component.id + " · 原生 HTML/CSS/JS") + '</span><div class="button-group"><button class="b2b-button is-text" data-reset-component="' + component.id + '">重置演示</button>' + (source ? '<button class="b2b-button is-text" data-inspect-evidence="' + source.id + '">查看源图</button>' : '') + '<button class="b2b-button is-text" data-inspect-component="' + component.id + '">查看契约</button></div></div></article>';
    }).join("") : '<div class="empty-result">没有匹配的组件。</div>';
    document.dispatchEvent(new CustomEvent("b2b:specimens-rendered", { detail: { root: grid } }));
  }
  function renderDetail(component) {
    var motion = component.motionReference ? '<dt>动效参考</dt><dd><a href="' + escapeHtml(component.motionReference.url) + '" target="_blank" rel="noreferrer">' + escapeHtml(component.motionReference.source) + '</a><br>' + escapeHtml(component.motionReference.rule) + '</dd>' : "";
    return '<div class="demo" data-demo-state="default"><div class="component-preview is-detail">' + D.componentSpecimens.render(component, false) + '</div></div><div class="section" style="margin-top:16px"><div class="section-body"><p>' + escapeHtml(component.purpose) + '</p><dl class="contract-list"><dt>来源</dt><dd>' + component.sources.join(", ") + '</dd><dt>Anatomy</dt><dd>' + component.anatomy.join("；") + '</dd><dt>Variants</dt><dd>' + component.variants.join(", ") + '</dd><dt>Sizes</dt><dd>' + component.sizes.join(", ") + '</dd><dt>States</dt><dd>' + component.states.join(", ") + '</dd><dt>Token</dt><dd>' + component.tokens.join(", ") + '</dd><dt>源图结论</dt><dd>' + escapeHtml(component.evidenceNotes) + '</dd>' + motion + '<dt>当前实现</dt><dd>原生 HTML / CSS / JavaScript；暂不引入 shadcn。</dd><dt>可访问性</dt><dd>' + component.accessibility.join("；") + '</dd><dt>禁止</dt><dd>' + component.usage.prohibited.join("；") + '</dd></dl></div></div>';
  }
  function mount() {
    if (!document.getElementById("componentGrid")) return;
    renderGrid();
    ["componentSource", "componentCategory", "componentConfidence", "demoState", "componentViewport", "componentMapping"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", renderGrid);
    });
    document.getElementById("componentSource").addEventListener("change", function (event) {
      var id = event.target.value;
      location.href = page("index.html" + (id ? "?component=" + encodeURIComponent(id) : "") + "#components");
    });
  }
  D.registerPage("components", { render: render, mount: mount, renderGrid: renderGrid, renderDetail: renderDetail });
})();
