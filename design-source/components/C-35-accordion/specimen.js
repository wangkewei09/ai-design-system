(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var accordionSpec = H.accordionSpec;
    var sourceAccordion = H.sourceAccordion;
        return row("使用规则", [cell("空间有限且部分内容可隐藏", accordionSpec({ title: "关键信息", expanded: true }))], "渐进展开可节省页面面积，但会增加交互成本并可能使隐藏内容被忽略") + row("组成要素", [
          cell("标题 / 折叠状态 / 展开面板 / 分割线 / 背景", '<div class="accordion-anatomy">' + accordionSpec({}) + '<ol><li>标题信息</li><li>箭头状态</li><li>展开面板</li><li>分割线（可选）</li><li>背景（可选）</li></ol></div>')
        ]) + row("控件类型 · 类型总览", [
          cell("箭头触发 · 通用组件", accordionSpec({ arrow: "linear" })),
          cell("热区触发", accordionSpec({ style: "hot-zone" })),
          cell("文字触发", '<div class="text-collapse" data-text-collapse><p>这里是需要折叠的大段文字内容，这里是需要折叠的大段文字内容，这里是需要折叠的大段文字内容，这里是需要折叠的大段文字内容。</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>"),
          cell("图标触发", '<div class="icon-collapse-demo"><span>Sound card</span><button type="button">' + icon("expand_more") + "</button></div>")
        ]) + row("折叠面板（组件）· 线性箭头折叠", [
          cell("Expanded · 右侧 16×16", accordionSpec({ arrow: "linear", expanded: true })),
          cell("Collapsed", accordionSpec({ arrow: "linear", expanded: false })),
          cell("Loading", accordionSpec({ arrow: "linear", loading: true })),
          cell("Disabled", accordionSpec({ arrow: "linear", disabled: true }))
        ], "向上表示展开，向下表示折叠；通常位于容器右侧，颜色 N600") + row("折叠面板（组件）· 面性箭头折叠", [
          cell("Expanded · 左侧 10×10", accordionSpec({ arrow: "filled", expanded: true })),
          cell("Collapsed", accordionSpec({ arrow: "filled", expanded: false })),
          cell("Loading", accordionSpec({ arrow: "filled", loading: true })),
          cell("Disabled", accordionSpec({ arrow: "filled", disabled: true }))
        ], "向下表示展开，向右表示折叠；箭头与标题默认间距 8px") + row("使用示例 · 箭头选择", [
          cell("复杂表格 / 表单 / 列表 · 面性箭头", accordionSpec({ arrow: "filled", title: "Mail Details", body: "From / Recipient / Date / Status" })),
          cell("标题旁有其它元素 · 线性箭头", accordionSpec({ arrow: "linear", title: "Scope of authority", body: "Text can view / Text can edit" }))
        ]) + row("通用样式规则 · 样式说明", [
          cell("Basic", sourceAccordion({ variant: "multiple", items: [{ expanded: true }, { expanded: false }] })),
          cell("Border line", sourceAccordion({ variant: "bordered", items: [{ expanded: true }, { expanded: false }] })),
          cell("Border line + N100 背景", '<div class="accordion-stack is-divider is-muted">' + accordionSpec({}) + accordionSpec({ expanded: false }) + "</div>")
        ]) + row("通用样式规则 · 内容说明", [
          cell("文本 / 表格 / 图片", accordionSpec({ title: "Important information", body: '<div class="accordion-content-grid"><span>Project name</span><b>Online Education Platform</b><span>Amount</span><b>CNY 10,000,000.00</b></div>' })),
          cell("复杂内容使用 N50 灰底", accordionSpec({ style: "content-muted", title: "Waiting (2)", body: "Theresa Webb · Waiting 1 day" }))
        ], "展开内容与标题或箭头左对齐") + row("交互说明 · 热区", [
          cell("图标热区 · Hover / Pressed", accordionSpec({ state: "icon-hover", expanded: false })),
          cell("整行热区 · Hover", accordionSpec({ style: "hot-zone", state: "hover", expanded: false })),
          cell("整行热区 · Selected", accordionSpec({ style: "hot-zone", state: "selected", expanded: true })),
          cell("区域热区", accordionSpec({ style: "region-zone", expanded: false }))
        ], "表格和列表通常使用整行热区；无背景时 Hover 仅改变鼠标指针") + row("嵌套说明", [
          cell("最多两层 · 面性箭头", '<div class="accordion-nested">' + accordionSpec({ title: "Level 1", body: accordionSpec({ title: "Level 2", expanded: true }) }) + "</div>")
        ], "子级图标与父级文本对齐；不建议多级嵌套") + row("特殊规则说明 · 基础与手风琴", [
          cell("基础 · 可同时展开", sourceAccordion({ variant: "multiple", items: [{ title: "Title 1", expanded: true }, { title: "Title 2", expanded: true }] })),
          cell("Accordion · 只展开当前项", sourceAccordion({ variant: "single", items: [{ title: "Title 1", expanded: true }, { title: "Title 2", expanded: false }, { title: "Title 3", expanded: false }] }))
        ]) + row("折叠 · 大段文字", [
          cell("触发项右下", '<div class="text-collapse is-right" data-text-collapse><p>ByteDance was founded in March 2012. It has a variety of client products and corresponding websites. The long paragraph continues with company vision and management principles.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>"),
          cell("触发项左下", '<div class="text-collapse" data-text-collapse><p>ByteDance was founded in March 2012. It has a variety of client products and corresponding websites. The long paragraph continues with company vision and management principles.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>")
        ], "建议折叠为 3 或 5 行；展开后收起按钮独占一行，与正文间距 4px") + row("折叠 · 样式与状态", [
          cell("正文 14px", '<div class="text-collapse" data-text-collapse><p>Body size, 14px is used by default. Long text continues here.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>"),
          cell("辅助文字 12px", '<div class="text-collapse is-small" data-text-collapse><p>Text auxiliary size, use 12px. Long text continues here.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>"),
          cell("Default", '<div class="text-collapse" data-text-collapse><p>Default state long content.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>"),
          cell("Hover / Pressed / Focus", '<div class="text-collapse is-focus" data-text-collapse><p>Interactive state long content.</p><button type="button" data-text-collapse-trigger>展开 ' + icon("expand_more") + "</button></div>")
        ], "默认文案使用展开/收起；是否提供收起能力可按场景配置");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var accordionVariants = ["single", "multiple", "bordered", "ghost"];
  var accordionLabels = { single: "单开手风琴", multiple: "多开基础型", bordered: "分隔线型", ghost: "无背景型" };
  function isSelectionAllowed(selection) { return selection.variant !== "single" || selection.first !== "expanded" || selection.second !== "expanded"; }
  function resolveSelection(selection) {
    return {
      category: selection.variant === "single" ? "互斥展开" : "独立展开",
      label: accordionLabels[selection.variant] + " · " + selection.arrow + " · " + selection.style,
      description: "每个项目由 H.sourceAccordion() 输出，并保留唯一 trigger/panel ID、region 与 labelledby 关系。",
      interaction: "点击标题行或聚焦后按 Enter/Space；状态变化后参数与代码同步，事件每次提交一次。",
      props: { variant: selection.variant, arrow: selection.arrow, style: selection.style, items: [
        { title: "Design specification", body: "Component anatomy, tokens and legal variants.", expanded: selection.first === "expanded", disabled: false, loading: false },
        { title: "API parameters", body: "Renderer props, events and keyboard behavior.", expanded: selection.second === "expanded", disabled: selection.secondState === "disabled", loading: selection.secondState === "loading" }
      ] },
      parameterKeys: ["variant", "arrow", "style", "items"]
    };
  }
  var docsConfig = {
    id: "C-35", title: "Accordion 折叠面板",
    introduction: "折叠低频信息并保持标题可扫描。生产 Renderer 复用 H.sourceAccordion() 与共享交互，标题整行可操作并维护完整 ARIA。",
    categories: [{ name: "互斥展开", description: "single 同时最多展开一项。" }, { name: "独立展开", description: "multiple、bordered 与 ghost 可独立展开多个项目。" }],
    variants: accordionVariants.map(function (variant) { return { key: variant, label: accordionLabels[variant], category: variant === "single" ? "互斥展开" : "独立展开" }; }),
    controlsEyebrow: "全部合法变体与交互", controlsHeading: "组合展开策略、箭头、热区与项目状态",
    controlGroups: [
      { key: "variant", label: "类型", options: accordionVariants.map(function (value) { return { value: value, label: accordionLabels[value] }; }) },
      { key: "arrow", label: "箭头", options: [{ value: "filled", label: "Filled" }, { value: "linear", label: "Linear" }] },
      { key: "style", label: "样式", options: ["basic", "hot-zone", "region-zone", "content-muted"].map(function (value) { return { value: value, label: value }; }) },
      { key: "first", label: "第一项", options: [{ value: "collapsed", label: "Collapsed" }, { value: "expanded", label: "Expanded" }] },
      { key: "second", label: "第二项", options: [{ value: "collapsed", label: "Collapsed" }, { value: "expanded", label: "Expanded" }] },
      { key: "secondState", label: "第二项状态", note: "Hover / Focus 由真实操作到达", options: [{ value: "normal", label: "Normal" }, { value: "disabled", label: "Disabled" }, { value: "loading", label: "Loading" }] }
    ],
    initialSelection: { variant: "single", arrow: "filled", style: "basic", first: "expanded", second: "collapsed", secondState: "normal" },
    variantCoverage: accordionVariants.slice(), isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: function () { return "single 变体同时最多展开一项"; }, resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection) {
      if (name !== "b2b:accordion-change") return selection; var detail = event.detail || {};
      if (detail.index === 0) selection.first = detail.expanded ? "expanded" : "collapsed";
      if (detail.index === 1) selection.second = detail.expanded ? "expanded" : "collapsed";
      if (selection.variant === "single" && detail.expanded) { if (detail.index === 0) selection.second = "collapsed"; else selection.first = "collapsed"; }
      return selection;
    },
    events: ["b2b:accordion-change"], slotSelector: "#accordion-slot"
  };
  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]); var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-35"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-35"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-35"]');
    if (!card) return Promise.resolve([]); var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision; var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-35"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig)); var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-35", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
