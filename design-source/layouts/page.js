(function registerLayoutsPage() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function statusLabel(status) {
    var value = status === "inferred" ? "inferred" : "verified";
    return '<span class="status" data-status="' + value + '">' + value + "</span>";
  }

  function summaryItem(label, value, note) {
    return '<div class="summary-item"><span class="caption">' + escapeHtml(label) + '</span><span class="summary-value">' + escapeHtml(value) + '</span><span class="caption">' + escapeHtml(note) + "</span></div>";
  }

  function layoutPreview(layout, compact) {
    var module = D.modules.layouts[layout.id];
    return module && module.renderSpecimen ? module.renderSpecimen(compact) : D.layoutSpecimens.render(layout, compact);
  }

  function sectionHeading(index, title, description, evidence) {
    return '<div class="section-header layout-v4-section-head"><div><span class="layout-v4-index">' + escapeHtml(index) + '</span><div><h2>' + escapeHtml(title) + '</h2><p>' + escapeHtml(description) + '</p></div></div><div class="layout-v4-evidence"><span>' + escapeHtml(evidence || "原规范图示已核对") + '</span>' + statusLabel("verified") + "</div></div>";
  }

  function renderSource(framework) {
    return '<section class="layout-v4-source"><div><span class="b2b-icon" aria-hidden="true">fact_check</span><div><strong>' + escapeHtml(framework.source.title) + '</strong><p>正文 10,903 字与 105 张有效示意图已逐项核对；以下内容用本地结构和现有组件还原，不直接贴图代替规则。</p></div></div><a class="b2b-button is-secondary" href="' + escapeHtml(framework.source.url) + '" target="_blank" rel="noreferrer">查看原规范<span class="b2b-icon" aria-hidden="true">open_in_new</span></a></section>';
  }

  function renderCoverage() {
    var groups = [
      ["001–009", "基础概念", "跨设备、4/8/12 栅格、8px/4px 间距与 16px 组件安全边距", "Layouts"],
      ["010–030", "断点与布局", "五档断点、全屏/固定宽、通栏/双栏/三栏与七类响应动作", "Layouts"],
      ["031–046", "响应式导航", "顶部、侧边、组合导航的展开、半收起、Drawer 与全屏映射", "Layouts"],
      ["047–052", "组件适配", "Dialog、Dropdown、Table、Pagination 的压缩、滚动与能力映射", "Layouts"],
      ["056–116", "典型业务场景", "首页、表单/说明、数据表格、登录/注册的完整页面变体", "Templates"]
    ];
    return '<div class="layout-v4-coverage">' + groups.map(function (group) {
      return '<article><span>' + group[0] + '</span><div><strong>' + group[1] + '</strong><p>' + group[2] + '</p></div><b>' + group[3] + "</b></article>";
    }).join("") + "</div>";
  }

  function renderBreakpointTable(framework) {
    return '<div class="layout-v4-breakpoint-table"><div class="layout-v4-table-head"><span>断点</span><span>范围</span><span>Columns</span><span>Gutter</span><span>Margin</span><span>布局行为</span></div>' + framework.breakpoints.map(function (band) {
      return '<div class="layout-v4-table-row"><strong>' + band.name + '</strong><code>' + band.range + '</code><span>' + band.columns + '</span><span>' + band.gutter + 'px</span><span>' + band.edge + '</span><p>' + band.shell + "</p></div>";
    }).join("") + "</div>";
  }

  function renderGridPrinciples(framework) {
    return '<div class="layout-v4-principles"><article><span>8</span><div><strong>Web 基础单位</strong><p>默认 8px；复杂界面可使用 4px 半格，但不能引入任意间距。</p></div></article><article><span>4</span><div><strong>Mobile 基础单位</strong><p>默认 4pt / dp；必要时使用 2pt / dp 半格。</p></div></article><article><span>16</span><div><strong>组件安全边距</strong><p>模态组件外围至少保留 16px；Dialog 收缩过程使用 32px 四周安全距离。</p></div></article><article class="is-wide"><span>12</span><div><strong>稳定等分</strong><p>推荐 1 / 2 / 3 / 4 / 6 / 12 等分；避免 5 / 7 等分造成跨断点映射不稳定。</p></div></article></div>';
  }

  function gridColumns(count) {
    var columns = "";
    for (var index = 0; index < count; index += 1) columns += "<i></i>";
    return columns;
  }

  function navigationGridSpec(framework, band) {
    var breakpointId = band === "wide" ? "m" : band;
    var breakpoint = framework.breakpoints.find(function (item) {
      return item.id === breakpointId;
    });
    var margin = parseInt(breakpoint.edge, 10);
    var contentSpans = band === "wide" ? [8, 4] : band === "s" ? [5, 3] : [4, 0];
    return {
      columns: breakpoint.columns,
      gutter: breakpoint.gutter,
      margin: margin,
      mainSpan: contentSpans[0],
      contextSpan: contentSpans[1]
    };
  }

  function renderGridAnatomy() {
    return '<figure class="grid-restore-anatomy" aria-label="响应式 4、8、12 列栅格结构示意">' +
      '<div class="grid-restore-anatomy-stage">' +
        '<div class="grid-restore-margin is-left"></div><div class="grid-restore-margin is-right"></div>' +
        '<div class="grid-restore-columns">' + gridColumns(12) + '</div>' +
        '<div class="grid-restore-page-ghost"><header><i></i><b></b><span></span><span></span><span></span><span></span></header><main><div></div><div></div><div></div><div></div><div></div><div></div></main></div>' +
      '</div>' +
    "</figure>";
  }

  function renderGridDefinition() {
    return '<div class="grid-restore-definition"><p>定义栅格系统是一个多设备适配通用的辅助定位系统，通常由列（Column）、槽（Gutter）、安全边距（Margin）三个属性构成。</p><ul><li><strong>列（Column）：</strong>构成栅格的主要基础单元。列的数量受设备屏幕尺寸影响，不同设备尺寸对应不同的列数。（在响应式中，为了内容能适应各种屏幕尺寸，列宽度通常以百分比定义）</li><li><strong>槽（Gutter）：</strong>用来控制列与列之间的距离关系。同一断点区间内，槽通常是固定值。槽越小，网格布局内容越紧密；槽越大，页面留白越多，页面元素间更有呼吸感。</li><li><strong>安全边距（Margin）：</strong>内容区离栅格容器边缘的距离，避免容器内有效内容溢出容器外。</li></ul></div>';
  }

  function renderGridInfo(title, bullets) {
    return '<div class="grid-restore-info" data-component-source="C-49"><div class="grid-restore-info-head"><span class="b2b-icon" aria-hidden="true">info</span><strong>' + escapeHtml(title) + '</strong></div><ul>' + bullets.map(function (bullet) { return '<li>' + escapeHtml(bullet) + "</li>"; }).join("") + "</ul></div>";
  }

  function renderDeviceGridTable() {
    var rows = [
      ["Web 端/桌面端", "12", "16", "24"],
      ["Pad 端", "8", "8", "16"],
      ["移动端/小程序", "4", "8", "16"]
    ];
    return '<div class="b2b-table-wrap grid-restore-table"><table class="b2b-table"><thead><tr><th>常见设备容器</th><th>列数 Column</th><th>槽宽度数值 Gutter</th><th>安全边距 Margin</th></tr></thead><tbody>' + rows.map(function (row) {
      return '<tr>' + row.map(function (cell, index) { return '<td>' + (index === 0 ? "<strong>" + cell + "</strong>" : cell) + "</td>"; }).join("") + "</tr>";
    }).join("") + '</tbody></table></div><blockquote class="grid-restore-formula">列数 × 列宽度 +（列数−1）× 水槽宽 + 安全边距 × 2 = 栅格容器总宽（屏幕尺寸）</blockquote>';
  }

  function divisionRow(columns, moduleCount) {
    var span = columns / moduleCount;
    var modules = "";
    for (var index = 0; index < moduleCount; index += 1) modules += '<i class="layout-grid-framework__item" style="--module-span:' + span + '"></i>';
    return '<div class="grid-restore-division-row" data-module-count="' + moduleCount + '"><span>' + moduleCount + ' 个模块</span><div class="layout-grid-framework">' + modules + "</div></div>";
  }

  function responsiveSpan(columns, moduleCount) {
    return columns % moduleCount === 0 ? columns / moduleCount : 1;
  }

  function responsiveDivisionRow(moduleCount) {
    var modules = "";
    var spanStyle = "--module-span-l:" + responsiveSpan(12, moduleCount) + ";--module-span-s:" + responsiveSpan(8, moduleCount) + ";--module-span-xs:" + responsiveSpan(4, moduleCount);
    for (var index = 0; index < moduleCount; index += 1) modules += '<i class="layout-grid-framework__item" style="' + spanStyle + '"></i>';
    return '<div class="grid-restore-division-row" data-module-count="' + moduleCount + '"><span>' + moduleCount + ' 个模块</span><div class="layout-grid-framework">' + modules + "</div></div>";
  }

  function renderDivisionPanel(name, columns, divisions, size, gutter, margin) {
    return '<article class="grid-restore-division-panel is-' + size + '" style="--device-columns:' + columns + ';--device-gutter:' + gutter + 'px;--device-margin:' + margin + 'px;--division-row-count:' + divisions.length + '"><header><div><strong>' + escapeHtml(name) + '</strong><span>' + columns + ' 列 · ' + gutter + 'px 间距 · ' + margin + 'px 边距</span></div><div class="grid-restore-mode-switch" role="group" aria-label="' + escapeHtml(name) + '容器对齐方式"><button type="button" data-grid-edge-mode="safe" aria-pressed="true">安全边距</button><button type="button" data-grid-edge-mode="edge" aria-pressed="false">贴边</button></div></header><div class="grid-restore-division-scroll"><div class="grid-restore-division-canvas"><div class="grid-restore-division-columns">' + gridColumns(columns) + '</div><div class="grid-restore-division-rows">' + divisions.map(function (division) { return divisionRow(columns, division); }).join("") + "</div></div></div></article>";
  }

  function renderGridDivisions() {
    var divisions = [1, 2, 3, 4, 6, 8, 12];
    return '<div class="grid-restore-divisions"><article class="grid-restore-division-panel is-responsive responsive-grid-spec" style="--division-row-count:6"><header><div><strong>实时响应式栅格</strong><span class="grid-restore-current-spec is-desktop">M / L / XL · 12 列 · 16px 间距 · 24px 边距</span><span class="grid-restore-current-spec is-tablet">S · 8 列 · 8px 间距 · 16px 边距</span><span class="grid-restore-current-spec is-mobile">XS · 4 列 · 8px 间距 · 16px 边距</span></div><div class="grid-restore-mode-switch" role="group" aria-label="响应式容器对齐方式"><button type="button" data-grid-edge-mode="safe" aria-pressed="true">安全边距</button><button type="button" data-grid-edge-mode="edge" aria-pressed="false">贴边</button></div></header><div class="grid-restore-responsive-note"><span class="b2b-icon" aria-hidden="true">responsive_layout</span><p>宽度随容器流式伸缩；跨越 600px、1024px 时自动切换列数与间距，1440px、1920px 继续保持 12 列并扩展列宽。</p></div><div class="grid-restore-division-scroll"><div class="grid-restore-division-canvas"><div class="grid-restore-division-columns">' + gridColumns(12) + '</div><div class="grid-restore-division-rows">' + divisions.map(responsiveDivisionRow).join("") + "</div></div></div></article></div>";
  }

  function renderGridSystem(framework) {
    return '<div class="grid-restore">' +
      renderGridDefinition() +
      renderGridAnatomy() +
      '<section class="grid-restore-copy"><h3>常见设备下的栅格使用</h3><h4>基础网格（栅格最小单位）</h4><p>基础网格即栅格中最小单元格，是所有页面元素的基础。列和槽的宽度都是以最小单元格为基本单位进行增加或减少。目前定义以 8px 为最小单元格，用 8 的倍数来定义模块间距和元素尺寸。通常情况下，倍数 n 为大于 0 的正整数；面对业务中的复杂场景，也可以根据业务情况取 n=0.5、1.5 等值进行整体更加灵活的适配。</p>' +
        renderGridInfo("为什么选择 8px 作为最小单元格，而非更灵活的 4px 呢？", ["主流桌面设备的屏幕分辨率在竖直与水平方向基本都可以被 8 整除，使用 8 作为最小原子足够普适。", "使用 4px 会导致整个页面分割非常细，设计复杂度增加。"]) +
      '</section>' +
      '<section class="grid-restore-copy"><h3>栅格定制</h3><p>槽（Gutter）和安全边距（Margin）的值支持自定义，用于满足特殊产品、场景响应式需要。</p><ul><li>槽的值越大界面元素间的距离越大。同时槽的数值不建议大于列间距，避免整体布局显得割裂。</li><li>安全边距需遵循产品本身的规则（例如 UD 建议安全边距为 24px，特殊业务可以按自身场景调整）。</li></ul><p>在栅格系统中，提供 12 列、8 列、4 列的网格分别对应 Web 端/桌面端、Pad 端、移动端三种不同的屏幕设备，以及对应的 Gutter、Margin 数值。（Gutter 和 Margin 宽度为最小单元格的倍数）</p>' + renderDeviceGridTable() + '</section>' +
      '<section class="grid-restore-copy grid-restore-breakpoints"><h3>断点 / Breakpoints</h3><p>断点由视口宽度驱动：XS 使用 4 列，S 使用 8 列，M / L / XL 使用 12 列。断点内 Gutter 与 Margin 保持稳定，变化的是可用列宽；跨断点时再切换列数和间距参数。</p>' +
        renderBreakpointTable(framework) +
      '</section>' +
      '<section class="grid-restore-copy"><h3>栅格等分与宽度自适应</h3><p>下面是实际响应式框架：浏览器宽度变化时自动切换 4 / 8 / 12 列，模块宽度按可用空间流式计算。当前断点只展示能够被总列数整除的等分方式。</p>' +
        renderGridDivisions() +
        renderGridInfo("为什么栅格不建议 5 等分、7 等分情况？", ["Gutter 值的计算：Gutter 在不同断点下也是变化的，分成 5 等分以后模块之间的 Gutter 无法落在栅格的 Gutter 上，前端需要重新计算每个模块的宽度。", "响应规则的制定：模块占据的空间无法用栅格数量表达，只能用占据页面的百分比来表达。", "页面规律性：过多的组合方式会让页面无规律可循，降低系统页面的一致性。"]) +
      "</section>" +
    "</div>";
  }

  function renderContainerCanvas(type, title, description) {
    return '<article class="layout-framework-container-demo is-' + type + '" data-resizable-container="' + type + '">' +
      '<header><div><strong>' + escapeHtml(title) + '</strong><p>' + escapeHtml(description) + '</p></div><output data-resize-output>读取真实宽度…</output></header>' +
      '<div class="layout-framework-resize-stage">' +
        '<div class="layout-framework-demo-page">' +
          '<div class="layout-framework-demo-margin is-left"></div><div class="layout-framework-demo-margin is-right"></div>' +
          '<div class="layout-framework-demo-grid is-content-grid">' + gridColumns(12) + '</div>' +
          '<div class="layout-framework-demo-ui"><header><i></i><b></b><span></span><span></span><span></span></header><nav></nav><main><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></main></div>' +
        '</div>' +
      '</div>' +
      '<div class="layout-framework-breakpoint-ruler" aria-label="真实视口断点">' +
        '<i data-viewport-marker><em></em><span>当前</span></i>' +
        '<b style="--breakpoint-position:0%"><em>0</em><span>XS</span></b>' +
        '<b style="--breakpoint-position:31.25%"><em>600</em><span>S</span></b>' +
        '<b style="--breakpoint-position:53.333%"><em>1024</em><span>M</span></b>' +
        '<b style="--breakpoint-position:75%"><em>1440</em><span>L</span></b>' +
        '<b style="--breakpoint-position:100%"><em>1920</em><span>XL</span></b>' +
      '</div>' +
    "</article>";
  }

  function syncContainerDemos(root) {
    var viewportWidth = Math.round(window.innerWidth);
    var columns = viewportWidth < 600 ? 4 : viewportWidth < 1024 ? 8 : 12;
    var gutter = viewportWidth < 1024 ? 8 : 16;
    var minimumMargin = viewportWidth < 1024 ? 16 : 24;
    var modules = viewportWidth < 600 ? 1 : viewportWidth < 1024 ? 2 : viewportWidth < 1440 ? 3 : 4;
    var moduleSpan = columns / modules;
    var band = viewportWidth < 600 ? "XS" : viewportWidth < 1024 ? "S" : viewportWidth < 1440 ? "M" : viewportWidth < 1920 ? "L" : "XL";
    var markerPosition = Math.max(0, Math.min(100, viewportWidth / 1920 * 100));

    root.querySelectorAll("[data-resizable-container]").forEach(function (demo) {
      var stage = demo.querySelector(".layout-framework-resize-stage");
      var output = demo.querySelector("[data-resize-output]");
      var marker = demo.querySelector("[data-viewport-marker]");
      var stageWidth = Math.round(stage.getBoundingClientRect().width);
      var activeMargin = minimumMargin;
      var contentWidth = Math.max(0, stageWidth - activeMargin * 2);

      if (demo.dataset.resizableContainer === "fixed") {
        contentWidth = Math.min(1200, Math.max(0, stageWidth - minimumMargin * 2));
        activeMargin = Math.max(minimumMargin, (stageWidth - contentWidth) / 2);
      }

      demo.dataset.demoColumns = String(columns);
      demo.dataset.demoModules = String(modules);
      stage.style.setProperty("--demo-columns", String(columns));
      stage.style.setProperty("--demo-gutter", gutter + "px");
      stage.style.setProperty("--demo-shell-margin", minimumMargin + "px");
      stage.style.setProperty("--demo-content-margin", activeMargin + "px");
      stage.style.setProperty("--demo-modules", String(modules));
      stage.style.setProperty("--demo-module-span", String(moduleSpan));
      marker.style.left = markerPosition + "%";
      output.textContent = "当前视口 " + viewportWidth + "px · " + band + " · " + columns + "列";
      output.setAttribute("aria-label", "当前真实视口 " + viewportWidth + " 像素，内容区 " + contentWidth + " 像素");
    });
  }

  function renderContainers() {
    return '<div class="layout-framework-page-types">' +
      '<div class="layout-framework-copy"><h3>页面类型</h3><p>响应式页面主要根据内容区域宽度划分为全屏和定宽两种类型。全屏页面的内容区域随浏览器宽度流式伸缩；定宽页面达到宽度上限后保持固定，通过两侧留白控制阅读宽度。</p></div>' +
      '<div class="layout-framework-copy"><h3>全屏</h3><p>内容容器水平区域随屏幕尺寸自动缩放，安全边距（Margin）跟随断点变化。适用于表格、工具、图表以及需要更大操作空间的数据密集页面。</p></div>' +
      renderContainerCanvas("fluid", "全屏 / Fluid", "跟随当前真实视口；栅格与白色内容块在断点处自动重排") +
      '<div class="layout-framework-copy"><h3>定宽</h3><p>内容区域在小屏幕下自适应缩放，达到上限后保持固定。内容宽度上限为 1200px；更适合首页、录入表单、官网和内容相对单一的页面。</p></div>' +
      renderContainerCanvas("fixed", "固定宽 / Fixed", "单一内容块上限 1200px；紫色透明遮罩表示两侧 Margin") +
      '<aside class="layout-framework-decision"><span class="b2b-icon" aria-hidden="true">info</span><div><strong>判断使用全屏还是定宽适配方式的标准？</strong><p><b>全屏类型：</b>信息内容多、部分内容可能被遮挡，需要更大空间查看或编辑，例如表格、工具和图表。</p><p><b>定宽类型：</b>内容相对单一，希望用户聚焦关键内容，例如表单录入、产品首页或官网。</p></div></aside>' +
    "</div>";
  }

  function ratioPreview(label, values, letters) {
    var columns = values.map(function (value) { return value + "fr"; }).join(" ");
    return '<article class="layout-framework-ratio"><strong>' + escapeHtml(label) + '</strong><div style="grid-template-columns:' + columns + '">' + values.map(function (value, index) {
      return '<section><i>' + escapeHtml(letters[index]) + '</i><b>' + value + '</b><span></span><span></span><span></span></section>';
    }).join("") + "</div></article>";
  }

  function alignmentRows(rows, status) {
    return '<article class="layout-framework-alignment is-' + status + '"><div class="layout-framework-alignment-grid">' + gridColumns(12) + '</div><div class="layout-framework-alignment-rows">' + rows.map(function (row) {
      return '<div>' + row.map(function (span) { return '<i style="--span:' + span + '"><b>' + span + '</b></i>'; }).join("") + "</div>";
    }).join("") + '</div><footer><span class="b2b-icon" aria-hidden="true">' + (status === "good" ? "check_circle" : "cancel") + '</span><div><strong>' + (status === "good" ? "推荐使用" : "不建议使用") + '</strong><p>' + (status === "good" ? "同行划分始终落在 12 栅格线上；响应过程中允许整行堆叠，不建议调换通栏顺序。" : "同一页面内划分方式过多会形成错位分割线，降低页面规律性和跨断点稳定性。") + "</p></div></footer></article>";
  }

  function renderPassThroughExamples() {
    return '<div class="layout-framework-pass-through"><article><strong>全屏通栏</strong><div class="layout-framework-pass-stage is-fluid"><div>' + gridColumns(12) + '</div><main><i></i><i></i><i></i><i></i><i></i><i></i><i></i></main></div></article><article><strong>定宽通栏</strong><div class="layout-framework-pass-stage is-fixed"><div>' + gridColumns(12) + '</div><main><i></i><i></i><i></i><i></i><i></i><i></i><i></i></main></div></article></div>';
  }

  function renderResponsivePrinciples() {
    return '<section class="layout-framework-responsive-rules"><div class="layout-framework-copy"><h3>响应式适配规则 / Responsive Design Rules</h3><p><strong>通栏规则：</strong>通栏是在页面中承载具体内容的容器，通常撑满浏览器或分栏的整个宽度。模块在不同断点下不会跳到另一个通栏容器中，同一通栏内按自身规则拉伸、换行、滚动或收起。</p><ol><li>横向位于同一通栏的模块等高</li><li>模块不会跨通栏迁移</li><li>同一通栏内遵循各自伸缩规则</li></ol></div><div class="layout-framework-rule-figures"><article><strong>横向模块类型</strong><div class="layout-framework-lane-demo"><header><i></i><b></b><span></span><span></span></header><main><i class="is-fixed">固定模块</i><i class="is-fluid">可变模块</i><i class="is-blank">空白模块</i></main><footer></footer></div></article><article><strong>同一通栏内的宽度分配</strong><div class="layout-framework-column-demo"><header><i></i><b></b><span></span><span></span></header><main><i>目录 240<br>（固定）</i><i>表单 60%<br>（可变）</i><i>占位 40%<br>（空白）</i></main></div></article></div></section>';
  }

  function renderTopology() {
    return '<div class="layout-framework-topologies">' +
      '<div class="layout-framework-copy"><h3>常见布局</h3><p>无论全屏还是定宽，都可以将内容区按照通栏、双栏和三栏三种方式整体布局。所有比例均落在 12 栅格上，同一业务行中的模块保持等高。</p></div>' +
      '<section class="layout-framework-topology-group" id="L-03"><div class="layout-framework-copy"><h3>通栏布局</h3><p>单行内容横向撑满整个内容区。不同通栏可以采用 12、6/6、4/4/4 等分栏比例，但同一页面内不建议超过三种分栏方式。</p></div>' +
        renderPassThroughExamples() +
        '<div class="layout-framework-alignment-compare">' + alignmentRows([[3, 3, 3, 3], [3, 3, 3, 3], [6, 6]], "good") + alignmentRows([[8, 4], [4, 8], [3, 3, 3, 3], [4, 4, 4]], "bad") + "</div>" +
      '</section>' +
      '<section class="layout-framework-topology-group" id="L-04"><div class="layout-framework-copy"><h3>两栏布局</h3><p>两栏布局又称 AB 分区布局。不同分区内的模块高度可以不一致；占据较多栅格的分区可以按需进一步分栏。</p></div><div class="layout-framework-ratio-pairs">' +
        ratioPreview("3+9", [3, 9], ["A", "B"]) + ratioPreview("9+3", [9, 3], ["A", "B"]) + ratioPreview("4+8", [4, 8], ["A", "B"]) + ratioPreview("8+4", [8, 4], ["A", "B"]) +
      '</div></section>' +
      '<section class="layout-framework-topology-group" id="L-05"><div class="layout-framework-copy"><h3>三栏布局</h3><p>三栏布局适用于信息层级较多的业务场景。布局比例可根据业务调整，例如 3/3/6、3/4/5、3/6/3；页面整体已经较分散，不建议继续深层嵌套。</p></div><div class="layout-framework-ratio-triples">' +
        ratioPreview("3+3+6", [3, 3, 6], ["A", "B", "C"]) + ratioPreview("3+4+5", [3, 4, 5], ["A", "B", "C"]) + ratioPreview("3+6+3", [3, 6, 3], ["A", "B", "C"]) +
      "</div></section>" +
      renderResponsivePrinciples() +
    "</div>";
  }

  function renderModuleBehaviors(framework) {
    return '<div class="layout-v4-module-behaviors">' + framework.moduleBehaviors.map(function (item, index) {
      return '<article class="is-' + item.id + '"><div class="layout-v4-module-demo"><i></i><i></i><i></i></div><span>0' + (index + 1) + '</span><div><strong>' + item.name + '</strong><p>' + item.rule + "</p></div></article>";
    }).join("") + "</div>";
  }

  function renderNavigationMatrix(framework) {
    return '<div class="layout-v4-nav-matrix">' + framework.navigation.map(function (item) {
      return '<article><header><strong>' + item.name + '</strong><span>' + item.id.toUpperCase() + '</span></header><div><p><b>M / L / XL</b>' + item.wide + '</p><p><b>S</b>' + item.medium + '</p><p><b>XS</b>' + item.small + "</p></div></article>";
    }).join("") + "</div>";
  }

  function renderNavigationStatusCard(title, status, count, tone, key) {
    var moreTrigger = H.button("", "is-icon is-subtle", 'type="button" data-popup-trigger aria-haspopup="menu" aria-expanded="false" aria-label="' + title + '更多操作"', "more_horiz");
    var moreMenu = H.actionDropdown(moreTrigger, [
      { label: "查看详情", icon: "visibility", attrs: 'data-navigation-card-action="查看详情" data-navigation-card-key="' + key + '"' },
      { label: "标记完成", icon: "check_circle", attrs: 'data-navigation-card-action="标记完成" data-navigation-card-key="' + key + '"' },
      { label: "归档", icon: "archive", attrs: 'data-navigation-card-action="归档" data-navigation-card-key="' + key + '"' }
    ], "navigation-lab-card-menu", false);
    return H.cardSpec({
      title: title,
      icon: "task_alt",
      body: H.tagSpec({ type: "status", text: status, color: tone }) + '<span class="navigation-lab-card-count">' + count + " 项任务</span>",
      meta: "更新于今天",
      headerAction: moreMenu,
      footerAction: H.button("查看", "is-text", 'type="button" data-navigation-card-view data-navigation-card-key="' + key + '"'),
      rootAttrs: 'data-navigation-summary-card data-navigation-card-key="' + key + '" data-navigation-status="' + key + '"'
    });
  }

  function renderNavigationContent(framework, band) {
    var spec = navigationGridSpec(framework, band);
    var gridStyle = "--responsive-grid-columns:" + spec.columns + ";--responsive-grid-gutter:" + spec.gutter + "px;--responsive-grid-margin:" + spec.margin + "px";
    var filterTrigger = H.button('<span data-navigation-filter-label>筛选</span>', "is-secondary", 'type="button" data-popup-trigger aria-haspopup="menu" aria-expanded="false"', "tune");
    var filter = H.actionDropdown(filterTrigger, [
      { label: "全部任务", icon: "view_list", attrs: 'data-navigation-filter="all"' },
      { label: "进行中", icon: "schedule", attrs: 'data-navigation-filter="progress"' },
      { label: "待处理", icon: "pending_actions", attrs: 'data-navigation-filter="pending"' },
      { label: "已完成", icon: "check_circle", attrs: 'data-navigation-filter="done"' }
    ], "navigation-lab-filter", false);
    var table = H.sourceTableSpec({
      rows: ["方案评审", "视觉走查", "研发联调"],
      density: "compact",
      fixedColumns: true,
      more: true
    });
    var pagination = H.paginationSpec({
      current: 1,
      totalPages: 6,
      pages: [1, 2, 3],
      small: true,
      totalText: "共 18 条"
    });
    var context = '<div class="navigation-lab-context-components" data-component-source="C-35">' +
      H.accordionSpec({ title: "今日提醒", body: "2 项任务将在今天到期。", expanded: true }) +
      H.accordionSpec({ title: "协作动态", body: "设计评审新增 3 条评论。", expanded: false }) +
      H.accordionSpec({ title: "快捷入口", body: H.button("创建任务", "is-text", 'type="button" data-navigation-context-action="创建任务"', "add"), expanded: false }) +
    "</div>";
    return '<main class="navigation-lab-content responsive-grid-spec" style="' + gridStyle + '" aria-label="示例内容区">' +
      '<div class="navigation-lab-grid-overlay" aria-hidden="true">' + gridColumns(12) + '</div>' +
      '<div class="navigation-lab-content-head"><div><strong>工作台</strong><span>' + spec.columns + ' Columns · Gutter ' + spec.gutter + ' · Margin ' + spec.margin + '</span><output data-navigation-feedback aria-live="polite">全部任务</output></div>' + filter + "</div>" +
      '<div class="navigation-lab-summary" data-component-source="C-34">' +
        renderNavigationStatusCard("内容模块 A", "进行中", 8, "orange", "progress") +
        renderNavigationStatusCard("内容模块 B", "待处理", 5, "blue", "pending") +
        renderNavigationStatusCard("内容模块 C", "已完成", 12, "green", "done") +
      "</div>" +
      '<div class="navigation-lab-body"><section><header><strong>主内容区 · ' + spec.mainSpan + " / " + spec.columns + '</strong><span>Table + Pagination</span></header><div class="navigation-lab-table" data-component-source="C-40">' + table + '</div><div class="navigation-lab-pagination" data-component-source="C-15">' + pagination + '</div></section><aside><strong>上下文 · ' + spec.contextSpan + " / " + spec.columns + "</strong>" + context + "</aside></div>" +
      '<div class="navigation-lab-grid-measure" aria-hidden="true"><i></i><span>栅格容器宽度</span><i></i></div>' +
    "</main>";
  }

  function renderNavigationAnchor() {
    return '<aside class="navigation-lab-anchor" aria-label="页内锚点固定区域" data-component-source="C-17"><strong>页内导航</strong>' + H.anchorSpec({ labels: ["框架规则", "断点映射", "栅格计算", "组件适配"] }) + '<span>固定区域 · 锚点</span></aside>';
  }

  function renderNavigationContentFrame(framework, band) {
    return '<div class="navigation-lab-content-frame">' + renderNavigationContent(framework, band) + renderNavigationAnchor() + "</div>";
  }

  function renderMobileNavigationShell(kind, framework) {
    var title = kind === "top" ? "顶部导航" : kind === "side" ? "侧边导航" : "组合导航";
    return '<div class="navigation-lab-mobile-shell" data-mobile-shell>' +
      '<header><button class="b2b-button is-icon is-subtle" type="button" data-nav-drawer-trigger aria-expanded="false" aria-label="打开导航"><span class="b2b-icon" aria-hidden="true">menu</span></button><a class="nav-brand" href="#navigation"><span class="b2b-icon" aria-hidden="true">deployed_code</span><strong>Product name</strong></a><div><button class="b2b-button is-icon is-subtle" type="button" data-navigation-shell-action="搜索" aria-label="搜索"><span class="b2b-icon" aria-hidden="true">search</span></button><span class="source-avatar is-size-24">A</span></div></header>' +
      '<div class="navigation-lab-mobile-body"><button class="b2b-button is-secondary" type="button" data-nav-drawer-trigger aria-expanded="false"><span class="b2b-icon" aria-hidden="true">menu</span>打开导航</button>' + renderNavigationContentFrame(framework, "xs") + '</div>' +
      '<div class="navigation-lab-drawer" aria-hidden="true"><button class="navigation-lab-scrim" type="button" data-nav-drawer-close aria-label="关闭导航"></button><nav aria-label="' + title + '移动端导航"><header><strong>' + title + '</strong><button class="b2b-button is-icon is-subtle" type="button" data-nav-drawer-close aria-label="关闭导航"><span class="b2b-icon" aria-hidden="true">close</span></button></header><button type="button" data-mobile-nav-item>一级导航<span class="b2b-icon" aria-hidden="true">chevron_right</span></button><button type="button" data-mobile-nav-item>一级导航<span class="b2b-icon" aria-hidden="true">chevron_right</span></button><button class="is-active" type="button" data-mobile-nav-group aria-expanded="true">一级导航<span class="b2b-icon" aria-hidden="true">expand_less</span></button><div data-mobile-nav-submenu><button type="button" data-mobile-nav-item>二级导航</button><button class="is-active" type="button" data-mobile-nav-item>当前页面</button><button type="button" data-mobile-nav-item>二级导航</button></div><button type="button" data-mobile-nav-item>一级导航<span class="b2b-icon" aria-hidden="true">chevron_right</span></button></nav></div>' +
    "</div>";
  }

  function renderNavigationShell(kind, band, framework) {
    if (band === "xs") return renderMobileNavigationShell(kind, framework);

    var medium = band === "s";
    var top = '<div class="navigation-lab-top" data-component-source="C-12">' + H.topNavigation({ more: medium, activeIndex: medium ? 1 : 4 }) + "</div>";
    var side = '<div class="navigation-lab-side" data-component-source="C-12">' + H.sideWebNavigation({ expanded: !medium }) + "</div>";
    var content = renderNavigationContentFrame(framework, band);
    if (kind === "top") return '<div class="navigation-lab-product-shell is-top-only">' + top + content + "</div>";
    if (kind === "side") return '<div class="navigation-lab-product-shell is-side-only">' + side + content + "</div>";
    return '<div class="navigation-lab-product-shell is-combined">' + top + side + content + "</div>";
  }

  function navigationRuleCopy(kind, band) {
    var copy = {
      top: {
        wide: ["展开", "完整展示品牌、一级导航与产品操作；导航项保持原有顺序。"],
        s: ["半收起", "按优先级保留主要导航，次要项进入 More，产品操作不被压缩。"],
        xs: ["映射", "保留品牌与核心入口，其余导航映射到全屏菜单。"]
      },
      side: {
        wide: ["展开", "M / L / XL 使用 240px 展开态，二三级层级在栏内直接呈现。"],
        s: ["半收起", "S 使用 64px 图标态，Hover 或 Focus 展开二三级级联菜单。"],
        xs: ["映射", "XS 隐藏固定侧栏，通过 Drawer 唤起并保持完整层级路径。"]
      },
      combined: {
        wide: ["展开", "顶部负责全局与功能，侧栏负责二三级；两者均保持完整能力。"],
        s: ["半收起", "顶部收起次要项，侧栏切换图标态，把可用宽度让给内容区。"],
        xs: ["映射", "固定导航退出页面流，统一映射为全屏逐级导航入口。"]
      }
    };
    return copy[kind][band];
  }

  function renderNavigationRuleRow(band, label) {
    var kinds = ["top", "side", "combined"];
    return '<article class="navigation-lab-rule" data-nav-rule="' + band + '"><div><strong>' + label + '</strong><span data-nav-rule-status></span></div>' + kinds.map(function (kind) {
      var rule = navigationRuleCopy(kind, band);
      return '<p data-nav-rule-copy="' + kind + '" data-rule-status="' + rule[0] + '">' + rule[1] + "</p>";
    }).join("") + '<div class="navigation-lab-rule-icon" aria-hidden="true"><i></i><b></b></div></article>';
  }

  function renderNavigationMiniature(band, label, status) {
    return '<button class="navigation-lab-mini" type="button" data-nav-band="' + band + '" aria-pressed="' + String(band === "wide") + '"><span><strong>' + label + '</strong><small>' + status + '</small></span><div aria-hidden="true"><i class="is-top"></i><i class="is-side"></i><i class="is-content"></i><i class="is-trigger"><span class="b2b-icon">menu</span></i></div></button>';
  }

  function renderNavigationLab(framework) {
    var navigationGrid = framework.navigationGrid;
    var kinds = [
      ["top", "顶部导航"],
      ["side", "侧边导航"],
      ["combined", "组合导航"]
    ];
    var bands = [
      ["wide", "M / L / XL"],
      ["s", "S"],
      ["xs", "XS"]
    ];
    var shells = [];
    kinds.forEach(function (kind) {
      bands.forEach(function (band) {
        shells.push('<div class="navigation-lab-shell" data-nav-shell data-kind="' + kind[0] + '" data-band="' + band[0] + '"' + (kind[0] === "combined" && band[0] === "wide" ? "" : " hidden") + ">" + renderNavigationShell(kind[0], band[0], framework) + "</div>");
      });
    });

    return '<div class="navigation-lab" data-nav-lab data-nav-kind="combined" data-nav-breakpoint="wide" data-nav-grid="true" data-nav-anchor="true">' +
      '<div class="navigation-lab-toolbar">' +
        '<div class="navigation-lab-segment" role="group" aria-label="导航类型">' + kinds.map(function (kind) { return '<button type="button" data-nav-kind="' + kind[0] + '" aria-pressed="' + String(kind[0] === "combined") + '">' + kind[1] + "</button>"; }).join("") + "</div>" +
        '<div class="navigation-lab-toolbar-end"><div class="navigation-lab-segment is-breakpoint" role="group" aria-label="预览断点">' + bands.map(function (band) { return '<button type="button" data-nav-band="' + band[0] + '" aria-pressed="' + String(band[0] === "wide") + '">' + band[1] + "</button>"; }).join("") + '</div><div class="navigation-lab-visibility" role="group" aria-label="框架辅助显示"><button type="button" data-nav-grid-toggle aria-pressed="true"><span class="b2b-icon" aria-hidden="true">grid_view</span>栅格</button><button type="button" data-nav-anchor-toggle aria-pressed="true"><span class="b2b-icon" aria-hidden="true">format_list_bulleted</span>右侧锚点</button></div></div>' +
      "</div>" +
      '<section class="navigation-lab-grid-rule"><div><span class="b2b-icon" aria-hidden="true">view_column</span><div><strong>' + escapeHtml(navigationGrid.title) + '</strong><p>' + escapeHtml(navigationGrid.rule) + '</p></div></div><code>' + escapeHtml(navigationGrid.formula) + '</code><div class="navigation-lab-grid-legend"><span><i class="is-fixed"></i>固定区域</span><span><i class="is-margin"></i>安全边距</span><span><i class="is-column"></i>内容列</span></div></section>' +
      '<div class="navigation-lab-workbench"><div class="navigation-lab-canvas">' + shells.join("") + '</div><aside class="navigation-lab-rules" aria-label="断点行为规则"><header><strong>断点行为规则</strong><span>同一框架，不同优先级</span></header>' + renderNavigationRuleRow("wide", "M / L / XL") + renderNavigationRuleRow("s", "S") + renderNavigationRuleRow("xs", "XS") + "</aside></div>" +
      '<div class="navigation-lab-compare"><header><strong>响应式行为对照</strong><span>选择任一状态可同步上方预览</span></header><div>' + renderNavigationMiniature("wide", "M / L / XL", "展开") + '<span class="b2b-icon" aria-hidden="true">arrow_forward</span>' + renderNavigationMiniature("s", "S", "半收起") + '<span class="b2b-icon" aria-hidden="true">arrow_forward</span>' + renderNavigationMiniature("xs", "XS", "映射") + "</div><footer><span class=\"b2b-icon\" aria-hidden=\"true\">grid_view</span><strong>固定导航不计入内容 Grid</strong><p>内容容器宽度 = viewport − 固定导航 / 锚点控件；导航变化不改变内容自身的栅格规则。</p></footer></div>" +
    "</div>";
  }

  function refreshNavigationShellComponents(shell) {
    if (!shell) return;
    window.requestAnimationFrame(function () {
      shell.querySelectorAll("[data-scrollbar-spec]").forEach(function (scrollbar) {
        if (scrollbar._b2bUpdateThumbs) scrollbar._b2bUpdateThumbs();
      });
      shell.querySelectorAll("[data-table-fixed-scroll]").forEach(function (table) {
        table.dispatchEvent(new Event("scroll", { bubbles: true }));
      });
    });
  }

  function syncNavigationShellSideState(nav) {
    if (!nav) return;
    var shell = nav.closest(".navigation-lab-product-shell");
    if (!shell) return;
    shell.dataset.sideCollapsed = String(nav.classList.contains("is-collapsed"));
    refreshNavigationShellComponents(shell);
  }

  function compare(labelA, bodyA, labelB, bodyB, className) {
    return '<div class="layout-v4-device-compare ' + (className || "") + '"><article><small>' + labelA + '</small><div class="layout-v4-device-stage">' + bodyA + '</div></article><b aria-hidden="true">→</b><article><small>' + labelB + '</small><div class="layout-v4-device-stage">' + bodyB + "</div></article></div>";
  }

  function renderComponentMapping() {
    var dialog = H.dialogSpec({
      title: "编辑信息",
      description: "内容继续增高时，组件内部垂直滚动。",
      bodyHtml: H.formField("名称", { control: H.inputSpec({ placeholder: "请输入名称" }) }) + H.formField("说明", { control: H.textareaSpec({ value: "", counter: true }) }),
      size: "small"
    });
    var drawer = H.drawerSpec({ title: "编辑信息", description: "移动端全屏任务层", body: "任务能力和操作顺序保持不变，不机械缩小桌面 Dialog。", size: "small", mode: "overlay" });
    var dropdown = H.actionDropdown(H.button("选择操作", "", 'type="button" data-popup-trigger aria-haspopup="menu" aria-expanded="true"', "expand_more"), ["编辑", "复制", "归档"], "", true);
    var sheet = H.drawerSpec({ title: "选择操作", description: "ActionSheet 能力映射", body: "编辑\n复制\n归档", size: "small", mode: "overlay" });
    var table = H.sourceTableSpec({ rows: ["项目 A", "项目 B", "项目 C"], fixedColumns: true, more: true });
    var pagination = H.paginationSpec({ current: 1, totalPages: 12, pages: [1, 2, 3, 4], small: true, endEllipsis: true });
    var mobileTable = H.sourceTableSpec({ rows: ["项目 A", "项目 B"], fixedColumns: true, more: true });
    var mobilePager = H.paginationSpec({ current: 1, totalPages: 12, pages: [], endEllipsis: false, small: true, minimal: true, totalText: "共 128 条" });

    return '<div class="layout-v4-mapping-list">' +
      '<article><header><span>01</span><div><h3>Dialog → 全屏任务层</h3><p>先压缩外围留白，保持至少 32px 安全距离；达到最小宽度后再映射为全屏 Dialog。</p></div></header>' + compare("宽屏 · 居中 Dialog", '<div data-component-source="C-45">' + dialog + '</div>', "XS · 全屏 / Drawer", '<div data-component-source="C-46">' + drawer + '</div>', "is-dialog-map") + '</article>' +
      '<article><header><span>02</span><div><h3>Dropdown → ActionSheet</h3><p>桌面保持锚点关系；移动端转为更易触达的任务层，操作集合不丢失。</p></div></header>' + compare("宽屏 · 锚点浮层", '<div data-component-source="C-08">' + dropdown + '</div>', "XS · 底部任务层", '<div data-component-source="C-46">' + sheet + '</div>', "is-dropdown-map") + '</article>' +
      '<article><header><span>03</span><div><h3>Table + Pagination</h3><p>二维内容在表格内部滚动；移动端保留关键列与行操作，分页简化为上/下一页和总数。</p></div></header>' + compare("宽屏 · 完整列 / 页码", '<div data-component-source="C-40">' + table + '</div><div data-component-source="C-15">' + pagination + '</div>', "XS · 关键列 / 简化分页", '<div class="layout-v4-table-scroll" data-component-source="C-40">' + mobileTable + '</div><div data-component-source="C-15">' + mobilePager + '</div>', "is-table-map") + '</article>' +
    "</div>";
  }

  function renderBoundary(framework) {
    return '<div class="layout-v4-boundary">' + framework.businessScenarios.map(function (scenario) {
      var glyph = { home: "home", form: "description", table: "table_chart", auth: "login" }[scenario.id];
      return '<article><span class="b2b-icon" aria-hidden="true">' + glyph + '</span><div><strong>' + scenario.name + '</strong><small>' + scenario.container + '</small><p>' + scenario.mapping + "</p></div></article>";
    }).join("") + '</div><div class="layout-v4-boundary-note"><div><span class="b2b-icon" aria-hidden="true">move_to_inbox</span><p><strong>这些是页面任务，不是 Layout。</strong>它们的完整桌面、平板和手机还原已放入 Templates；Layout 只提供共同的空间规则。</p></div><a class="b2b-button is-primary" href="./templates.html">查看完整 Templates<span class="b2b-icon" aria-hidden="true">arrow_forward</span></a></div>';
  }

  function render() {
    var framework = D.applicationLayoutFramework;
    var map = {};
    D.layouts.forEach(function (layout) { map[layout.id] = layout; });

    return '<div class="layout-v4">' +
      '<div class="page-header layout-v4-page-head"><div><span class="layout-v4-eyebrow">RESPONSIVE FOUNDATIONS</span><h1>Layouts</h1><p>把原规范中的网格、断点、页面类型、布局拓扑、导航映射和组件适配完整展开；不再把页面案例冒充 Layout。</p></div>' + statusLabel("verified") + '</div>' +
      '<div class="summary-strip">' +
        summaryItem("有效图示", "105", "逐张核对") +
        summaryItem("断点", "5", "XS / S / M / L / XL") +
        summaryItem("网格", "4 / 8 / 12", "gutter 8 / 16") +
        summaryItem("固定宽", "1200px", "内容宽度上限") +
        summaryItem("响应动作", "7", "含能力映射") +
      '</div>' +
      renderSource(framework) +
      '<section class="section layout-v4-section" id="source-coverage">' + sectionHeading("00", "原规范内容归位", "先说明 105 张图分别落在哪里，避免 Layout 与 Template 再次重复。", "图 001–116") + '<div class="section-body">' + renderCoverage() + '</div></section>' +
      '<section class="section layout-v4-section" id="grid-breakpoints">' + sectionHeading("01", "栅格 / Grid system", "按原规范完整还原 Column、Gutter、Margin、设备参数与等分方式。", "用户提供截图 1–3") + '<div class="section-body">' + renderGridSystem(framework) + '</div></section>' +
      '<section class="section layout-v4-section" id="containers">' + sectionHeading("02", "页面类型：全屏与固定宽", "数据密度决定容器策略；超宽屏通过留白控制阅读，而不是无限拉伸。", "图 013–015") + '<div class="section-body">' + renderContainers(framework, map["L-02"]) + '</div></section>' +
      '<section class="section layout-v4-section" id="topologies">' + sectionHeading("03", "通栏、双栏与三栏", "用稳定比例表达主次；断点变化时按业务优先级重排。", "图 016–020") + '<div class="section-body">' + renderTopology([map["L-03"], map["L-04"], map["L-05"]]) + '</div></section>' +
      '<section class="section layout-v4-section" id="responsive-actions">' + sectionHeading("04", "七类响应动作", "每条规则都以足够大的宽屏 / 窄屏对照呈现，不再缩成不可读的小卡片。", "图 021–030") + '<div class="section-body">' + renderModuleBehaviors(framework) + '<div class="layout-v4-full-preview">' + layoutPreview(map["L-07"], false) + '</div></div></section>' +
      '<section class="section layout-v4-section" id="navigation">' + sectionHeading("05", "导航的跨断点映射", "顶部、侧边和组合导航按优先级收起；固定导航不计入内容 Grid。", "图 031–046") + '<div class="section-body">' + renderNavigationLab(framework) + '</div></section>' +
      '<section class="section layout-v4-section" id="component-mapping">' + sectionHeading("06", "组件适配与能力映射", "以下示例全部调用当前 Components 的真实实现和既有交互。", "图 047–052") + '<div class="section-body">' + renderComponentMapping() + '</div></section>' +
      '<section class="section layout-v4-section" id="template-boundary">' + sectionHeading("07", "Layout 与 Template 的边界", "首页、表单、表格和登录注册是完整业务页面，应由 Template 承担。", "图 056–116") + '<div class="section-body">' + renderBoundary(framework) + '</div></section>' +
    "</div>";
  }

  function renderDetail(layout) {
    return '<div class="layout-detail-preview">' + layoutPreview(layout, false) + '</div><section class="section"><div class="section-body"><dl class="contract-list"><dt>目的</dt><dd>' + escapeHtml(layout.purpose) + '</dd><dt>来源</dt><dd>' + escapeHtml(layout.sources.join(" / ")) + '</dd><dt>来源结论</dt><dd>' + escapeHtml(layout.sourceNotes) + '</dd><dt>Anatomy</dt><dd>' + escapeHtml(layout.anatomy.join("；")) + '</dd><dt>区域</dt><dd>' + escapeHtml(layout.regions.join(" → ")) + '</dd><dt>状态</dt><dd>' + escapeHtml(layout.states.join(" / ")) + '</dd><dt>交互</dt><dd>' + escapeHtml(layout.behavior.join("；")) + '</dd><dt>响应式</dt><dd>' + escapeHtml(layout.responsive) + '</dd></dl><h3 style="margin-top:16px">规则</h3><ol>' + layout.rules.map(function (rule) { return '<li>' + escapeHtml(rule) + "</li>"; }).join("") + "</ol></div></section>";
  }

  D.registerPage("layouts", {
    render: render,
    mount: function mount(root) {
      if (root.dataset.gridModeMounted === "true") return;
      root.dataset.gridModeMounted = "true";
      var syncRealViewport = function syncRealViewport() {
        window.requestAnimationFrame(function () {
          syncContainerDemos(root);
        });
      };
      syncRealViewport();
      window.addEventListener("resize", syncRealViewport, { passive: true });
      root.querySelectorAll(".navigation-lab-product-shell [data-side-web-nav]").forEach(syncNavigationShellSideState);
      root.addEventListener("b2b:side-nav-resize", function (event) {
        syncNavigationShellSideState(event.target.closest("[data-side-web-nav]"));
      });
      root.querySelectorAll(".navigation-lab-product-shell").forEach(function (shell) {
        shell.addEventListener("transitionend", function (event) {
          if (event.propertyName === "grid-template-columns") refreshNavigationShellComponents(shell);
        });
      });
      root.addEventListener("click", function onGridModeClick(event) {
        var button = event.target.closest("[data-grid-edge-mode]");
        if (button) {
          var panel = button.closest(".grid-restore-division-panel");
          if (!panel) return;
          var isEdge = button.getAttribute("data-grid-edge-mode") === "edge";
          panel.classList.toggle("is-edge", isEdge);
          panel.querySelectorAll("[data-grid-edge-mode]").forEach(function (item) {
            item.setAttribute("aria-pressed", String(item === button));
          });
          return;
        }

        var lab = event.target.closest("[data-nav-lab]");
        if (!lab) return;
        var kindButton = event.target.closest("button[data-nav-kind]");
        var bandButton = event.target.closest("button[data-nav-band]");
        var gridToggle = event.target.closest("[data-nav-grid-toggle]");
        var anchorToggle = event.target.closest("[data-nav-anchor-toggle]");
        var drawerTrigger = event.target.closest("[data-nav-drawer-trigger]");
        var drawerClose = event.target.closest("[data-nav-drawer-close]");
        var activeShell = lab.querySelector("[data-nav-shell]:not([hidden])");
        var feedback = activeShell && activeShell.querySelector("[data-navigation-feedback]");
        var filterChoice = event.target.closest("[data-navigation-filter]");
        var cardView = event.target.closest("[data-navigation-card-view]");
        var cardAction = event.target.closest("[data-navigation-card-action]");
        var contextAction = event.target.closest("[data-navigation-context-action]");
        var shellAction = event.target.closest("[data-navigation-shell-action]");
        var mobileNavGroup = event.target.closest("[data-mobile-nav-group]");
        var mobileNavItem = event.target.closest("[data-mobile-nav-item]");
        var topPrimaryAction = event.target.closest(".navigation-lab-top .top-navigation-actions > .b2b-button.is-primary");
        var topIconAction = event.target.closest(".navigation-lab-top .top-navigation-actions button[aria-label]");

        if (filterChoice && activeShell) {
          var filterValue = filterChoice.dataset.navigationFilter;
          var filterLabel = filterChoice.textContent.trim();
          var summary = activeShell.querySelector(".navigation-lab-summary");
          var filterButtonLabel = activeShell.querySelector("[data-navigation-filter-label]");
          summary.classList.toggle("is-filtered", filterValue !== "all");
          summary.dataset.activeFilter = filterValue;
          summary.querySelectorAll("[data-navigation-summary-card]").forEach(function (card) {
            card.hidden = card.dataset.archived === "true" || (filterValue !== "all" && card.dataset.navigationStatus !== filterValue);
          });
          if (filterButtonLabel) filterButtonLabel.textContent = filterValue === "all" ? "筛选" : filterLabel;
          if (feedback) feedback.textContent = "筛选：" + filterLabel;
        }

        if ((cardView || cardAction) && activeShell) {
          var source = cardView || cardAction;
          var cardKey = source.dataset.navigationCardKey;
          var card = activeShell.querySelector('[data-navigation-summary-card][data-navigation-card-key="' + cardKey + '"]');
          activeShell.querySelectorAll("[data-navigation-summary-card]").forEach(function (item) {
            item.classList.toggle("is-selected", item === card);
          });
          if (cardAction && cardAction.dataset.navigationCardAction === "标记完成" && card) {
            card.dataset.navigationStatus = "done";
            var statusTag = card.querySelector(".source-tag");
            var statusLabel = statusTag && statusTag.querySelector(".source-tag-label");
            if (statusTag) {
              statusTag.classList.remove("is-blue", "is-orange", "is-red", "is-purple", "is-cyan", "is-yellow");
              statusTag.classList.add("is-green");
            }
            if (statusLabel) statusLabel.textContent = "已完成";
            var activeFilter = card.closest(".navigation-lab-summary").dataset.activeFilter || "all";
            if (activeFilter !== "all" && activeFilter !== "done") card.hidden = true;
          }
          if (cardAction && cardAction.dataset.navigationCardAction === "归档" && card) {
            card.dataset.archived = "true";
            card.hidden = true;
            card.closest(".navigation-lab-summary").classList.add("is-filtered");
          }
          if (feedback) feedback.textContent = (cardAction ? cardAction.dataset.navigationCardAction : "查看详情") + "：" + (card && card.querySelector("header strong") ? card.querySelector("header strong").textContent : "任务");
        }

        if (contextAction && feedback) feedback.textContent = "已执行：" + contextAction.dataset.navigationContextAction;
        if (shellAction && feedback) feedback.textContent = "已打开：" + shellAction.dataset.navigationShellAction;
        if (topPrimaryAction && feedback) feedback.textContent = "已创建一项新任务";
        if (topIconAction && feedback) feedback.textContent = "已执行：" + topIconAction.getAttribute("aria-label");
        if (mobileNavGroup) {
          var expanded = mobileNavGroup.getAttribute("aria-expanded") === "true";
          var submenu = mobileNavGroup.nextElementSibling;
          mobileNavGroup.setAttribute("aria-expanded", String(!expanded));
          mobileNavGroup.querySelector(".b2b-icon").textContent = expanded ? "expand_more" : "expand_less";
          if (submenu && submenu.matches("[data-mobile-nav-submenu]")) submenu.hidden = expanded;
        }
        if (mobileNavItem) {
          var drawer = mobileNavItem.closest(".navigation-lab-drawer");
          drawer.querySelectorAll("[data-mobile-nav-item]").forEach(function (item) {
            item.classList.toggle("is-active", item === mobileNavItem);
          });
          if (feedback) feedback.textContent = "已切换导航：" + mobileNavItem.textContent.trim();
          lab.classList.remove("is-drawer-open");
        }

        if (kindButton) lab.dataset.navKind = kindButton.dataset.navKind;
        if (bandButton) lab.dataset.navBreakpoint = bandButton.dataset.navBand;
        if (gridToggle) lab.dataset.navGrid = String(lab.dataset.navGrid !== "true");
        if (anchorToggle) lab.dataset.navAnchor = String(lab.dataset.navAnchor !== "true");
        if (kindButton || bandButton) lab.classList.remove("is-drawer-open");
        if (drawerTrigger) lab.classList.add("is-drawer-open");
        if (drawerClose) lab.classList.remove("is-drawer-open");

        if (kindButton || bandButton || gridToggle || anchorToggle || drawerTrigger || drawerClose || mobileNavItem) {
          var activeKind = lab.dataset.navKind;
          var activeBand = lab.dataset.navBreakpoint;
          lab.querySelectorAll("[data-nav-shell]").forEach(function (shell) {
            shell.hidden = shell.dataset.kind !== activeKind || shell.dataset.band !== activeBand;
          });
          lab.querySelectorAll("button[data-nav-kind]").forEach(function (item) {
            item.setAttribute("aria-pressed", String(item.dataset.navKind === activeKind));
          });
          lab.querySelectorAll("button[data-nav-band]").forEach(function (item) {
            item.setAttribute("aria-pressed", String(item.dataset.navBand === activeBand));
          });
          if (gridToggle) gridToggle.setAttribute("aria-pressed", lab.dataset.navGrid);
          if (anchorToggle) anchorToggle.setAttribute("aria-pressed", lab.dataset.navAnchor);
          lab.querySelectorAll("[data-nav-rule]").forEach(function (rule) {
            var active = rule.dataset.navRule === activeBand;
            rule.classList.toggle("is-active", active);
            var activeCopy = rule.querySelector('[data-nav-rule-copy="' + activeKind + '"]');
            rule.querySelectorAll("[data-nav-rule-copy]").forEach(function (copy) {
              copy.hidden = copy !== activeCopy;
            });
            rule.querySelector("[data-nav-rule-status]").textContent = activeCopy.dataset.ruleStatus;
          });
          lab.querySelectorAll("[data-nav-drawer-trigger]").forEach(function (item) {
            item.setAttribute("aria-expanded", String(lab.classList.contains("is-drawer-open")));
          });
          lab.querySelectorAll(".navigation-lab-drawer").forEach(function (drawer) {
            drawer.setAttribute("aria-hidden", String(!lab.classList.contains("is-drawer-open")));
          });
        }
      });

      root.querySelectorAll("[data-nav-lab]").forEach(function (lab) {
        var activeKind = lab.dataset.navKind;
        var activeBand = lab.dataset.navBreakpoint;
        lab.querySelectorAll("[data-nav-rule]").forEach(function (rule) {
          var activeCopy = rule.querySelector('[data-nav-rule-copy="' + activeKind + '"]');
          rule.classList.toggle("is-active", rule.dataset.navRule === activeBand);
          rule.querySelectorAll("[data-nav-rule-copy]").forEach(function (copy) { copy.hidden = copy !== activeCopy; });
          rule.querySelector("[data-nav-rule-status]").textContent = activeCopy.dataset.ruleStatus;
        });
      });
    },
    renderDetail: renderDetail
  });
})();
