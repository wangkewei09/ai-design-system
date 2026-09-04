(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var scrollbarSpec = H.scrollbarSpec;
        return row("使用规则", [
          cell("适用", '<ul class="scrollbar-rule-list"><li>内容超出固定容器</li><li>用户需要知道当前滚动位置</li><li>桌面端支持轨道和滑块拖拽</li></ul>'),
          cell("注意", '<ul class="scrollbar-rule-list is-note"><li>优先遵循操作系统滚动习惯</li><li>不为未溢出内容强加滚动条</li><li>不遮挡表格末列或底部操作</li></ul>')
        ], "滚动条是溢出反馈，不用于装饰") + row("基础概念", [
          cell("Windows Web · 可见滚动条", scrollbarSpec({})),
          cell("macOS · 系统可自动隐藏", '<div class="scrollbar-os-note">' + icon("computer") + '<strong>保持原生滚轮与触控板行为</strong><span>仅在产品需要一致视觉时覆盖滑块样式</span></div>')
        ], "平台行为优先，视觉规范保证最小命中能力") + row("使用场景", [
          cell("长列表", scrollbarSpec({})),
          cell("横向表格", scrollbarSpec({ horizontal: true })),
          cell("双向画布", scrollbarSpec({ cross: true }))
        ], "按真实溢出方向显示对应滚动条") + row("组成要素", [
          cell("滑块 / 轨道 / 容器 / 安全区 / 命中热区", '<div class="scrollbar-anatomy">' + scrollbarSpec({}) + '<ol><li>滑块 Thumb</li><li>轨道 Track</li><li>滚动容器</li><li>首尾安全区</li><li>11px 命中热区</li></ol></div>')
        ], "源图标注用于解释，演示中只保留真实结构") + row("样式说明", [
          cell("浅色纵向", scrollbarSpec({})),
          cell("浅色横向", scrollbarSpec({ horizontal: true })),
          cell("深色纵向", scrollbarSpec({ dark: true })),
          cell("深色横向", scrollbarSpec({ horizontal: true, dark: true }))
        ], "滚动条与承载背景保持足够对比") + row("通用规则 · 尺寸说明", [
          cell("命中 11px / 轨道 9px / 滑块 7px", '<div class="scrollbar-measure"><span>11 / 9 / 7px</span>' + scrollbarSpec({}) + "</div>"),
          cell("纵向最小 24px", '<div class="scrollbar-min-demo is-vertical-min"><span>24px</span></div>'),
          cell("横向最小 22px", '<div class="scrollbar-min-demo is-horizontal-min"><span>22px</span></div>')
        ], "命中区大于可见轨道，缩短时仍保留最小滑块") + row("交互说明", [
          cell("Idle", scrollbarSpec({})),
          cell("Hover", scrollbarSpec({ hover: true })),
          cell("Dragging", scrollbarSpec({ dragging: true }))
        ], "Hover 增强颜色；拖拽连续更新内容位置，不移动容器") + row("滚轮与触控板", [
          cell("纵向滚轮", scrollbarSpec({})),
          cell("横向滚动", scrollbarSpec({ horizontal: true }))
        ], "保留浏览器原生 wheel、Shift+wheel 与触控板惯性") + row("交叉滚动规则", [
          cell("右下角 11×11px 交叉区", scrollbarSpec({ cross: true }))
        ], "横纵滚动条同时出现时避免轨道和滑块相互遮挡") + row("内容与滚动条关系", [
          cell("正确 · 预留末列与底部空间", '<div class="scrollbar-content-rule is-correct">内容区<span>滚动条不遮挡</span></div>'),
          cell("避免 · 滑块覆盖内容", '<div class="scrollbar-content-rule is-avoid">内容区<span>末列被遮挡</span></div>')
        ], "组件内边距或布局计算必须考虑滚动条热区");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantDescriptions = {
    "vertical-light": "浅色容器中的纵向滚动反馈；保留 11px 命中热区与至少 24px 的纵向滑块。",
    "horizontal-light": "浅色容器中的横向滚动反馈；保留 11px 命中热区与至少 22px 的横向滑块。",
    "vertical-dark": "深色容器中的纵向滚动反馈；仅改变源码既有的对比色，不改变 anatomy。",
    "horizontal-dark": "深色容器中的横向滚动反馈；仅改变源码既有的对比色，不改变 anatomy。",
    "cross-axis": "横纵内容同时溢出时显示两条轨道与 11×11px 右下角安全区。"
  };
  var variantCategories = {
    "vertical-light": "浅色单轴",
    "horizontal-light": "浅色单轴",
    "vertical-dark": "深色单轴",
    "horizontal-dark": "深色单轴",
    "cross-axis": "双轴滚动"
  };
  var variantOptions = [
    { value: "vertical-light", label: "Vertical light 浅色纵向" },
    { value: "horizontal-light", label: "Horizontal light 浅色横向" },
    { value: "vertical-dark", label: "Vertical dark 深色纵向" },
    { value: "horizontal-dark", label: "Horizontal dark 深色横向" },
    { value: "cross-axis", label: "Cross axis 双轴滚动" }
  ];
  var verticalBusinessItems = ["待分配工单", "处理中工单", "等待客户回复", "待发布变更", "本周巡检任务", "安全复核记录", "服务质量回访", "已完成归档"];
  var horizontalBusinessItems = ["客户名称", "服务等级", "负责人", "当前状态", "最后更新时间", "下次跟进时间", "风险等级", "合同到期日"];

  function businessItemsForVariant(variant) {
    return (variant === "horizontal-light" || variant === "horizontal-dark" ? horizontalBusinessItems : verticalBusinessItems).slice();
  }

  function resolveSelection(selection) {
    var variantOption = variantOptions.find(function (item) { return item.value === selection.variant; });
    var appearanceLabel = selection.appearance === "thin" ? "Thin 细滚动条" : "Default 标准滚动条";
    var visibilityLabel = selection.visibility === "hover-reveal" ? "Hover reveal 悬停显示" : "Always visible 始终显示";
    return {
      category: variantCategories[selection.variant],
      label: variantOption.label + " · " + appearanceLabel + " · " + visibilityLabel,
      description: variantDescriptions[selection.variant] + (selection.appearance === "thin" ? " 细外观只收窄可见轨道与滑块，11px 命中热区和内容几何保持不变，可见线条紧贴右侧/底部。" : " 使用标准 9px 轨道与 7px 滑块。") + (selection.visibility === "hover-reveal" ? " 静止时视觉隐藏，容器 hover、focus-within、滚动或拖动时显示。" : " 滑块保持可见，轨道在交互时增强。"),
      interaction: "滚轮/触控板保留原生行为；点击轨道、拖拽滑块或聚焦滑块后使用 Arrow、PageUp/PageDown、Home/End，滚动结果触发一次 b2b:scrollbar-scroll。Hover reveal 不添加抓手、grip 或额外手柄；轨道与滑块始终使用普通箭头光标。",
      props: {
        variant: selection.variant,
        appearance: selection.appearance,
        visibility: selection.visibility,
        items: businessItemsForVariant(selection.variant)
      },
      parameterKeys: ["variant", "appearance", "visibility", "items"]
    };
  }

  var docsConfig = {
    id: "C-16",
    title: "Scrollbar 滚动条",
    introduction: "用于内容超出固定容器时表达可滚动范围和当前位置。页面必须通过 items:string[] 提供真实业务文本；轴向/明暗 variant、appearance 和 visibility 是独立合法维度。Renderer 复用 H.scrollbarSpec() 与原 data-scrollbar-* interaction，负责转义文本、轨道、滑块、键盘、ARIA、Hover reveal 瞬时状态和 b2b:scrollbar-scroll，不接受 HTML、DOM、class 或瞬时状态 props。",
    categories: [
      { name: "浅色单轴", description: "适合浅色列表或横向数据区域，按实际溢出方向选择纵向或横向。" },
      { name: "深色单轴", description: "适合深色工作区，行为与浅色形态一致，仅使用源码既有的深色对比。" },
      { name: "双轴滚动", description: "适合同时横纵溢出的画布，并保留右下角交叉安全区。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: variantCategories[item.value] }; }),
    controlsEyebrow: "全部变体、外观与真实交互",
    controlsHeading: "按独立维度组合，操作真实 Scrollbar",
    controlGroups: [
      { key: "variant", label: "轴向与明暗", options: variantOptions },
      { key: "appearance", label: "外观", options: [
        { value: "default", label: "Default 标准滚动条" },
        { value: "thin", label: "Thin 细滚动条", description: "可见线条贴边，保留 11px 命中热区" }
      ] },
      { key: "visibility", label: "显示方式", note: "Hover / Focus / Scroll / Drag 请直接操作组件", options: [
        { value: "always", label: "Always visible 始终显示" },
        { value: "hover-reveal", label: "Hover reveal 悬停显示", description: "静止时视觉隐藏，交互时平稳显示" }
      ] }
    ],
    initialSelection: { variant: "vertical-light", appearance: "default", visibility: "always" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    resolveSelection: resolveSelection,
    events: ["b2b:scrollbar-scroll"],
    slotSelector: "#scrollbar-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-16"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-16"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-16"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-16"]');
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
  D.registerComponent("C-16", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
