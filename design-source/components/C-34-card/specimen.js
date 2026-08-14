(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var avatarSpec = H.avatarSpec;
    var cardSpec = H.cardSpec;
    var sourceCard = H.sourceCard;
        return row("使用规则", [cell("聚合同维度信息", cardSpec({ title: "对象信息", body: "将同维度信息组织为可扫描模块。" }))], "卡片用于组织信息及操作，也可作为详细信息入口；盲目使用会降低阅读效率并浪费空间") + row("组成要素", [
          cell("卡片容器 / 样式 / 内容", '<div class="card-anatomy">' + cardSpec({}) + '<ol><li>卡片容器（必选）</li><li>背景、圆角、描边、投影（可选）</li><li>文本、图片、按钮和组件（可选）</li></ol></div>')
        ]) + row("通用样式说明 · 背景", [
          cell("正确 · 页面 N100 / 卡片 N00", '<div class="card-background-demo is-correct">' + cardSpec({}) + "</div>"),
          cell("避免 · 卡片与背景过近", '<div class="card-background-demo is-avoid">' + cardSpec({ style: "flat" }) + "</div>")
        ], "背景必须具有足够对比；可用投影或描边强化层级") + row("通用样式说明 · 圆角", [
          cell("小卡片 · Radius-S", cardSpec({ style: "radius-small" })), cell("大卡片 · Radius-M", '<div class="card-large">' + cardSpec({ style: "radius-medium" }) + "</div>")
        ], "卡片面积越大可使用更大圆角；同一界面不超过两种圆角") + row("通用样式说明 · 投影", [
          cell("无投影 · 描边/背景分层", cardSpec({ style: "bordered" })),
          cell("Shadow-S-down · 应用入口", cardSpec({ style: "shadow-small" })),
          cell("Shadow-M-down · 功能卡片", cardSpec({ style: "shadow-medium" })),
          cell("Shadow-L-down · Banner / 邀请", cardSpec({ style: "shadow-large" }))
        ]) + row("通用样式说明 · 描边", [
          cell("N300 / 1px 内描边", cardSpec({ style: "bordered" })), cell("描边＋投影", cardSpec({ style: "border-shadow" }))
        ], "描边用于协调同高程模块，亦可辅助投影") + row("使用示例 · 页面背景组合", [
          cell("N100 + N00 卡片", '<div class="card-background-demo">' + cardSpec({ style: "bordered" }) + "</div>"),
          cell("N00 + N100 卡片", '<div class="card-background-demo is-white">' + cardSpec({ style: "muted" }) + "</div>"),
          cell("N00 + 描边", '<div class="card-background-demo is-white">' + cardSpec({ style: "bordered" }) + "</div>"),
          cell("N00 + Shadow-L", '<div class="card-background-demo is-white">' + cardSpec({ style: "shadow-large" }) + "</div>")
        ]) + row("内容说明 · 信息可配置", [
          cell("标题 / 正文 / 辅助信息", cardSpec({ title: "The title of the card", body: "This is the content of the card.", meta: "Auxiliary text" })),
          cell("图片 / Icon / 头像＋文字", cardSpec({ icon: "description", title: "Product review meeting", body: '<div class="card-avatar-copy">' + avatarSpec({ text: "LX", size: 32 }) + "<span>Liu Xiaoxue · Organizer</span></div>" }))
        ], "标题 16/14px Medium；正文 14px；辅助文字 12/14px，标题优先完整单行") + row("内容说明 · 操作可配置", [
          cell("整体可点击", sourceCard({ variant: "interactive", icon: "description", title: "内容模板", body: "进入模板配置" })),
          cell("底部 / 右侧操作", cardSpec({ title: "Product review meeting" }))
        ], "卡片是大型触控区；文字、图标和主次按钮通常位于底部或右侧") + row("内容说明 · 其它组件", [
          cell("列表 / 标签 / 头像", cardSpec({ title: "Customer success", body: '<div class="card-component-stack"><span class="b2b-tag is-success">Status</span>' + avatarSpec({ text: "TL", size: 32 }) + '<ul><li>Department</li><li>Manager</li><li>View full information</li></ul></div>' })),
          cell("内容超高 · 卡片内滚动", '<div class="card-scroll-demo">' + cardSpec({ title: "Activity", body: "Item 1<br>Item 2<br>Item 3<br>Item 4<br>Item 5<br>Item 6<br>Item 7" }) + "</div>")
        ]) + row("间距说明", [
          cell("内容内边距 12px", '<div class="card-measure">' + cardSpec({}) + '<span>12px</span></div>'),
          cell("标题-内容 12px / 元素组 8–16px", cardSpec({ title: "The title of the card", body: '<div class="card-component-stack"><span>First group</span><span>Second group</span></div>' })),
          cell("卡片间距 · 投影 16 / 无投影 12", '<div class="card-grid-gap">' + cardSpec({ style: "shadow-small" }) + cardSpec({ style: "bordered" }) + "</div>")
        ], "元素关系越亲密间距越小；文本左对齐，图片与操作右对齐") + row("交互说明 · 拖拽", [
          cell("Normal", cardSpec({ title: "应用 08", draggable: true })),
          cell("Hover & Pressed", cardSpec({ title: "应用 09", state: "hover", draggable: true })),
          cell("拖拽态 · 95% / Shadow-L", cardSpec({ title: "应用 10", state: "dragging", draggable: true }))
        ], "拖起时提升卡片高度和阴影，不碰撞或移动其它卡片") + row("交互说明 · 状态", [
          cell("Normal · 描边", cardSpec({ style: "bordered", icon: "description" })),
          cell("Hover / Pressed · Shadow-M", cardSpec({ style: "bordered", state: "hover", icon: "description" })),
          cell("Selected · 蓝色外框", cardSpec({ style: "bordered", state: "selected", icon: "description" })),
          cell("有投影 · Hover Shadow-L", cardSpec({ style: "shadow-small", state: "hover", icon: "description" }))
        ], "无投影的并排卡片可用蓝色外框表达选择，不依赖装饰性标签");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var cardVariants = ["basic", "interactive", "selected", "with-cover"];
  var cardLabels = { basic: "基础卡片", interactive: "整体可点击", selected: "已选择", "with-cover": "带封面" };
  var cardStyles = ["bordered", "flat", "muted", "radius-small", "radius-medium", "shadow-small", "shadow-medium", "shadow-large", "border-shadow"];

  function normalizeSelection(selection, changedKey) {
    if (changedKey === "variant" && (selection.variant === "interactive" || selection.variant === "with-cover")) {
      selection.style = "bordered"; selection.draggable = "false";
      if (selection.variant === "interactive") { selection.headerAction = "false"; selection.footerAction = "false"; }
    }
    return selection;
  }
  function isSelectionAllowed(selection) {
    if (selection.variant === "interactive") return selection.style === "bordered" && selection.draggable === "false" && selection.headerAction === "false" && selection.footerAction === "false";
    if (selection.variant === "with-cover") return selection.style === "bordered" && selection.draggable === "false";
    return true;
  }
  function resolveSelection(selection) {
    var interactive = selection.variant === "interactive";
    return {
      category: interactive ? "入口卡片" : selection.variant === "with-cover" ? "媒体卡片" : "信息卡片",
      label: cardLabels[selection.variant] + " · " + selection.style,
      description: "使用 canonical H.sourceCard() 组合标题、正文、辅助信息、封面与可选操作区。",
      interaction: interactive ? "点击或聚焦后按 Enter/Space 切换选择，并各触发一次 activate 与 selection-change。" : "操作按钮与拖拽只在公开组合中出现，并分别触发一次公开事件。",
      props: { variant: selection.variant, style: selection.style, title: "Universe Design System", body: "Enterprise design language and component library.", meta: "Design system", icon: "description", draggable: selection.draggable === "true", headerAction: selection.headerAction === "true", footerAction: selection.footerAction === "true" },
      parameterKeys: ["variant", "style", "title", "body", "meta", "icon", "draggable", "headerAction", "footerAction"]
    };
  }
  var docsConfig = {
    id: "C-34", title: "Card 卡片",
    introduction: "承载自包含对象、摘要或入口。生产 Renderer 复用 H.sourceCard() 与共享交互，不创建第二套卡片 anatomy。",
    categories: [
      { name: "信息卡片", description: "基础与选中形态组织同维度信息和操作。" },
      { name: "入口卡片", description: "整卡点击形态形成单一大型触控区。" },
      { name: "媒体卡片", description: "带封面形态用于图文对象，不与拖拽组合。" }
    ],
    variants: cardVariants.map(function (variant) { return { key: variant, label: cardLabels[variant], category: variant === "interactive" ? "入口卡片" : variant === "with-cover" ? "媒体卡片" : "信息卡片" }; }),
    controlsEyebrow: "全部合法变体与交互", controlsHeading: "组合类型、视觉样式、操作区与拖拽",
    controlGroups: [
      { key: "variant", label: "类型", options: cardVariants.map(function (value) { return { value: value, label: cardLabels[value] }; }) },
      { key: "style", label: "样式", options: cardStyles.map(function (value) { return { value: value, label: value }; }) },
      { key: "draggable", label: "拖拽", options: [{ value: "false", label: "Off" }, { value: "true", label: "On" }] },
      { key: "headerAction", label: "顶部操作", options: [{ value: "false", label: "Off" }, { value: "true", label: "On" }] },
      { key: "footerAction", label: "底部操作", options: [{ value: "false", label: "Off" }, { value: "true", label: "On" }] }
    ],
    initialSelection: { variant: "interactive", style: "bordered", draggable: "false", headerAction: "false", footerAction: "false" },
    variantCoverage: cardVariants.slice(), normalizeSelection: normalizeSelection, isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: function () { return "整体可点击卡片不接受嵌套操作或拖拽；带封面卡片固定为 bordered 且不可拖拽"; },
    resolveSelection: resolveSelection,
    events: ["b2b:card-activate", "b2b:card-selection-change", "b2b:card-action", "b2b:card-drag-start", "b2b:card-drag-end"], slotSelector: "#card-slot"
  };
  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]); var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-34"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-34"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-34"]');
    if (!card) return Promise.resolve([]); var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision; var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-34"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig)); var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-34", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
