(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var input = H.input;
    var choice = H.choice;
    var checkboxOption = H.checkboxOption;
    var transferSpec = H.transferSpec;
        return row("组成要素", [cell("左侧 / 右侧 / 可选项 / 已选项 / 搜索 / 标题 / 自定义区域", transferSpec({ customHeader: "自定义区域", targetHeader: "自定义区域" }))], "穿梭框通过勾选与移除在两栏之间双向移动内容") + row("模块类型 · 选项区", [
          cell("标准列表", transferSpec({})),
          cell("树结构", transferSpec({ items: [
            { label: "一级 1", level: 0, branch: true },
            { label: "一级 2", level: 0, branch: true, expanded: true, partial: true },
            { label: "二级 2-1", level: 1, branch: true, expanded: true, partial: true },
            { label: "三级 2-1-1", level: 2 },
            { label: "三级 2-1-2", level: 2 },
            { label: "三级 2-1-3", level: 2 },
            { label: "二级 2-2", level: 1, branch: true }
          ], selected: ["三级 2-1-2", "三级 2-1-3"] })),
          cell("分组结构", transferSpec({ items: [
            { type: "group", label: "分组1" },
            { label: "选项1" },
            { label: "选项2" },
            { type: "group", label: "分组2" },
            { label: "选项3" },
            { label: "选项4" }
          ], selected: ["选项1", "选项3"] }))
        ], "选项区可配置普通、树形、分组或自定义行内容") + row("模块类型 · 已选区", [
          cell("列表已选项", transferSpec({ selected: ["选项1", "选项2"] })),
          cell("分组来源，结果平铺", transferSpec({ items: [
            { type: "group", label: "分组1" },
            { label: "选项1" },
            { label: "选项2" },
            { type: "group", label: "分组2" },
            { label: "选项3" }
          ], selected: ["选项1", "选项3"] }))
        ], "右侧建议以平铺列表呈现；必要时可保留分组或树结构") + row("选项标题", [
          cell("未选 / 部分选 / 全选", '<div class="transfer-title-states">' +
            checkboxOption("所有选项 (0/10)", "unchecked", { dataAttrs: 'data-component-reference="C-11"' }) +
            checkboxOption("所有选项 (2/10)", "partial", { dataAttrs: 'data-component-reference="C-11"' }) +
            checkboxOption("所有选项 (10/10)", "checked", { dataAttrs: 'data-component-reference="C-11"' }) +
          "</div>")
        ], "Checkbox 可选；默认标题为“所有选项（已选数量/全部数量）”") + row("已选项标题", [
          cell("已选数量 / 清空", '<div class="transfer-target-title"><strong>已选 (2)</strong>' + button("清空", "is-text", 'type="button" data-component-reference="C-03"') + "</div>")
        ], "清空按钮移除全部已选项；标题字段允许自定义") + row("搜索（可配）", [
          cell("搜索框与输入组件一致", transferSpec({})),
          cell("搜索结果数量同步", transferSpec({ items: ["选项1", "选项12", "选项123"], selected: ["选项1", "选项12"] }))
        ], "搜索只过滤选项区，已选区保持完整结果") + row("自定义选区（可配）", [
          cell("自定义区域", transferSpec({ customHeader: "自定义区域" })),
          cell("辅助说明", transferSpec({ customHeader: "静态标题辅助说明文字", customHeaderAlign: "start" })),
          cell("面包屑", transferSpec({ customHeader: "Home › 一级 › 二级", customHeaderAlign: "start" }))
        ], "常用自定义内容包括面包屑、辅助说明和过滤条件") + row("交互说明 · 选项区", [
          cell("Normal", transferSpec({ selected: [] })),
          cell("Hover / Press", transferSpec({ selected: [], hover: true })),
          cell("Selected", transferSpec({ selected: ["选项1"] })),
          cell("Disabled selected", '<div class="transfer-choice-states">' + checkboxOption("选项", "checked-disabled", { className: "transfer-choice", dataAttrs: 'data-component-reference="C-11"' }) + "</div>")
        ], "点击选项或 Checkbox 选择；已选项再次点击取消") + row("交互说明 · 已选区", [
          cell("Normal / Hover / Press", transferSpec({ selected: ["选项1"], targetHover: true })),
          cell("Disabled selected", '<div class="transfer-selected is-disabled">' +
            button("", "is-icon is-text is-neutral transfer-drag", 'type="button" aria-label="拖拽选项" data-component-reference="C-04" disabled', "drag_indicator") +
            "<span>选项</span>" +
            button("", "is-icon is-text is-neutral", 'type="button" aria-label="移除选项" data-component-reference="C-04" disabled', "close") +
          "</div>")
        ], "点击关闭按钮取消选择；禁用项不可移除") + row("拖拽", [
          cell("Hover / Drag", transferSpec({ selected: ["选项1", "选项2", "选项3", "选项4", "选项5"], draggable: true, targetHover: true }))
        ], "已选项支持拖拽排序；拖拽时显示插入位置，不改变内容宽度") + row("滚动", [
          cell("搜索框、标题、自定义区域吸顶", transferSpec({ items: ["选项1", "选项2", "选项3", "选项4", "选项5", "选项6", "选项7", "选项8", "选项9", "选项10"], selected: ["选项1", "选项2"] }))
        ], "仅列表内容滚动，标题与搜索保持在顶部") + row("搜索", [
          cell("结果平铺展示", transferSpec({ items: ["选项1", "选项12", "选项123"], selected: ["选项1", "选项12"] }))
        ], "标题计数显示搜索结果中已选数量/搜索结果总数") + row("尺寸及适配规则 · 穿梭框尺寸适配", [
          cell("最小宽 544px / 最大宽 960px / 最小高 240px", transferSpec({ compact: true }))
        ], "整体宽高可按场景调整，两侧保留稳定分隔与边距") + row("尺寸及适配规则 · 选项、标题折行", [
          cell("Checkbox 顶部 4px / 头像 16px / 文本 8px", transferSpec({ customRow: true, draggable: true, selected: ["选项1", "选项2"] }))
        ], "自定义内容在候选项与已选项之间保持一致；内容区按信息行数自适应") + row("尺寸及适配规则 · 标题折行", [
          cell("选项标题与已选标题最多两行", transferSpec({ items: ["所有选项长标题所有选项长标题", "选项2"], selected: ["所有选项长标题所有选项长标题"] }))
        ], "超出两行省略并通过 Tooltip 提供完整标题") + row("尺寸及适配规则 · 自定义区域适配", [
          cell("自定义内容高度自适应", transferSpec({ customHeader: "自定义区域", targetHeader: "自定义区域" }))
        ], "自定义模块左右缩进 16px，并与相邻模块保留 8px 纵向间距");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "列表", label: "列表" },
    { value: "树结构", label: "树结构" },
    { value: "分组结构", label: "分组结构" },
    { value: "自定义选项", label: "自定义选项" },
    { value: "自定义已选项", label: "自定义已选项" }
  ];
  var variantCategories = {
    "列表": "基础列表",
    "树结构": "层级与分组",
    "分组结构": "层级与分组",
    "自定义选项": "自定义内容",
    "自定义已选项": "自定义内容"
  };
  var variantDescriptions = {
    "列表": "标准双栏列表用于在平铺选项与已选结果之间快速移动内容。",
    "树结构": "用缩进与展开图标表达层级来源，已选结果仍保持平铺。",
    "分组结构": "用不可选择的分组标题组织来源选项，已选结果不重复分组。",
    "自定义选项": "使用 canonical factory 的头像、辅助信息、Tag 与扩展区域展示复杂候选项。",
    "自定义已选项": "为两栏提供自定义标题，并允许通过真实拖拽入口调整已选顺序。"
  };
  var parameterKeys = ["variant", "items", "selected", "compact", "customHeader", "targetHeader"];

  function cloneItems(items) {
    return items.map(function (item) { return item && typeof item === "object" ? Object.assign({}, item) : item; });
  }

  function optionLabels(items) {
    return items.filter(function (item) { return !(item && typeof item === "object" && item.type === "group"); }).map(function (item) {
      return typeof item === "string" ? item : item.label;
    });
  }

  function baseData(variant) {
    return cloneItems({
      "列表": ["产品", "设计", "研发", "测试", "运营", "销售"],
      "树结构": [
        { label: "设计中心", level: 0, branch: true, expanded: true, partial: true },
        { label: "视觉设计", level: 1 },
        { label: "交互设计", level: 1 },
        { label: "研发中心", level: 0, branch: true, expanded: true },
        { label: "Web", level: 1 },
        { label: "客户端", level: 1 }
      ],
      "分组结构": [
        { type: "group", label: "团队" },
        { label: "设计" },
        { label: "研发" },
        { type: "group", label: "区域" },
        { label: "北京" },
        { label: "上海" }
      ],
      "自定义选项": ["Maya Chun", "Linda Jones", "Juliette Roux", "Alex Morgan"],
      "自定义已选项": ["设计规范", "交互规范", "视觉资源", "开发文档"]
    }[variant]);
  }

  function contentData(variant, content) {
    var items = baseData(variant);
    if (content === "empty") return [];
    if (content === "long") {
      return items.map(function (item) {
        if (item && typeof item === "object" && item.type === "group") return item;
        var label = typeof item === "string" ? item : item.label;
        var next = label + " · 用于验证长文本省略与双栏宽度适配";
        return typeof item === "string" ? next : Object.assign({}, item, { label: next });
      });
    }
    return items;
  }

  function invalidSelectionReason(selection) {
    if (selection.headers === "named" && selection.variant !== "自定义已选项") return "自定义栏标题只属于自定义已选项变体";
    if (selection.content === "empty" && selection.selection !== "none") return "空数据只能使用无选择状态";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var items = contentData(selection.variant, selection.content);
    var labels = optionLabels(items);
    var liveSelectionMatches = Array.isArray(selection.liveSelected) &&
      selection.liveVariant === selection.variant &&
      selection.liveContent === selection.content &&
      selection.liveSelectionMode === selection.selection;
    var selected = liveSelectionMatches
      ? selection.liveSelected.filter(function (value) { return labels.indexOf(value) >= 0; })
      : selection.selection === "all" ? labels.slice() : selection.selection === "some" ? labels.slice(0, Math.min(2, labels.length)) : [];
    var headers = selection.variant === "自定义已选项" && selection.headers === "named";
    var contentLabel = { standard: "标准数据", long: "长文本", empty: "空数据" }[selection.content];
    var selectionLabel = { none: "未选择", some: "部分选择", all: "全部选择" }[selection.selection];
    var interaction = selection.variant === "自定义已选项"
      ? "勾选、移除和清空触发一次 b2b:transfer-change；拖拽排序触发一次 b2b:transfer-reorder。"
      : "用鼠标或 Space 勾选来源项；移除、清空与搜索分别触发公开 change / search 事件。";
    return {
      category: variantCategories[selection.variant],
      label: selection.variant + " · " + (selection.compact === "yes" ? "240px 紧凑高度" : "320px 标准高度") + " · " + contentLabel + " · " + selectionLabel,
      description: variantDescriptions[selection.variant] + " 搜索只过滤左栏，右栏和已选顺序保持独立。",
      interaction: interaction,
      props: {
        variant: selection.variant,
        items: items,
        selected: selected,
        compact: selection.compact === "yes",
        customHeader: headers ? "全部组件" : "",
        targetHeader: headers ? "已选组件" : ""
      },
      parameterKeys: parameterKeys.slice()
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (["b2b:transfer-change", "b2b:transfer-reorder"].indexOf(name) < 0 || !event.detail || !Array.isArray(event.detail.selected)) return null;
    var labels = optionLabels(contentData(selection.variant, selection.content));
    var selected = event.detail.selected.slice();
    var mode = selected.length === 0 ? "none" : selected.length === labels.length ? "all" : "some";
    return Object.assign({}, selection, {
      selection: mode,
      liveSelected: selected,
      liveVariant: selection.variant,
      liveContent: selection.content,
      liveSelectionMode: mode
    });
  }

  var docsConfig = {
    id: "C-29",
    title: "Transfer 穿梭框",
    introduction: "用于在全部选项与已选结果之间双向移动内容；Renderer 复用 H.transferSpec 的双栏 anatomy、搜索、批量选择、移除、清空和拖拽排序，并转发 b2b:transfer-change / search / reorder 事件。",
    categories: [
      { name: "基础列表", description: "适合常规平铺选项，支持搜索、批量选择、逐项移除与清空。" },
      { name: "层级与分组", description: "树结构保留层级来源，分组结构使用不可选择的标题组织来源项。" },
      { name: "自定义内容", description: "复杂候选项保留头像与辅助信息，自定义已选项提供栏标题和拖拽排序。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: variantCategories[item.value] }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Transfer",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "compact", label: "高度", options: [{ value: "no", label: "标准 · 320px" }, { value: "yes", label: "紧凑 · 240px" }] },
      { key: "content", label: "内容", options: [{ value: "standard", label: "标准数据" }, { value: "long", label: "长文本" }, { value: "empty", label: "空数据" }] },
      { key: "selection", label: "选择", note: "Hover / Focus 请直接操作组件", options: [{ value: "none", label: "未选择" }, { value: "some", label: "部分选择" }, { value: "all", label: "全部选择" }] },
      { key: "headers", label: "栏标题", options: [{ value: "none", label: "默认标题" }, { value: "named", label: "自定义标题" }] }
    ],
    initialSelection: { variant: "列表", compact: "no", content: "standard", selection: "some", headers: "none" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:transfer-change", "b2b:transfer-search", "b2b:transfer-reorder"],
    slotSelector: "#transfer-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-29"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-29"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-29"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-29"]');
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
  D.registerComponent("C-29", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
