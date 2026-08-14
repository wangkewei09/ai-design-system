(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var anchorSpec = H.anchorSpec;
    var anchorComposition = H.anchorComposition;
        return row("使用规则", [
          cell("适用", '<ul class="anchor-rule-list"><li>同一页面内容较长</li><li>用户需要快速定位章节</li><li>当前位置需随滚动同步</li></ul>'),
          cell("不适用", '<ul class="anchor-rule-list is-avoid"><li>短页面或只有一个章节</li><li>把锚点当作主导航</li><li>层级超过两级</li></ul>')
        ], "锚点是长页面的定位辅助") + row("组成要素", [
          cell("轨道 / 选中状态 / 标题 / 层级缩进", '<div class="anchor-anatomy">' + anchorSpec({ nested: true }) + '<ol><li>锚点轨道</li><li>选中状态</li><li>锚点标题</li><li>二级缩进</li></ol></div>')
        ], "源图编号只说明结构，不进入组件") + row("控件类型", [
          cell("标准锚点", anchorSpec({})), cell("层级锚点", anchorSpec({ nested: true })), cell("横向标准锚点", anchorSpec({ horizontal: true })), cell("横向层级锚点", anchorSpec({ horizontal: true, nested: true }))
        ], "标准只有一级，层级锚点最多两级") + row("类型总览", [
          cell("Standard Anchor Navigation", anchorSpec({})), cell("Standard Anchor + anchor link", anchorSpec({ nested: true })), cell("Horizontal Anchor Navigation", anchorSpec({ horizontal: true })), cell("Horizontal Anchor + anchor link", anchorSpec({ horizontal: true, nested: true }))
        ], "纵横类型使用相同状态语义") + row("通用规则样式 · 尺寸说明", [
          cell("14px · 纵向最大 200px / 400px", '<div class="anchor-measure"><span>14 / 200 / 400px</span>' + anchorSpec({ long: true }) + "</div>"),
          cell("横向单项最大 240px · 间距 24px", '<div class="anchor-measure is-horizontal"><span>240 / 24px</span>' + anchorSpec({ horizontal: true, long: true }) + "</div>")
        ], "长标题单行省略并保留完整 title") + row("状态说明", [
          cell("Normal", anchorSpec({ selected: -1 })), cell("Hover", anchorSpec({ selected: -1, hoverIndex: 1 })), cell("Press", anchorSpec({ selected: -1, pressedIndex: 1 })), cell("Selected", anchorSpec({ selected: 1 })), cell("Loading failure", anchorSpec({ selected: 1, loadingFailure: true }))
        ], "Hover 背景不影响布局，Press 加深；失败状态同时使用图标和文字") + row("属性规则", [
          cell("超长标题省略 + Tooltip", anchorSpec({ long: true })),
          cell("最多两级", anchorSpec({ nested: true, labels: ["Level 1", "Secondary title", "Third level omitted", "Level 1"] }))
        ], "纵向标题超出最大宽度省略；不继续增加第三级") + row("操作位置", [
          cell("右侧吸顶并避开顶部导航", '<div class="anchor-position-demo"><main><h4>页面内容</h4><p>滚动区域</p></main><aside>' + anchorSpec({}) + "</aside></div>"),
          cell("避免覆盖内容操作", '<div class="anchor-position-demo is-avoid"><main><h4>页面内容</h4><p>锚点挤压核心操作</p></main><aside>' + anchorSpec({}) + "</aside></div>")
        ], "一般放在页面内容右侧并保持 sticky") + row("滚动位置说明", [
          cell("点击定位 + 滚动同步", anchorComposition())
        ], "点击锚点滚动至目标；手动滚动内容反向更新选中项") + row("响应式说明", [
          cell("桌面右侧纵向", '<div class="anchor-responsive-demo is-desktop">' + anchorSpec({}) + "</div>"),
          cell("窄屏转顶部横向滚动", '<div class="anchor-responsive-demo is-mobile">' + anchorSpec({ horizontal: true }) + "</div>")
        ], "空间不足时转为顶部横向，不静默删除定位能力") + row("锚点 Anchor 和步骤条 Steps 对比", [
          cell("Anchor · 同页定位", '<div class="anchor-compare"><strong>锚点</strong><span>内容章节可自由访问</span><span>状态随滚动位置变化</span></div>'),
          cell("Steps · 有序任务", '<div class="anchor-compare"><strong>步骤条</strong><span>任务存在前后依赖</span><span>状态随任务完成变化</span></div>')
        ], "锚点不表达完成进度，步骤条不承担长页目录");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantCategories = {
    "standard-vertical": "标准锚点",
    "standard-horizontal": "标准锚点",
    "hierarchical-vertical": "层级锚点",
    "hierarchical-horizontal": "层级锚点"
  };
  var variantDescriptions = {
    "standard-vertical": "适合桌面长页面右侧的一级目录，最大宽度 200px、容器最大高度 400px。",
    "standard-horizontal": "适合窄屏顶部或横向空间充足的一级目录，项目间距 24px、单项最大宽度 240px。",
    "hierarchical-vertical": "在纵向轨道中表达最多两级的章节关系，二级项使用 28px 左缩进与 12px 字号。",
    "hierarchical-horizontal": "在横向轨道中保留层级语义，但二级项取消缩进并保持 14px 字号。"
  };
  var variantOptions = [
    { value: "standard-vertical", label: "Standard vertical" },
    { value: "standard-horizontal", label: "Standard horizontal" },
    { value: "hierarchical-vertical", label: "Hierarchical vertical" },
    { value: "hierarchical-horizontal", label: "Hierarchical horizontal" }
  ];
  var activeValues = { none: -1, first: 0, second: 1, third: 2, fourth: 3 };
  var activeLabels = { none: "无选中", first: "第 1 项", second: "第 2 项", third: "第 3 项", fourth: "第 4 项" };
  var stateLabels = { "default": "Default", "disabled-second": "第 2 项禁用", "loading-failure": "Loading failure" };
  var parameterKeys = ["variant", "sections", "active", "disabledIndex", "loadingFailure"];

  function invalidSelectionReason(selection) {
    if (selection.state === "disabled-second" && selection.active === "second") return "禁用项不能同时作为当前项";
    if (selection.state === "loading-failure" && selection.active === "none") return "Loading failure 必须关联一个当前项";
    return "";
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var sections = [
      { label: "概览", content: "项目背景、目标和当前范围。" },
      { label: "基础规范", content: "基础视觉、排版与交互约束。" },
      { label: "组件规范", content: "组件解剖、状态和行为定义。" },
      { label: "验收标准", content: "交付前需要完成的检查与验收。" }
    ];
    var props = {
      variant: selection.variant,
      sections: sections,
      active: activeValues[selection.active],
      disabledIndex: selection.state === "disabled-second" ? 1 : null,
      loadingFailure: selection.state === "loading-failure"
    };
    return {
      category: variantCategories[selection.variant],
      label: selection.variant + " · " + activeLabels[selection.active] + " · " + stateLabels[selection.state],
      description: variantDescriptions[selection.variant] + " 标题、当前项与受控失败/禁用状态来自本次真实 props。",
      interaction: "点击或 Enter / Space 选择时滚动到内容并触发一次 b2b:anchor-change；手动滚动内容会反向同步当前项，方向键、Home、End 只移动焦点。",
      props: props,
      parameterKeys: parameterKeys.slice()
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (name !== "b2b:anchor-change") return null;
    var active = event.detail && event.detail.active;
    var key = Object.keys(activeValues).find(function (name) { return activeValues[name] === active; });
    if (!key) return null;
    selection.active = key;
    return selection;
  }

  var docsConfig = {
    id: "C-17",
    title: "Anchor 锚点",
    introduction: "用于同一长页面内快速定位章节并同步当前位置；Renderer 复用 canonical anchorComposition 的 DOM、原 CSS 与原 interaction，页面只提供安全文本章节、选择合法变体并监听 b2b:anchor-change。",
    categories: [
      { name: "标准锚点", description: "一级章节定位，可按页面布局使用纵向或横向轨道。" },
      { name: "层级锚点", description: "最多两级的章节定位；纵向显示缩进，横向保持紧凑排列。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: variantCategories[item.value] };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Anchor",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "active", label: "当前项", options: [
        { value: "none", label: "None" },
        { value: "first", label: "Item 1" },
        { value: "second", label: "Item 2" },
        { value: "third", label: "Item 3" },
        { value: "fourth", label: "Item 4" }
      ] },
      { key: "state", label: "状态", note: "Hover / Press / Focus 请直接操作组件", options: [
        { value: "default", label: "Default" },
        { value: "disabled-second", label: "Disabled item" },
        { value: "loading-failure", label: "Loading failure" }
      ] }
    ],
    initialSelection: { variant: "hierarchical-vertical", active: "third", state: "default" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:anchor-change"],
    slotSelector: "#anchor-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-17"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-17"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-17"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-17"]');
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
  D.registerComponent("C-17", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
