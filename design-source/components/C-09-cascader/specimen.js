(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var cascadeColumn = H.cascadeColumn;
    var cascadeDemo = H.cascadeDemo;

    var roots = ["Beijing City", "Hebei Province", "Heilongjiang Province", "Fujian Province", "Guangdong Province", "Sichuan Province", "Guizhou Province"];
    var cities = ["Shenzhen City", "Guangzhou City", "Zhongshan City", "Dongguan City", "Jieyang City", "Shantou City", "Zhuhai City"];
    var districts = ["Nanshan District", "Luohu District", "Futian District", "Bao'an District", "Longgang District", "Yantian District", "Longhua District"];
    var sourceChildren = {
      "Beijing City": ["Haidian District", "Chaoyang District", "Dongcheng District", "Xicheng District", "Shunyi District"],
      "Hebei Province": ["Shijiazhuang City", "Tangshan City", "Baoding City"],
      "Heilongjiang Province": ["Harbin City", "Qiqihar City", "Mudanjiang City"],
      "Fujian Province": ["Fuzhou City", "Xiamen City", "Quanzhou City"],
      "Guangdong Province": cities,
      "Sichuan Province": ["Chengdu City", "Mianyang City", "Deyang City"],
      "Guizhou Province": ["Guiyang City", "Zunyi City", "Anshun City"],
      "Shenzhen City": districts,
      "Guangzhou City": ["Yuexiu District", "Haizhu District", "Tianhe District", "Baiyun District", "Huangpu District"]
    };
    var searchResults = [
      "Beijing City / Chaoyang District",
      "Guangdong Province / Shenzhen City / Nanshan District",
      "Guangdong Province / Shenzhen City / Luohu District",
      "Guangdong Province / Shenzhen City / Futian District",
      "Guangdong Province / Shenzhen City / Bao'an District",
      "Guangdong Province / Shenzhen City / Longgang District",
      "Guangdong Province / Shenzhen City / Yantian District"
    ];

    function optionList(values, properties) {
      return values.map(function (label, index) {
        var data = { label: label };
        if (sourceChildren[label]) data.children = optionList(sourceChildren[label]);
        var next = properties && properties(label, index);
        if (next) Object.keys(next).forEach(function (key) { data[key] = next[key]; });
        return data;
      });
    }

    function state(slot, label, demo, className) {
      return '<div class="cascade-reference-state ' + (className || "") + '" data-slot="' + slot + '"><span>' + label + '</span>' + demo + '</div>';
    }

    function board(kind, content) {
      return '<div class="cascade-reference-grid is-' + kind + '">' + content + '</div>';
    }

    function rootColumn(selected, checkable) {
      return cascadeColumn(optionList(roots, function (label) {
        if (label !== "Guangdong Province") return null;
        return selected === "partial" ? { partial: true } : (selected ? { selected: true, active: true } : null);
      }), -1, { child: true, checkable: checkable });
    }

    function cityColumn(selected, checkable) {
      return cascadeColumn(optionList(cities, function (label) {
        return label === "Shenzhen City" && selected ? { selected: true, active: true } : null;
      }), -1, { child: true, checkable: checkable });
    }

    function districtColumn(selectedValues, checkable) {
      return cascadeColumn(optionList(districts, function (label) {
        return selectedValues.indexOf(label) >= 0 ? { selected: true } : null;
      }), -1, { child: false, checkable: checkable });
    }

    function baseBoard(multiple) {
      var defaultDemo = cascadeDemo("Please select", [cascadeColumn(optionList(roots), -1, { child: true, checkable: multiple })], { open: false, multiple: multiple, hasValue: false });
      var hoverDemo = cascadeDemo("Please select", [cascadeColumn(optionList(roots), -1, { child: true, checkable: multiple })], { open: false, multiple: multiple, hasValue: false, className: "is-reference-hover" });
      var loadingRoots = optionList(roots, function (label, index) { return index === 0 ? { loading: true } : null; });
      var activeDemo = cascadeDemo("Please select", [cascadeColumn(loadingRoots, -1, { child: true, checkable: multiple })], { multiple: multiple, hasValue: false });
      var searchItems = optionList(searchResults, function (label, index) {
        if (multiple) return [2, 3].indexOf(index) >= 0 ? { selected: true } : null;
        return index === 0 ? { active: true } : null;
      });
      var searchDemo = cascadeDemo("Search", [cascadeColumn(searchItems, -1, { child: false, checkable: multiple })], {
        search: true,
        multiple: multiple,
        searchValue: multiple ? "city" : "District",
        tags: multiple ? ["Luohu District", "Futian District"] : [],
        hasValue: true
      });
      var noResultDemo = cascadeDemo("Search", [], { search: true, multiple: multiple, searchValue: "District", noResult: true, hasValue: true });
      var loadingDemo = cascadeDemo("Search", [], { search: true, multiple: multiple, searchValue: "District", loading: true, hasValue: true });
      var completeDemo = cascadeDemo(multiple ? "Selected" : "Guangdong Province / Shenzhen City / Nanshan District", [rootColumn(true, multiple), cityColumn(true, multiple), districtColumn(multiple ? ["Nanshan District", "Luohu District"] : ["Nanshan District"], multiple)], {
        open: false,
        multiple: multiple,
        tags: multiple ? ["Guangdong Province / Shenzhen City / Nanshan District", "Guangdong Province / Shenzhen City / Luohu District"] : [],
        hasValue: true
      });
      var selectedDemo = cascadeDemo(multiple ? "Selected" : "Guangdong Province / Shenzhen City / Nanshan District", [rootColumn(multiple ? "partial" : true, multiple), cityColumn(true, multiple), districtColumn(multiple ? ["Nanshan District", "Luohu District"] : ["Nanshan District"], multiple)], {
        multiple: multiple,
        tags: multiple ? ["Guangdong Province / Shenzhen City / Nanshan District", "Guangdong Province / Shenzhen City / Luohu District"] : [],
        hasValue: true
      });
      return board("base", [
        state("default", "Default", defaultDemo),
        state("active", "Active & Parent list loading", activeDemo),
        state("hover", "Hover", hoverDemo),
        state("search", "Search", searchDemo),
        state("no-result", "Search no result", noResultDemo),
        state("loading", "Search loading", loadingDemo),
        state("complete", "Select Complete", completeDemo),
        state("selected", "Activate the selected Cascader", selectedDemo)
      ].join(""));
    }

    function anyLevelBoard(multiple) {
      var citySearch = [
        "Beijing City",
        "Beijing City / Haidian District",
        "Beijing City / Chaoyang District",
        "Beijing City / Dongcheng District",
        "Beijing City / Xicheng District",
        "Beijing City / Shunyi District",
        "Hebei Province / Shijiazhuang City"
      ];
      var searchItems = optionList(citySearch, function (label, index) {
        if (multiple) return [3, 4, 5].indexOf(index) >= 0 ? { selected: true } : null;
        return index === 0 ? { active: true } : null;
      });
      var searchDemo = cascadeDemo("Search", [cascadeColumn(searchItems, -1, { child: false, checkable: multiple })], {
        search: true,
        multiple: multiple,
        searchValue: "city",
        tags: multiple ? ["Shanghai City", "Guangzhou City"] : [],
        hasValue: true,
        selectAny: true
      });
      var noResultDemo = cascadeDemo("Search", [], { search: true, multiple: multiple, searchValue: "city", noResult: true, hasValue: true, selectAny: true });
      var loadingDemo = cascadeDemo("Search", [], { search: true, multiple: multiple, searchValue: "city", loading: true, hasValue: true, selectAny: true });
      var parentRoots = optionList(roots, function (label) {
        return label === "Guangdong Province" ? (multiple ? { partial: true, active: true } : { selected: true, active: true }) : null;
      });
      var parentCities = optionList(cities, function (label) { return label === "Shenzhen City" ? { selected: multiple, active: true } : null; });
      var parentDemo = cascadeDemo(multiple ? "Selected" : "Guangdong Province", [
        cascadeColumn(parentRoots, -1, { child: true, checkable: multiple }),
        cascadeColumn(parentCities, -1, { child: true, checkable: multiple }),
        multiple ? districtColumn(districts, true) : ""
      ].filter(Boolean), {
        multiple: multiple,
        tags: multiple ? ["Guangdong Province / Shenzhen City"] : [],
        hasValue: true,
        selectAny: true
      });
      var selectedRoots = optionList(roots, function (label) {
        if (!multiple) return label === "Guangdong Province" ? { active: true } : null;
        if (label === "Fujian Province") return { selected: true };
        if (label === "Guangdong Province") return { partial: true, active: true };
        return null;
      });
      var selectedCities = optionList(cities, function (label) { return label === "Shenzhen City" ? { selected: true, active: true } : null; });
      var selectedDemo = cascadeDemo(multiple ? "Selected" : "Guangdong Province / Shenzhen City", [
        cascadeColumn(selectedRoots, -1, { child: true, checkable: multiple }),
        cascadeColumn(selectedCities, -1, { child: true, checkable: multiple }),
        districtColumn(multiple ? districts : [], multiple)
      ], {
        multiple: multiple,
        tags: multiple ? ["Fujian Province", "Guangdong Province / Shenzhen City"] : [],
        hasValue: true,
        selectAny: true
      });
      var extraStates = multiple
        ? state("default", "Default", cascadeDemo("Please select", [cascadeColumn(optionList(roots), -1, { child: true, checkable: true })], { open: false, multiple: true, hasValue: false, selectAny: true })) +
          state("hover", "Hover", cascadeDemo("Please select", [cascadeColumn(optionList(roots), -1, { child: true, checkable: true })], { open: false, multiple: true, hasValue: false, selectAny: true, className: "is-reference-hover" })) +
          state("active", "Active & Parent list loading", cascadeDemo("Please select", [cascadeColumn(optionList(roots, function (label, index) { return index === 0 ? { loading: true } : null; }), -1, { child: true, checkable: true })], { multiple: true, hasValue: false, selectAny: true }))
        : "";
      return board(multiple ? "any-multiple" : "any-single", extraStates + [
        state("search", "Search", searchDemo),
        state("no-result", "Search no result", noResultDemo),
        state("loading", "Search loading", loadingDemo),
        state("parent", "Select the parent list item", parentDemo),
        state("selected", "Activate the selected Cascader", selectedDemo)
      ].join(""));
    }

    function sizingBoard() {
      return '<div class="cascade-sizing-board">' + cascadeDemo("Guangdong Province / Shenzhen City / Nanshan District", [rootColumn(true, false), cityColumn(true, false), districtColumn(["Nanshan District"], false)], { hasValue: true }) + '<div class="cascade-width-rule"><span></span><strong>Max Width 720px</strong></div></div>';
    }

    function placementBoard() {
      function placement(label, className) {
        return '<div class="cascade-placement-case"><span>' + label + '</span>' + cascadeDemo("Guangdong Province / Shenzhen City / Nanshan District", [rootColumn(true, false), cityColumn(true, false), districtColumn(["Nanshan District"], false)], { hasValue: true, className: className }) + '</div>';
      }
      return '<div class="cascade-placement-board">' + placement("Default", "is-place-default") + placement("Top", "is-place-top") + placement("Left", "is-place-left") + '</div>';
    }

    return row("基础单选", [cell("完整状态与交互", baseBoard(false), "is-wide")], "所有选择框均可点击；展开、搜索、清空与选中状态使用同一组件") +
      row("基础多选", [cell("复选框、标签与父子状态", baseBoard(true), "is-wide")], "多选支持标签移除、父级半选和叶子节点勾选") +
      row("任意级单选", [cell("父级也可作为结果", anyLevelBoard(false), "is-wide")], "父级选择保持展开能力，选中项使用蓝色文字") +
      row("任意级多选", [cell("父子联动与多路径回显", anyLevelBoard(true), "is-wide")], "父子级选择使用勾选、半选和标签回显") +
      row("尺寸说明", [cell("单列默认 160px，整体最大 720px", sizingBoard(), "is-wide")], "列宽可按内容调整，但弹层总宽度不超过 720px") +
      row("位置说明", [cell("Default / Top / Left", placementBoard(), "is-wide")], "空间不足时可向上或向左展开，触发器与弹层边缘保持对齐");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var parameterKeys = ["variant", "size", "placeholder", "valueLabel", "open", "columns", "tags", "tagDisplay"];
  var variantMeta = {
    "single": ["单选", "Single 单选", "逐级选择一个节点，并以完整路径回显。"],
    "multiple": ["多选", "Multiple 多选", "逐级勾选多个节点，并以可移除标签回显。"],
    "searchable": ["搜索", "Searchable 可搜索", "在可输入触发器中筛选并提交完整路径。"],
    "hover-expand": ["展开方式", "Hover expand 悬停展开", "指针停留 180ms 后展开 caller data 提供的子级。"]
  };
  var sizeMeta = {
    mini: { label: "Mini 迷你", pixels: 24 },
    small: { label: "Small 小号", pixels: 28 },
    medium: { label: "Medium 中号", pixels: 32 },
    large: { label: "Large 大号", pixels: 36 },
    xlarge: { label: "XLarge 超大", pixels: 40 }
  };
  var hierarchicalItems = [
    { label: "亚洲", children: [{ label: "中国", children: ["华东", "华南", "华北"] }, "日本", "新加坡"] },
    { label: "欧洲", children: ["法国", "德国"] },
    { label: "美洲", children: ["美国", "加拿大"] }
  ];

  function columnsFor(selection) {
    if (selection.value === "empty") return [{ items: hierarchicalItems, activeIndex: -1, hasChildren: true }];
    if (selection.variant === "searchable") return [{ items: ["亚洲 / 中国 / 华东", "亚洲 / 中国 / 华南", "欧洲 / 法国"], activeIndex: 0, hasChildren: false }];
    return [
      { items: hierarchicalItems, activeIndex: 0, hasChildren: true },
      { items: [{ label: "中国", children: ["华东", "华南", "华北"] }, "日本", "新加坡"], activeIndex: 0, hasChildren: true },
      { items: ["华东", "华南", "华北"], activeIndex: 0, hasChildren: false }
    ];
  }

  function resolveSelection(selection) {
    var meta = variantMeta[selection.variant];
    var selected = selection.value === "selected";
    var multiple = selection.variant === "multiple";
    return {
      category: meta[0],
      label: meta[1] + " · " + sizeMeta[selection.size].label + " · " + (selection.open === "true" ? "Expanded 展开" : "Closed 收起") + " · " + (selected ? "Selected 已选" : "Empty 空值") + (multiple ? " · " + (selection.tagDisplay === "all" ? "All 全部" : "Collapsed 收起") : ""),
      description: meta[2],
      interaction: "点击、键盘、焦点和 ARIA 均由 canonical binder 负责；每次真实状态提交只触发一次 b2b:cascader-* 公开事件。",
      props: {
        variant: selection.variant,
        size: selection.size,
        placeholder: selection.variant === "searchable" ? "搜索地区" : "请选择地区",
        valueLabel: selected && !multiple ? "亚洲 / 中国 / 华东" : "",
        open: selection.open === "true",
        columns: columnsFor(selection),
        tags: selected && multiple ? ["亚洲 / 中国 / 华东", "亚洲 / 中国 / 华南", "欧洲 / 法国", "美洲 / 美国"] : [],
        tagDisplay: selection.tagDisplay
      },
      parameterKeys: parameterKeys.slice()
    };
  }

  var docsConfig = {
    id: "C-09",
    title: "Cascader 级联选择",
    introduction: "在层级数据中逐级定位并回显路径。Renderer 只做严格参数校验并调用 H.sourceCascader；DOM、样式、五档尺寸、多选标签全部/收起、分支展开、选择、搜索、焦点、ARIA 与公开事件均由 canonical source 所有。",
    categories: [
      { name: "单选", description: "提交一个完整层级路径。" },
      { name: "多选", description: "勾选多个路径并管理标签。" },
      { name: "搜索", description: "通过输入过滤可选路径。" },
      { name: "展开方式", description: "使用 hover 证据切换分支。" }
    ],
    variants: Object.keys(variantMeta).map(function (key) { return { key: key, label: variantMeta[key][1], category: variantMeta[key][0] }; }),
    controlsEyebrow: "四种 contract 变体与关键组合",
    controlsHeading: "切换参数，操作真实 Cascader",
    controlGroups: [
      { key: "variant", label: "变体", options: Object.keys(variantMeta).map(function (value) { return { value: value, label: variantMeta[value][1] }; }) },
      { key: "size", label: "尺寸", options: Object.keys(sizeMeta).map(function (value) { return { value: value, label: sizeMeta[value].label }; }) },
      { key: "open", label: "弹层", options: [{ value: "true", label: "Expanded 展开" }, { value: "false", label: "Closed 收起" }] },
      { key: "value", label: "取值", options: [{ value: "empty", label: "Empty 空值" }, { value: "selected", label: "Selected 已选" }] },
      { key: "tagDisplay", label: "标签", options: [{ value: "all", label: "All 全部" }, { value: "collapsed", label: "Collapsed 收起" }] }
    ],
    initialSelection: { variant: "single", size: "medium", open: "true", value: "selected", tagDisplay: "all" },
    variantCoverage: Object.keys(variantMeta),
    resolveSelection: resolveSelection,
    normalizeSelection: function (selection) {
      if (selection.variant !== "multiple") selection.tagDisplay = "all";
      return selection;
    },
    isSelectionAllowed: function (selection) {
      return selection.tagDisplay !== "collapsed" || selection.variant === "multiple";
    },
    invalidSelectionReason: function () { return "只有多选级联选择可收起已选标签"; },
    syncSelectionFromEvent: function (name, event, selection) {
      if (name === "b2b:cascader-open") selection.open = "true";
      if (name === "b2b:cascader-close") selection.open = "false";
      if (name === "b2b:cascader-change") selection.value = event.detail && event.detail.values && event.detail.values.length ? "selected" : "empty";
      return selection;
    },
    events: ["b2b:cascader-open", "b2b:cascader-close", "b2b:cascader-change"],
    slotSelector: "#cascader-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-09"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-09"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-09"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-09"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-09", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
