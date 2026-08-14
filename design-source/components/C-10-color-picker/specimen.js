(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var source = H.sourceColorPicker;
    var colorSwatch = H.colorSwatch;
    var cell = H.cell;
    var row = H.row;
    return row("组成要素", [
      cell("预设色块 / More color / 选中色", source({ variant: "full", state: "selected" })),
      cell("色彩区 / 色相 / HEX / RGB / 透明度", source({ variant: "custom", state: "selected" }))
    ], "红色标注只用于源图说明，实际组件不包含标注线和序号") + row("控件类型", [
      cell("全量颜色选择器", '<div class="color-type-pair">' + source({ variant: "full" }) + source({ variant: "custom" }) + "</div>"),
      cell("简易颜色选择器", source({ variant: "simple", state: "selected" }))
    ], "全量型用于精确配色；简易型用于日历、标签等高频快速设置") + row("状态说明 · 全量预设色", [
      cell("Default", source({ variant: "full" })),
      cell("Hover & Pressed", source({ variant: "full", state: "hover" })),
      cell("Selected", source({ variant: "full", state: "selected" }))
    ], "默认、悬停/按下、选中三态保持相同容器尺寸") + row("状态说明 · 自定义色", [
      cell("Default", source({ variant: "custom" })),
      cell("Hover & Pressed", source({ variant: "custom", state: "hover" })),
      cell("Selected", source({ variant: "custom", state: "selected" }))
    ], "定位点和字段焦点均使用蓝色焦点语义，不改变面板几何尺寸") + row("状态说明 · 简易色板", [
      cell("Default", source({ variant: "simple" })),
      cell("Hover & Pressed", source({ variant: "simple", state: "hover" })),
      cell("Selected", source({ variant: "simple", state: "selected" }))
    ], "选中色块同时显示描边和勾选图标，不只依赖颜色区分") + row("组件交互 · 全量颜色选择器", [
      cell("点击预设色同步色值", '<div class="color-interaction-demo"><div class="color-palette" data-color-picker><div class="color-grid is-simple-grid">' + ["blue", "cyan", "green", "yellow", "orange", "red", "purple", "neutral"].map(function (hue, index) { return colorSwatch(hue, 100, index === 0); }).join("") + '</div><div class="color-value"><span class="swatch is-blue" data-color-preview></span><code data-color-output>#1456F0</code></div></div></div>'),
      cell("More color 展开自定义面板", source({ variant: "full" }))
    ], "预设色、色相和 HEX 输入保持同步；无效色值不提交") + row("组件交互 · 简易颜色选择器", [
      cell("快速单选", source({ variant: "simple", dropdown: true })),
      cell("已选态", source({ variant: "simple", dropdown: true, open: true, state: "selected" }))
    ], "使用少量、可预期的高频色；需要任意色时使用全量选择器") + row("设计建议", [
      cell("正确", '<div class="color-guidance is-correct"><ul><li>预设色数量可扫描，分组顺序稳定</li><li>选中态有勾选和焦点反馈</li><li>HEX 字段可键盘精确输入</li></ul><span class="practice-line"></span></div>'),
      cell("避免", '<div class="color-guidance is-avoid"><ul><li>在一个简易色板中堆叠过多色阶</li><li>只用颜色表达选中而没有图形反馈</li><li>未说明不透明度的影响范围</li></ul><span class="practice-line"></span></div>')
    ], "根据任务选择全量或简易型，不把两套面板同时塞进一个弹层") + row("使用场景", [
      cell("Bitable · 字段与条件格式", '<div class="color-use-case"><strong>Bitable</strong><div class="use-case-toolbar"><span>字段颜色</span>' + source({ variant: "simple", state: "selected" }) + "</div></div>"),
      cell("Sheets · 文本/单元格颜色", '<div class="color-use-case"><strong>Sheets</strong><div class="use-case-toolbar"><span>填充色</span>' + source({ variant: "full" }) + "</div></div>"),
      cell("Calendar · 日历颜色", '<div class="color-use-case"><strong>Calendar Settings</strong><div class="calendar-color-row"><span>Calendar Color</span>' + source({ variant: "simple", state: "selected" }) + "</div></div>")
    ], "组件样式保持一致，色板类型随业务任务精度选择");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var parameterKeys = ["variant", "dropdown", "open"];

  function invalidSelectionReason(selection) {
    if (selection.variant === "full" && selection.presentation === "dropdown") return "Full 使用内置 More 打开 Custom，不使用 dropdown";
    if (selection.variant === "simple" && selection.presentation === "inline" && selection.panel === "open") return "Simple inline 没有可展开面板";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var full = selection.variant === "full";
    var dropdown = !full && selection.presentation === "dropdown";
    var open = selection.panel === "open";
    var label = full
      ? "Full · " + (open ? "Custom open" : "Preset closed")
      : (dropdown ? "Simple dropdown · " + (open ? "Open" : "Closed") : "Simple inline");
    var description = full
      ? "Full 同时拥有完整预设色与内置 Custom 面板；More 只改变展开状态，不创建第二套色板。"
      : (dropdown
        ? "Simple dropdown 由触发器控制紧凑色板，提交颜色后关闭并恢复触发器焦点。"
        : "Simple inline 直接展示 12 个高频颜色，不包含触发器或弹层状态。");
    var interaction = full
      ? "点击预设色提交；More 或 Enter/Space 打开 Custom；HEX/RGB、色相、透明度与二维色彩区实时同步；无效 HEX 进入 Error；Escape 关闭并恢复焦点。"
      : (dropdown
        ? "点击或 Enter/Space 打开；Tab 到色块后 Enter/Space 选择；Escape 或外部点击关闭，并同步 expanded / hidden 与 b2b:* 事件次数。"
        : "点击色块或聚焦后按 Enter/Space 选择；Hover、Pressed、Focus 与 Selected 均由真实交互产生。");
    return {
      category: full ? "精确配色" : "快速配色",
      label: label,
      description: description,
      interaction: interaction,
      props: { variant: selection.variant, dropdown: dropdown, open: open },
      parameterKeys: parameterKeys.slice()
    };
  }

  var docsConfig = {
    id: "C-10",
    title: "Color Picker 颜色选择器",
    introduction: "用于从完整或紧凑色板中选择颜色。Renderer 负责源码 anatomy、Custom 面板、颜色同步、键鼠、焦点、ARIA 与 b2b:* 事件；调用方只选择公开形态并监听结果。Hover、Pressed、Focus、Selected 与 Error 必须通过下方真实组件操作产生，不是额外 props。",
    categories: [
      { name: "精确配色", description: "Full 提供 36 个预设色与 More / Custom，适合 HEX、RGB、色相和透明度精确调整。" },
      { name: "快速配色", description: "Simple 提供 12 个高频色；可 inline 直接展示，也可由 dropdown 触发器打开。" }
    ],
    variants: [
      { key: "full", label: "Full", category: "精确配色" },
      { key: "simple", label: "Simple", category: "快速配色" }
    ],
    controlsEyebrow: "全部源码形态与真实交互",
    controlsHeading: "选择合法组合，操作真实 Color Picker",
    controlGroups: [
      { key: "variant", label: "类型", options: [{ value: "full", label: "Full" }, { value: "simple", label: "Simple" }] },
      { key: "presentation", label: "展示", options: [{ value: "inline", label: "Inline / Full" }, { value: "dropdown", label: "Dropdown" }] },
      { key: "panel", label: "面板", note: "非法组合会禁用；Hover / Pressed / Focus / Selected / Error 请操作组件", options: [{ value: "closed", label: "Closed" }, { value: "open", label: "Open" }] }
    ],
    initialSelection: { variant: "full", presentation: "inline", panel: "closed" },
    variantCoverage: ["full", "simple"],
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function syncSelectionFromEvent(name, event, selection, context) {
      if (name === "b2b:color-picker-open") selection.panel = "open";
      if (name === "b2b:color-picker-close" && !context.preserveControlledOpen) selection.panel = "closed";
      return selection;
    },
    events: ["b2b:color-change", "b2b:color-picker-open", "b2b:color-picker-close"],
    slotSelector: "#color-picker-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-10"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-10"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-10"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-10"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) {
      return current === docsRevision ? result : [];
    });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-10", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
