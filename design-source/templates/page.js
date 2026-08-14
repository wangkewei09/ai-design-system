(function registerTemplatesPage() {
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

  function statusLabel() {
    return '<span class="status" data-status="verified">verified</span>';
  }

  function summaryItem(label, value, note) {
    return '<div class="summary-item"><span class="caption">' + escapeHtml(label) + '</span><span class="summary-value">' + escapeHtml(value) + '</span><span class="caption">' + escapeHtml(note) + "</span></div>";
  }

  function templateSpecimen(template, compact) {
    var module = D.modules.templates[template.id];
    return module && module.renderSpecimen ? module.renderSpecimen(compact) : D.pageTemplateSpecimens.render(template, compact);
  }

  function renderSource() {
    return '<section class="template-v4-source"><div><span class="b2b-icon" aria-hidden="true">responsive_layout</span><div><strong>响应式规范 · 典型业务场景完整还原</strong><p>首页、表单/说明、数据表格、登录/注册等场景图已归入页面模板；这里展示完整页面尺寸，不再使用低于基础字号的缩略文案。</p></div></div><a class="b2b-button is-secondary" href="../pages/responsive.html">查看响应式规范<span class="b2b-icon" aria-hidden="true">arrow_forward</span></a></section>';
  }

  function renderBoundary() {
    return '<section class="template-v4-boundary"><article><span>LAYOUT</span><strong>空间规则</strong><p>Grid、Container、通栏、分栏、导航壳和允许的响应动作。</p></article><article><span>TEMPLATE</span><strong>页面任务</strong><p>业务区域顺序、页面状态、跨断点重排和核心交互。</p></article><article><span>COMPONENT</span><strong>交互真相</strong><p>按钮、输入、表格、分页、导航、Dialog 等直接复用，不复制实现。</p></article></section>';
  }

  function renderIndex() {
    return '<nav class="template-v4-index" aria-label="模板快速导航">' + D.templates.map(function (template) {
      return '<a href="#' + template.id + '"><span>' + template.id + '</span><strong>' + escapeHtml(template.name) + "</strong></a>";
    }).join("") + "</nav>";
  }

  function scenarioRange(template) {
    var map = {
      T1: "首页 · 图 056–072",
      T2: "数据表格 · 图 091–107",
      T3: "布局重排 · 图 109–110",
      T4: "表单 / 说明 · 图 073–090",
      T5: "首页 / 图表 · 图 056–072",
      T6: "固定宽页面 · 图 013–015",
      T7: "阅读内容 · 固定宽扩展",
      T8: "组件映射 · 图 047–050",
      T9: "表单 / 说明 · 图 073–090",
      T10: "登录 / 注册 · 图 111–116",
      T11: "编排新增 · 全屏 12 列",
      T12: "编排新增 · 定宽 1136",
      T13: "编排新增 · 排版层级",
      T14: "编排新增 · 边缘与基线"
    };
    return map[template.id] || template.references[0];
  }

  function templateShowcase(template, index) {
    var variants = template.variants || [];
    var components = template.components || [];
    return '<section class="template-v4-showcase" id="' + template.id + '">' +
      '<header class="template-v4-showcase-head"><div class="template-v4-showcase-title"><span>' + String(index + 1).padStart(2, "0") + '</span><div><small>' + template.id + ' · ' + escapeHtml(template.archetype) + '</small><h2>' + escapeHtml(template.name) + '</h2><p>' + escapeHtml(template.primaryTask) + '</p></div></div><div class="template-v4-showcase-evidence"><span>' + escapeHtml(scenarioRange(template)) + '</span>' + statusLabel() + '</div></header>' +
      '<div class="template-v4-contract-strip' + (components.length ? " has-components" : "") + '"><div><span>页面壳</span><strong>' + escapeHtml(template.shell) + '</strong></div><div><span>断点映射</span><strong>' + escapeHtml(template.responsive) + '</strong></div>' + (components.length ? '<div><span>组件复用</span><strong>' + escapeHtml(components.join(" · ")) + "</strong></div>" : "") + "</div>" +
      '<div class="template-v4-viewport"><div class="template-v4-browser-chrome"><span></span><span></span><span></span><b>完整页面预览 · 当前视口实时响应</b></div><div class="template-v4-page-stage">' + templateSpecimen(template, false) + '</div></div>' +
      '<footer class="template-v4-showcase-foot"><div class="template-v4-variants">' + variants.map(function (variant) { return '<span>' + escapeHtml(variant) + "</span>"; }).join("") + '</div><button class="b2b-button is-text" data-inspect-template="' + template.id + '">查看区域、状态与约束<span class="b2b-icon" aria-hidden="true">arrow_forward</span></button></footer>' +
    "</section>";
  }

  function render() {
    return '<div class="template-v4">' +
      '<div class="page-header template-v4-page-head"><div><span class="template-v4-eyebrow">RESPONSIVE PAGE ARCHETYPES</span><h1>Page Templates</h1><p>14 类真实页面任务按完整页面尺寸呈现；新增栅格、间距、排版与对齐编排模板，视口变窄时直接触发现有组件的响应行为。</p></div>' + statusLabel() + '</div>' +
      '<div class="summary-strip">' +
        summaryItem("页面模板", D.templates.length, "T1—T14") +
        summaryItem("业务场景图", "61", "图 056–116") +
        summaryItem("原 Layout 归位", "4", "首页 / 表单 / 表格 / 登录") +
        summaryItem("完整预览", "100%", "无 transform 缩放") +
        summaryItem("组件复用", "100%", "无自造控件") +
      '</div>' +
      renderSource() +
      renderBoundary() +
      renderIndex() +
      '<div class="template-v4-showcase-list">' + D.templates.map(templateShowcase).join("") + "</div>" +
    "</div>";
  }

  function renderDetail(template) {
    var variants = template.variants || [];
    var components = template.components || [];
    return '<div class="template-full">' + templateSpecimen(template, false) + '</div><section class="section"><div class="section-body"><dl class="contract-list"><dt>页面原型</dt><dd>' + escapeHtml(template.archetype) + '</dd><dt>主要任务</dt><dd>' + escapeHtml(template.primaryTask) + '</dd><dt>页面壳</dt><dd>' + escapeHtml(template.shell) + '</dd><dt>变体</dt><dd>' + escapeHtml(variants.join(" / ")) + '</dd>' + (components.length ? '<dt>组件复用</dt><dd>' + escapeHtml(components.join(" / ")) + "</dd>" : "") + '<dt>证据</dt><dd>' + escapeHtml(template.references.join(" / ")) + '</dd><dt>区域</dt><dd>' + escapeHtml(template.regions.join(" → ")) + '</dd><dt>槽位</dt><dd>' + escapeHtml(template.slots.join(" / ")) + '</dd><dt>状态</dt><dd>' + escapeHtml(template.states.join(" / ")) + '</dd><dt>交互</dt><dd>' + escapeHtml(template.interactions.join("；")) + '</dd><dt>响应式</dt><dd>' + escapeHtml(template.responsive) + '</dd><dt>禁止</dt><dd>' + escapeHtml(template.constraints.join("；")) + '</dd></dl></div></section>';
  }

  function mount() {
    if (document.body.dataset.templatePageBound === "true") return;
    document.body.dataset.templatePageBound = "true";
    document.addEventListener("click", function (event) {
      var master = event.target.closest && event.target.closest("[data-template-master]");
      if (master) {
        var root = master.closest("[data-template-master-detail]");
        if (root) root.classList.add("is-detail-open");
      }
      var back = event.target.closest && event.target.closest("[data-template-master-back]");
      if (back) {
        var detailRoot = back.closest("[data-template-master-detail]");
        if (detailRoot) detailRoot.classList.remove("is-detail-open");
      }
    });
  }

  D.registerPage("templates", {
    render: render,
    mount: mount,
    renderDetail: renderDetail
  });
  mount();
})();
