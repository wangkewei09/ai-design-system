(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var sourceSlider = H.sourceSlider;
        return row("使用规则", [
          cell("模糊或连续数值 · 固定范围", sourceSlider({ value: 40 }))
        ], "音量、亮度、滤镜等场景使用；选项少于四个时优先单选") + row("组成要素", [
          cell("滑轨 / 滑块 / 节点 / 文字提示", '<div class="slider-anatomy">' + sourceSlider({ value: 40, marks: true }) + '<ol><li>滑轨</li><li>滑块</li><li>节点</li><li>文字提示</li></ol></div>')
        ], "经过与未经过的轨道区域必须有明确视觉区分") + row("设计说明", [
          cell("4px 轨道 / 12px 滑块 / 32px 热区", '<div class="slider-measure">' + sourceSlider({ value: 40 }) + '<span>4 / 12 / 32px</span></div>'),
          cell("Normal", sourceSlider({ value: 40 })),
          cell("Hover / Drag Slider", sourceSlider({ value: 40, state: "dragging" })),
          cell("Hover / Click Slider", sourceSlider({ value: 40, state: "hover-track" })),
          cell("Disabled", sourceSlider({ value: 40, state: "disabled" }))
        ], "拖拽、点击轨道与键盘都可设置数值，反馈不产生布局位移") + row("变体 · 双滑块", [
          cell("Do not coincide", sourceSlider({ range: true, value: 25, second: 75 })),
          cell("Partially coincide", sourceSlider({ range: true, value: 49, second: 51 })),
          cell("Completely coincide", sourceSlider({ range: true, value: 50, second: 50 }))
        ], "用于范围数值；端点不可交叉，拖过时推动另一端点") + row("变体 · 竖向滑块", [
          cell("竖向单滑块", sourceSlider({ value: 65, vertical: true })),
          cell("竖向双滑块", sourceSlider({ range: true, value: 25, second: 75, vertical: true }))
        ], "适用于音量调节等纵向空间场景") + row("变体 · 带节点的滑块", [
          cell("节点与节点文案", sourceSlider({ value: 40, marks: true })),
          cell("节点尺寸 2px / 文案距节点 8px", sourceSlider({ value: 75, marks: true }))
        ], "拖拽、轨道点击、节点与节点文案均只定位到离散节点") + row("使用场景", [
          cell("配合输入框双向联动", sourceSlider({ value: 16, withInput: true })),
          cell("配合数值 Icon", sourceSlider({ value: 40, icons: true }))
        ], "输入框变化时滑块同步定位；图标用于明确范围两端含义");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "单滑块", label: "单滑块" },
    { value: "双滑块", label: "双滑块" },
    { value: "竖向滑块", label: "竖向滑块" },
    { value: "带节点滑块", label: "带节点滑块" },
    { value: "输入框联动", label: "输入框联动" },
    { value: "数值图标", label: "数值图标" }
  ];
  var variantCategories = {
    "单滑块": "连续数值",
    "双滑块": "连续数值",
    "竖向滑块": "方向与节点",
    "带节点滑块": "方向与节点",
    "输入框联动": "联动表达",
    "数值图标": "联动表达"
  };
  var variantDescriptions = {
    "单滑块": "在固定范围内设置一个连续数值。",
    "双滑块": "设置起点与终点，端点相遇时互相推动而不交叉。",
    "竖向滑块": "在竖向空间表达音量等数值，可选单端点或双端点。",
    "带节点滑块": "只提交离散节点，拖拽、轨道点击和键盘都会吸附。",
    "输入框联动": "数字输入与滑块位置使用同一数值并双向同步。",
    "数值图标": "使用源码固定的音量端点图标表达范围含义。"
  };
  var defaultsByVariant = {
    "单滑块": { value: 40, second: 75 },
    "双滑块": { value: 25, second: 75 },
    "竖向滑块": { value: 65, second: 75 },
    "带节点滑块": { value: 50, second: 75 },
    "输入框联动": { value: 16, second: 75 },
    "数值图标": { value: 40, second: 75 }
  };
  var parameterKeys = ["variant", "min", "max", "value", "second", "range", "step", "markValues", "tooltip", "disabled"];

  function isSelectionAllowed(selection) {
    var range = selection.range === "range";
    if (selection.variant === "单滑块") return !range;
    if (selection.variant === "双滑块") return range;
    if (selection.variant === "竖向滑块") return true;
    return !range;
  }

  function invalidSelectionReason(selection) {
    if (isSelectionAllowed(selection)) return "";
    if (selection.variant === "双滑块") return "双滑块需要先选择双端点";
    return selection.variant + " 只支持单端点";
  }

  function resolveSelection(selection) {
    if (!isSelectionAllowed(selection)) throw new Error(invalidSelectionReason(selection));
    var values = defaultsByVariant[selection.variant];
    var range = selection.range === "range";
    var value = typeof selection.liveValue === "number" ? selection.liveValue : values.value;
    var second = typeof selection.liveSecond === "number" ? selection.liveSecond : values.second;
    var marks = selection.variant === "带节点滑块";
    var disabled = selection.disabled === "disabled";
    var tooltip = selection.tooltip === "visible";
    var props = {
      variant: selection.variant,
      min: 0,
      max: 100,
      value: value,
      second: second,
      range: range,
      step: marks ? 25 : 1,
      markValues: marks ? [0, 25, 50, 75, 100] : [],
      tooltip: tooltip,
      disabled: disabled
    };
    return {
      category: variantCategories[selection.variant],
      label: selection.variant + " · " + (range ? "双端点" : "单端点") + " · " + (disabled ? "Disabled" : "Normal"),
      description: variantDescriptions[selection.variant] + " 轨道 4px、滑块 12px、交互热区 32px；Hover / Focus / Dragging 通过真实操作到达。",
      interaction: disabled ? "Disabled 保留原生 disabled 与源码弱化样式。" : "拖拽、点击轨道、方向键或联动输入都只触发一次 b2b:slider-change，代码和参数同步当前数值。",
      props: props,
      parameterKeys: parameterKeys.slice()
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (name !== "b2b:slider-change") return null;
    var next = Object.assign({}, selection, { liveValue: Number(event.detail.value) });
    if (event.detail.values && event.detail.values.length > 1) next.liveSecond = Number(event.detail.values[1]);
    return next;
  }

  var docsConfig = {
    id: "C-26",
    title: "Slider 滑动输入条",
    introduction: "用于在固定范围内设置模糊或连续数值；Renderer 保留 H.sourceSlider 的 DOM、样式、拖拽、轨道点击、节点吸附、键盘、联动输入和 ARIA，页面只提供公开参数并监听 b2b:slider-change。",
    categories: [
      { name: "连续数值", description: "单端点用于音量、亮度与滤镜；双端点用于数值范围。" },
      { name: "方向与节点", description: "竖向形态匹配竖向空间；节点形态只提交离散值。" },
      { name: "联动表达", description: "数字输入补充精确设置；固定音量图标表达两端语义。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: variantCategories[item.value] }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Slider",
    controlGroups: [
      { key: "variant", label: "形态", options: variantOptions },
      { key: "range", label: "端点", note: "竖向滑块可切换单/双端点；冲突组合明确禁用", options: [{ value: "single", label: "单端点" }, { value: "range", label: "双端点" }] },
      { key: "disabled", label: "状态", note: "Hover / Focus / Dragging 请直接操作组件", options: [{ value: "normal", label: "Normal" }, { value: "disabled", label: "Disabled" }] },
      { key: "tooltip", label: "提示", options: [{ value: "visible", label: "Tooltip" }, { value: "hidden", label: "No tooltip" }] }
    ],
    initialSelection: { variant: "单滑块", range: "single", disabled: "normal", tooltip: "visible" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:slider-change"],
    slotSelector: "#slider-slot"
  };

  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]);
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-26"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-26"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-26"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-26"]');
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
  D.registerComponent("C-26", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
