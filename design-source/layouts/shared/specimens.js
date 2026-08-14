(function registerLayouts() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  D.layouts = (D.layoutContractConfigs || []).slice();

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function source(id, content, className) {
    return '<div class="layout-rule-source ' + (className || "") + '" data-component-source="' + id + '">' + content + "</div>";
  }

  function module(label, span, tone) {
    return '<i class="layout-rule-module is-' + (tone || "primary") + '" style="--span:' + span + '"><span>' + escapeHtml(label) + '</span><small>' + span + "/12</small></i>";
  }

  function frame(label, columns, gutter, margin, compact) {
    var lanes = "";
    for (var index = 0; index < columns; index += 1) lanes += "<i></i>";
    return '<article class="layout-grid-frame is-' + columns + (compact ? " is-compact" : "") + '" style="--grid-columns:' + columns + ';--grid-gutter:' + gutter + 'px;--grid-margin:' + margin + 'px"><header><strong>' + escapeHtml(label) + '</strong><span>' + columns + " columns · " + gutter + " gutter · " + margin + ' margin</span></header><div class="layout-grid-stage">' + lanes + "</div></article>";
  }

  function renderGrid(compact) {
    var grid = compact
      ? frame("XS", 4, 8, 16, true) + frame("S", 8, 8, 16, true) + frame("M+", 12, 16, 24, true)
      : frame("XS · 0–599", 4, 8, 16) + frame("S · 600–1023", 8, 8, 16) + frame("M / L / XL · ≥1024", 12, 16, 24);
    return '<div class="layout-rule-specimen is-grid ' + (compact ? "is-compact" : "") + '" data-layout-id="L-01"><div class="layout-grid-specimens">' + grid + '</div><div class="layout-grid-formula"><span>Container</span><code>columns × width + (columns − 1) × gutter + 2 × margin</code><span>8px base grid · 4px half-step</span></div></div>';
  }

  function containerStage(type, title, value, description) {
    return '<article class="layout-container-rule is-' + type + '"><div class="layout-container-viewport"><i><span>' + escapeHtml(value) + '</span></i></div><div><strong>' + escapeHtml(title) + '</strong><p>' + escapeHtml(description) + "</p></div></article>";
  }

  function renderContainer(compact) {
    return '<div class="layout-rule-specimen is-container ' + (compact ? "is-compact" : "") + '" data-layout-id="L-02"><div class="layout-container-specimens">' +
      containerStage("fluid", "全屏 / Fluid", "100% − margin", "表格、工具、图表和数据密集页面") +
      containerStage("fixed", "固定宽 / Fixed", "max 1136px", "表单、首页、站点和单一内容") +
      (compact ? "" : containerStage("reading", "阅读宽 / Reading", "720–880px", "项目对 Fixed 的可读性扩展")) +
      '</div><p class="layout-rule-note">容器宽度不足时自动减去页面 margin；超宽屏增加留白，不无限拉长字段或正文。</p></div>';
  }

  function topologyRow(items, label) {
    return '<article class="layout-topology-row"><header><strong>' + escapeHtml(label) + '</strong></header><div class="layout-topology-grid">' + items.map(function (item, index) {
      return module(item, item, index === items.length - 1 ? "accent" : "primary");
    }).join("") + "</div></article>";
  }

  function renderFullRow(compact) {
    return '<div class="layout-rule-specimen is-topology ' + (compact ? "is-compact" : "") + '" data-layout-id="L-03">' +
      topologyRow([12], "通栏") +
      topologyRow([6, 6], "同行等权") +
      topologyRow([4, 4, 4], "同行等高") +
      '<footer><span>同一业务行</span><span>同行模块等高</span><span>每页 ≤ 3 种分栏</span></footer></div>';
  }

  function ratioRow(ratio) {
    var values = ratio.split("/").map(Number);
    return '<article class="layout-ratio-row"><strong>' + ratio + '</strong><div>' + values.map(function (value, index) {
      return module(index === 0 ? "A" : "B", value, index === values.length - 1 ? "accent" : "primary");
    }).join("") + "</div></article>";
  }

  function renderTwoColumn(compact) {
    var ratios = compact ? ["3/9", "4/8"] : ["3/9", "9/3", "4/8", "8/4"];
    return '<div class="layout-rule-specimen is-ratios ' + (compact ? "is-compact" : "") + '" data-layout-id="L-04"><div class="layout-ratio-list">' + ratios.map(ratioRow).join("") + '</div><div class="layout-breakpoint-arrow"><span>Desktop · 12 columns</span><b>→</b><span>XS · semantic stack</span></div></div>';
  }

  function renderThreeColumn(compact) {
    var ratios = compact ? ["3/3/6", "3/6/3"] : ["3/3/6", "3/4/5", "3/6/3"];
    return '<div class="layout-rule-specimen is-ratios ' + (compact ? "is-compact" : "") + '" data-layout-id="L-05"><div class="layout-ratio-list">' + ratios.map(function (ratio) {
      var values = ratio.split("/").map(Number);
      return '<article class="layout-ratio-row"><strong>' + ratio + '</strong><div>' + values.map(function (value, index) {
        return module(index === values.length - 1 || ratio === "3/6/3" && index === 1 ? "Main" : "Context", value, index === values.length - 1 || ratio === "3/6/3" && index === 1 ? "accent" : "primary");
      }).join("") + "</div></article>";
    }).join("") + '</div><div class="layout-breakpoint-arrow"><span>3 columns</span><b>→</b><span>Main + overlay</span><b>→</b><span>Single task</span></div></div>';
  }

  function navigationState(label, body, className) {
    return '<article class="layout-navigation-state is-' + className + '"><header><strong>' + escapeHtml(label) + '</strong></header><div>' + body + "</div></article>";
  }

  function renderNavigation(compact) {
    var top = source("C-12", H.topNavigation({ more: true }), "is-top-nav");
    var side = source("C-12", H.sideWebNavigation({ expanded: true }), "is-side-nav");
    var mobileTrigger = H.button("打开导航", "is-secondary", 'type="button" aria-haspopup="dialog"', "menu");
    var mobile = '<div class="layout-mobile-nav-map">' + source("C-02", mobileTrigger) + '<div><span>一级导航</span><span>二级导航</span><span>当前页面</span></div></div>';
    return '<div class="layout-rule-specimen is-navigation ' + (compact ? "is-compact" : "") + '" data-layout-id="L-06"><div class="layout-navigation-sequence">' +
      navigationState("M / L · 展开", '<div class="layout-combined-nav">' + top + side + '<main><span></span><span></span><span></span></main></div>', "desktop") +
      (compact ? "" : navigationState("S · 半收起", '<div class="layout-combined-nav is-medium">' + top + side + '<main><span></span><span></span></main></div>', "tablet")) +
      navigationState("XS · 映射", mobile, "mobile") +
      '</div><p class="layout-rule-note">固定导航不计入内容 Grid；内容容器宽度 = viewport − 固定导航 / 锚点控件。</p></div>';
  }

  function actionCard(action, index) {
    var desktop;
    var mobile;
    if (action.id === "stack") {
      desktop = '<div class="layout-action-business-row"><article><span>01</span><strong>创建对象</strong><p>主要任务</p></article><article><span>02</span><strong>补充资料</strong><p>关联任务</p></article><article><span>03</span><strong>查看记录</strong><p>上下文</p></article></div>';
      mobile = '<div class="layout-action-business-row is-mobile"><article><span>01</span><strong>创建对象</strong><p>主要任务</p></article><article><span>02</span><strong>补充资料</strong><p>关联任务</p></article><article><span>03</span><strong>查看记录</strong><p>上下文</p></article></div>';
    } else if (action.id === "scale") {
      desktop = source("C-51", H.visualizationSpec("bar", { title: "任务趋势" }), "is-action-chart");
      mobile = source("C-51", H.visualizationSpec("bar", { title: "任务趋势" }), "is-action-chart");
    } else if (action.id === "text-stretch") {
      desktop = source("C-49", H.alertSpec({ text: "当前有 3 条记录需要补充负责人信息，完成后才能提交审批。", closable: false }), "is-action-alert");
      mobile = source("C-49", H.alertSpec({ text: "当前有 3 条记录需要补充负责人信息，完成后才能提交审批。", closable: false }), "is-action-alert");
    } else if (action.id === "height-stretch") {
      desktop = source("C-20", H.formField("申请说明", { required: true, control: H.textareaSpec({ value: "补充申请背景、影响范围和期望完成时间。", counter: true }) }), "is-action-field");
      mobile = source("C-20", H.formField("申请说明", { required: true, control: H.textareaSpec({ value: "补充申请背景、影响范围和期望完成时间。", counter: true }) }), "is-action-field");
    } else if (action.id === "scroll") {
      desktop = source("C-40", H.sourceTableSpec({ rows: ["项目 A", "项目 B"], fixedColumns: true, more: true }), "is-action-table");
      mobile = '<div class="layout-action-scroll-window">' + desktop + "</div>";
    } else if (action.id === "collapse") {
      desktop = '<div class="layout-action-toolbar">' + H.button("新建", "is-primary", 'type="button"', "add") + H.button("导入", "", 'type="button"', "upload") + H.button("导出", "", 'type="button"', "download") + "</div>";
      mobile = source("C-08", H.actionDropdown(H.button("更多", "", 'type="button" data-popup-trigger aria-haspopup="menu" aria-expanded="false"', "more_horiz"), ["导入", "导出"], "", false));
    } else if (action.id === "mapping") {
      desktop = source("C-45", H.dialogSpec({ title: "编辑信息", body: "桌面端使用居中 Dialog。", size: "small" }), "is-action-dialog");
      mobile = source("C-46", H.drawerSpec({ title: "编辑信息", body: "移动端使用全屏或底部任务层。", mode: "overlay", size: "small" }), "is-action-drawer");
    }
    return '<article class="layout-action-card is-' + action.id + '"><header><span>' + String(index + 1).padStart(2, "0") + '</span><div><strong>' + escapeHtml(action.name) + '</strong><p>' + escapeHtml(action.rule) + '</p></div></header><div class="layout-action-compare"><div><small>宽屏 · 保持完整能力</small><div class="layout-action-stage">' + desktop + '</div></div><b>→</b><div><small>窄屏 · 响应后</small><div class="layout-action-stage">' + mobile + "</div></div></div></article>";
  }

  function renderResponsiveActions(compact) {
    var actions = D.applicationLayoutFramework.responsiveActions;
    if (compact) actions = [actions[0], actions[4], actions[6]];
    return '<div class="layout-rule-specimen is-actions ' + (compact ? "is-compact" : "") + '" data-layout-id="L-07"><div class="layout-action-list">' + actions.map(actionCard).join("") + "</div></div>";
  }

  D.layoutSpecimens = {
    render: function render(layout, compact) {
      var type = typeof layout === "string" ? layout : layout.preview;
      if (type === "grid") return renderGrid(compact);
      if (type === "container") return renderContainer(compact);
      if (type === "full-row") return renderFullRow(compact);
      if (type === "two-column") return renderTwoColumn(compact);
      if (type === "three-column") return renderThreeColumn(compact);
      if (type === "navigation") return renderNavigation(compact);
      return renderResponsiveActions(compact);
    }
  };

  D.layouts.forEach(function registerLayoutContract(layout) {
    D.registerLayout(layout.id, {
      contract: layout,
      renderSpecimen: function renderSpecimen(compact) {
        return D.layoutSpecimens.render(layout, compact);
      }
    });
  });
})();
