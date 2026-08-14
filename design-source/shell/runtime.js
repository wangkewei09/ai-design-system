(function renderDesignDashboard() {
  "use strict";
  var D = window.B2BDesignSource;
  var body = document.body;
  var base = body.dataset.base || ".";
  var fixedView = body.dataset.view || "dashboard";
  var fixedCategory = body.dataset.category || "";
  var THEME_STORAGE_KEY = "b2b-design-source-theme";
  var RADIUS_STORAGE_KEY = "b2b-design-source-radius";
  var THEMES = [
    { id: "blue", label: "蓝色系" },
    { id: "autumn-red", label: "晚秋红系" },
    { id: "crimson-red", label: "绯红系" }
  ];
  var RADII = [
    { id: "none", label: "无" },
    { id: "small", label: "小" },
    { id: "medium", label: "中" },
    { id: "large", label: "大" }
  ];
  var activeTheme = readStoredTheme();
  var activeRadius = readStoredRadius();

  function getTheme(theme) {
    return THEMES.find(function (item) { return item.id === theme; }) || THEMES[0];
  }

  function getRadius(radius) {
    return RADII.find(function (item) { return item.id === radius; }) || RADII[2];
  }

  function readStoredTheme() {
    try {
      return getTheme(window.localStorage.getItem(THEME_STORAGE_KEY)).id;
    } catch (error) {
      return "blue";
    }
  }

  function readStoredRadius() {
    try {
      return getRadius(window.localStorage.getItem(RADIUS_STORAGE_KEY)).id;
    } catch (error) {
      return "medium";
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      /* file:// and privacy-restricted contexts may not expose storage. */
    }
  }

  function storeRadius(radius) {
    try {
      window.localStorage.setItem(RADIUS_STORAGE_KEY, radius);
    } catch (error) {
      /* file:// and privacy-restricted contexts may not expose storage. */
    }
  }

  function updateThemeControl() {
    var dropdown = document.querySelector("[data-theme-dropdown]");
    if (!dropdown) return;
    var button = dropdown.querySelector("[data-popup-trigger]");
    var currentTheme = getTheme(activeTheme);
    var label = button.querySelector("[data-theme-label]");
    button.setAttribute("aria-label", "主题色，当前：" + currentTheme.label);
    button.title = "主题色 · " + currentTheme.label;
    if (label) label.textContent = currentTheme.label;
    syncSelectionItems(dropdown, "[data-theme-option]", activeTheme, "data-theme-option");
  }

  function applyTheme(theme, persist, announce) {
    activeTheme = getTheme(theme).id;
    document.documentElement.dataset.theme = activeTheme;
    if (persist) storeTheme(activeTheme);
    updateThemeControl();
    if (announce) {
      window.dispatchEvent(new CustomEvent("b2b:themechange", {
        detail: { theme: activeTheme }
      }));
    }
  }

  applyTheme(activeTheme, false, false);

  function updateRadiusControl() {
    var dropdown = document.querySelector("[data-radius-dropdown]");
    if (!dropdown) return;
    var button = dropdown.querySelector("[data-popup-trigger]");
    var currentRadius = getRadius(activeRadius);
    var label = button.querySelector("[data-radius-label]");
    button.setAttribute("aria-label", "组件圆角大小，当前：" + currentRadius.label);
    button.title = "组件圆角 · " + currentRadius.label;
    if (label) label.textContent = currentRadius.label;
    syncSelectionItems(dropdown, "[data-radius-option]", activeRadius, "data-radius-option");
  }

  function applyRadius(radius, persist, announce) {
    activeRadius = getRadius(radius).id;
    document.documentElement.dataset.radius = activeRadius;
    if (persist) storeRadius(activeRadius);
    updateRadiusControl();
    if (announce) {
      window.dispatchEvent(new CustomEvent("b2b:radiuschange", {
        detail: { radius: activeRadius }
      }));
    }
  }

  applyRadius(activeRadius, false, false);

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function selectionIndicator(selected) {
    return selected ? '<span class="b2b-icon" aria-hidden="true" data-menu-selection-indicator>check</span>' : "";
  }

  function syncSelectionItems(root, selector, activeValue, valueAttribute) {
    root.querySelectorAll(selector).forEach(function (item) {
      var selected = item.getAttribute(valueAttribute) === activeValue;
      var indicator = item.querySelector("[data-menu-selection-indicator]");
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-selected", String(selected));
      if (!selected && indicator) indicator.remove();
      if (selected && !indicator) {
        indicator = document.createElement("span");
        indicator.className = "b2b-icon";
        indicator.setAttribute("aria-hidden", "true");
        indicator.setAttribute("data-menu-selection-indicator", "");
        indicator.textContent = "check";
        item.appendChild(indicator);
      }
    });
  }

  function themeOptionsMarkup() {
    return THEMES.map(function (theme) {
      var selected = theme.id === activeTheme;
      return '<button class="demo-menu-item' + (selected ? " is-selected" : "") + '" type="button" role="option" aria-selected="' + selected + '" data-theme-option="' + escapeHtml(theme.id) + '"><span class="shell-option-main"><i class="theme-option-swatch" aria-hidden="true"></i><span>' + escapeHtml(theme.label) + "</span></span>" + selectionIndicator(selected) + "</button>";
    }).join("");
  }

  function radiusOptionsMarkup() {
    return RADII.map(function (radius) {
      var selected = radius.id === activeRadius;
      return '<button class="demo-menu-item' + (selected ? " is-selected" : "") + '" type="button" role="option" aria-selected="' + selected + '" data-radius-option="' + escapeHtml(radius.id) + '"><span class="shell-option-main"><i class="radius-option-preview" aria-hidden="true"></i><span>' + escapeHtml(radius.label) + "</span></span>" + selectionIndicator(selected) + "</button>";
    }).join("");
  }

  function page(path) {
    return base.replace(/\/$/, "") + "/" + path;
  }

  function statusLabel(status) {
    var labels = { exact: "verified", observed: "verified", verified: "verified", inferred: "inferred", provisional: "provisional", conflict: "conflict" };
    var value = labels[status] || status;
    return '<span class="status" data-status="' + escapeHtml(value) + '">' + escapeHtml(value) + "</span>";
  }

  function currentView() {
    if (fixedView !== "dashboard") return fixedView;
    return location.hash.replace(/^#/, "") || "overview";
  }

  function navItems() {
    return [
      ["overview", "总览", D.validation.counts.designEvidence + D.validation.counts.pageEvidence, page("index.html#overview")],
      ["foundations", "Foundations", D.tokens.length, page("pages/foundations.html")],
      ["components", "Components", D.components.length, page("index.html#components")],
      ["layouts", "Layouts", D.layouts.length, page("pages/layouts.html")],
      ["templates", "Templates", D.templates.length, page("pages/templates.html")],
      ["rules", "Rules", Object.keys(D.rules).length, page("pages/rules.html")],
      ["evidence", "Evidence", D.evidence.length, page("pages/evidence.html")],
      ["quality", "Quality", D.validation.errors.length, page("index.html#quality")]
    ];
  }

  function renderShell() {
    var view = currentView();
    var nav = navItems().map(function (item) {
      return '<a class="nav-link ' + (view === item[0] || view.indexOf(item[0]) === 0 ? "is-active" : "") + '" href="' + item[3] + '"><span>' + item[1] + '</span><span class="nav-count">' + item[2] + "</span></a>";
    }).join("");
    var componentDocuments = D.components.map(function (component) {
      var selected = new URLSearchParams(location.search).get("component") === component.id;
      return '<a class="nav-link is-source-title ' + (selected ? "is-active" : "") + '" href="' + page("index.html?component=" + encodeURIComponent(component.id) + "#components") + '"><span><small>' + escapeHtml(component.id) + '</small>' + escapeHtml(component.name) + '</span></a>';
    }).join("");
    document.getElementById("app").innerHTML = [
      '<div class="app-shell">',
      '<aside class="sidebar" aria-label="规范导航">',
      '<a class="brand" href="' + page("index.html") + '"><span class="brand-mark" aria-hidden="true"><span class="b2b-icon">layers</span></span><span><strong>AI Design System</strong><small>v' + D.version + "</small></span></a>",
      '<nav class="sidebar-nav"><div class="nav-group-title">设计系统</div>' + nav,
      '<div class="nav-group-title">组件截图标题 · 原始顺序</div>',
      '<div class="component-source-index">' + componentDocuments + '</div>',
      '</nav><div class="sidebar-footer">原生 HTML / CSS / JavaScript<br>无框架 · 无外部 CDN</div></aside>',
      '<header class="topbar">',
      '<button class="b2b-button is-icon mobile-menu-button" data-mobile-menu aria-label="打开规范导航"><span class="b2b-icon" aria-hidden="true">menu</span></button>',
      '<div class="search-wrap"><label class="sr-only" for="globalSearch">搜索规范</label><input id="globalSearch" class="global-search" type="search" placeholder="搜索组件、Token、模板或截图编号"><div id="searchResults" class="search-results"></div></div>',
      '<div class="topbar-meta"><span>桌面 verified</span><span>·</span><span>移动 provisional</span></div>',
      '<div class="interactive-dropdown shell-control-dropdown radius-control-dropdown is-align-end" data-popup-root data-radius-dropdown data-component-reference="C-08"><button class="b2b-button shell-dropdown-trigger radius-dropdown-trigger" type="button" data-popup-trigger data-component-reference="C-02" aria-haspopup="listbox" aria-expanded="false"><span class="radius-control-preview" aria-hidden="true"></span><span class="radius-control-name">圆角</span><span data-radius-label>中</span><span class="b2b-icon" data-popup-arrow aria-hidden="true">expand_more</span></button><div class="demo-menu is-component-menu shell-control-menu" role="listbox" aria-label="组件圆角大小" data-popup-panel aria-hidden="true">' + radiusOptionsMarkup() + "</div></div>",
      '<div class="interactive-dropdown shell-control-dropdown theme-control-dropdown is-align-end" data-popup-root data-theme-dropdown data-component-reference="C-08"><button class="b2b-button shell-dropdown-trigger theme-dropdown-trigger" type="button" data-popup-trigger data-component-reference="C-02" aria-haspopup="listbox" aria-expanded="false"><span class="theme-control-swatch" aria-hidden="true"></span><span data-theme-label>蓝色系</span><span class="b2b-icon" data-popup-arrow aria-hidden="true">expand_more</span></button><div class="demo-menu is-component-menu shell-control-menu" role="listbox" aria-label="主题色" data-popup-panel aria-hidden="true">' + themeOptionsMarkup() + "</div></div>",
      '</header>',
      '<main class="main"><div id="view" class="content"></div></main>',
      '</div>',
      '<dialog id="inspector" class="inspector"><div class="inspector-head"><strong id="inspectorTitle">详情</strong><button class="b2b-button" data-close-inspector>关闭</button></div><div id="inspectorBody" class="inspector-body"></div></dialog>'
    ].join("");
  }


  function openInspector(title, content, wide) {
    var dialog = document.getElementById("inspector");
    document.getElementById("inspectorTitle").textContent = title;
    document.getElementById("inspectorBody").innerHTML = content;
    dialog.classList.toggle("is-wide", !!wide);
    dialog.showModal();
    initializeRenderedStates(dialog);
  }

  function initializeRenderedStates(root) {
    (root || document).querySelectorAll('[data-indeterminate="true"]').forEach(function (input) {
      input.indeterminate = true;
      var row = input.closest("[data-layout-list-row]");
      if (row) row.classList.add("is-selected");
    });
  }


  function evidenceDetail(item) {
    var coverage = D.coverage.find(function (entry) { return entry.sourceId === item.id; });
    var targets = coverage.tokens.concat(coverage.components, coverage.layouts, coverage.templates);
    if (coverage.supporting) targets.push("supporting structural reference");
    return '<p class="caption">' + escapeHtml(item.id + " · " + item.width + "×" + item.height + " · " + item.confidence) + '</p><dl class="contract-list"><dt>结论</dt><dd>' + escapeHtml(item.conclusion) + '</dd><dt>证据区域</dt><dd>' + escapeHtml(item.evidenceRegion) + '</dd><dt>审核状态</dt><dd>' + escapeHtml(item.auditStatus) + '</dd><dt>映射目标</dt><dd>' + escapeHtml(targets.join(" / ")) + '</dd></dl>' + D.evidenceAssetMarkup(item);
  }

  function searchIndex() {
    var items = [];
    D.tokens.forEach(function (x) { items.push({ title: x.key, meta: x.css + " · " + x.source, href: page("pages/foundations.html?q=" + encodeURIComponent(x.key)) }); });
    D.components.forEach(function (x) { items.push({ title: x.name + " / " + x.englishName, meta: x.id + " · 源截图标题", href: page("index.html?component=" + encodeURIComponent(x.id) + "#components") }); });
    D.layouts.forEach(function (x) { items.push({ title: x.name, meta: x.id + " · Layout · " + x.sources.join(" "), href: page("pages/layouts.html?layout=" + encodeURIComponent(x.id) + "#" + x.id) }); });
    D.templates.forEach(function (x) { items.push({ title: x.name, meta: x.id + " · " + x.archetype + " · " + x.references.join(" "), href: page("pages/templates.html?template=" + encodeURIComponent(x.id) + "#" + x.id) }); });
    D.evidence.forEach(function (x) { items.push({ title: x.id + " " + x.name, meta: x.group + " · " + x.file, href: page("pages/evidence.html?q=" + encodeURIComponent(x.id)) }); });
    return items;
  }

  function bindDashboardEvents() {
    var search = document.getElementById("globalSearch");
    var results = document.getElementById("searchResults");
    var index = searchIndex();
    document.addEventListener("error", function (event) {
      var image = event.target;
      if (!image || image.tagName !== "IMG" || !image.classList.contains("evidence-image")) return;
      var asset = image.closest("[data-evidence-asset]");
      if (!asset) return;
      image.hidden = true;
      image.setAttribute("aria-hidden", "true");
      asset.classList.add("is-missing");
      var note = asset.querySelector(".evidence-local-note");
      if (note) note.hidden = false;
    }, true);
    updateThemeControl();
    updateRadiusControl();
    search.addEventListener("input", function () {
      var query = search.value.trim().toLowerCase();
      if (!query) { results.classList.remove("is-open"); return; }
      var matches = index.filter(function (item) { return (item.title + " " + item.meta).toLowerCase().indexOf(query) >= 0; }).slice(0, 12);
      results.innerHTML = matches.length ? matches.map(function (item) { return '<a class="search-result" href="' + item.href + '"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml(item.meta) + '</small></a>'; }).join("") : '<div class="search-result">没有匹配结果</div>';
      results.classList.add("is-open");
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".search-wrap")) results.classList.remove("is-open");
      if (event.target.closest("[data-close-inspector]")) document.getElementById("inspector").close();
      var themeOption = event.target.closest("[data-theme-option]");
      if (themeOption) applyTheme(themeOption.getAttribute("data-theme-option"), true, true);
      var radiusOption = event.target.closest("[data-radius-option]");
      if (radiusOption) applyRadius(radiusOption.getAttribute("data-radius-option"), true, true);
      var componentButton = event.target.closest("[data-inspect-component]");
      if (componentButton) {
        var component = D.components.find(function (x) { return x.id === componentButton.dataset.inspectComponent; });
        openInspector(component.name + " · " + component.id, D.modules.pages.components.renderDetail(component));
      }
      var layoutButton = event.target.closest("[data-inspect-layout]");
      if (layoutButton) {
        var layout = D.layouts.find(function (x) { return x.id === layoutButton.dataset.inspectLayout; });
        openInspector(layout.name + " · " + layout.id, D.modules.pages.layouts.renderDetail(layout), true);
      }
      var templateButton = event.target.closest("[data-inspect-template]");
      if (templateButton) {
        var template = D.templates.find(function (x) { return x.id === templateButton.dataset.inspectTemplate; });
        openInspector(template.name + " · " + template.id, D.modules.pages.templates.renderDetail(template), true);
      }
      var evidenceButton = event.target.closest("[data-inspect-evidence]");
      if (evidenceButton) {
        var evidence = D.evidence.find(function (x) { return x.id === evidenceButton.dataset.inspectEvidence; });
        openInspector(evidence.name + " · " + evidence.id, evidenceDetail(evidence), true);
      }
      var tokenButton = event.target.closest("[data-inspect-token]");
      if (tokenButton) {
        var token = D.tokens.find(function (x) { return x.key === tokenButton.dataset.inspectToken; });
        openInspector(token.key, '<dl class="contract-list"><dt>分类</dt><dd>' + escapeHtml(token.category + " / " + token.group) + '</dd><dt>层级</dt><dd>' + escapeHtml(token.tier) + '</dd><dt>CSS</dt><dd class="mono">' + escapeHtml(token.css) + '</dd><dt>值</dt><dd class="mono">' + escapeHtml(token.value) + '</dd><dt>用途</dt><dd>' + escapeHtml(token.usage) + '</dd><dt>来源</dt><dd>' + escapeHtml(token.source) + '</dd><dt>可信度</dt><dd>' + statusLabel(token.confidence) + "</dd></dl>");
      }
    });

    window.addEventListener("hashchange", function () {
      if (fixedView === "dashboard") renderView();
    });
    window.addEventListener("b2b:icon-status", function () {
      document.body.classList.toggle("icons-ready", D.iconStatus === "available");
      if (["overview", "foundations", "quality"].indexOf(currentView()) >= 0) renderView();
    });
    window.addEventListener("storage", function (event) {
      if (event.key === THEME_STORAGE_KEY) applyTheme(event.newValue, false, true);
    });
  }

  function renderView() {
    var view = currentView();
    var renderers = {
      overview: function () { return D.modules.pages.overview.render(); },
      foundations: function () { return D.modules.pages.foundations.render(); },
      components: function () { return D.modules.pages.components.render(); },
      layouts: function () { return D.modules.pages.layouts.render(); },
      templates: function () { return D.modules.pages.templates.render(); },
      responsive: function () { return D.modules.pages.responsive.render(); },
      rules: function () { return D.modules.pages.rules.render(); },
      visualization: function () { return D.modules.pages.visualization.render(); },
      evidence: function () { return D.modules.pages.evidence.render(); },
      quality: function () { return D.modules.pages.quality.render(); }
    };
    var target = document.getElementById("view");
    if (view.indexOf("components-") === 0) target.innerHTML = D.modules.pages.components.render();
    else target.innerHTML = (renderers[view] || D.modules.pages.overview.render)();
    initializeRenderedStates(target);

    var pageModule = D.modules.pages[view];
    if (pageModule && typeof pageModule.mount === "function") pageModule.mount(target);
    document.dispatchEvent(new CustomEvent("b2b:specimens-rendered", {
      detail: { root: target }
    }));
    if (document.getElementById("evidenceTable")) {
      var params = new URLSearchParams(location.search);
      if (params.get("q")) document.getElementById("evidenceSearch").value = params.get("q");
      D.modules.pages.evidence.renderTable();
      ["evidenceGroup", "evidenceConfidence"].forEach(function (id) { document.getElementById(id).addEventListener("change", D.modules.pages.evidence.renderTable); });
      document.getElementById("evidenceSearch").addEventListener("input", D.modules.pages.evidence.renderTable);
    }
    document.querySelectorAll(".nav-link").forEach(function (link) {
      var linkUrl = new URL(link.href, document.baseURI);
      if (link.classList.contains("is-source-title")) {
        link.classList.toggle("is-active", linkUrl.searchParams.get("component") === new URLSearchParams(location.search).get("component"));
        return;
      }
      var linkView = linkUrl.hash
        ? linkUrl.hash.replace(/^#/, "")
        : linkUrl.pathname.split("/").pop().replace(/\.html$/, "");
      link.classList.toggle("is-active", linkView === view);
    });
    applyDeepLink(target);
  }

  function applyDeepLink(root) {
    var params = new URLSearchParams(location.search);
    var tokenQuery = params.get("q");
    var target = null;
    if (currentView() === "foundations" && tokenQuery) target = Array.from(root.querySelectorAll("[data-inspect-token]")).find(function (item) { return item.dataset.inspectToken.toLowerCase() === tokenQuery.toLowerCase(); });
    if (currentView() === "layouts" && params.get("layout")) target = document.getElementById(params.get("layout"));
    if (currentView() === "templates" && params.get("template")) target = document.getElementById(params.get("template"));
    if (target) {
      target.classList.add("is-search-match");
      window.setTimeout(function () { target.scrollIntoView({ block: "center", behavior: "smooth" }); }, 0);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderShell();
    bindDashboardEvents();
    renderView();
  });
})();
