(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function personAvatar(kind, label) {
    return H.avatarSpec({
      as: "span",
      icon: "person",
      size: 28,
      label: label,
      className: "tree-person-avatar is-" + kind
    });
  }

  function peopleCheckbox(options) {
    var attrs = options.checked ? " checked" : "";
    if (options.indeterminate) attrs += " data-indeterminate";
    return '<input class="tree-people-check-input" type="checkbox" data-tree-people-check value="' + options.value + '"' +
      (options.person ? ' data-tree-person="true"' : "") +
      (options.display ? ' data-display="' + options.display + '"' : "") +
      (options.avatar ? ' data-avatar="' + options.avatar + '"' : "") + attrs + ">" +
      '<span class="tree-people-checkbox" aria-hidden="true"></span>';
  }

  function peopleRow(options) {
    var toggle = options.children
      ? '<button class="tree-people-toggle tree-custom-expand" type="button" data-tree-people-toggle aria-expanded="' + String(options.expanded !== false) + '" aria-label="' + (options.expanded === false ? "展开 " : "折叠 ") + options.label + '"><span class="tree-triangle" aria-hidden="true"></span></button>'
      : '<span class="tree-people-toggle tree-custom-expand is-placeholder" aria-hidden="true"></span>';
    var avatar = options.person
      ? personAvatar(options.avatar, options.label)
      : personAvatar("department", options.label);
    return '<div class="tree-people-node' + (options.children ? " is-branch" : " is-person") + (options.expanded === false ? "" : " is-expanded") + '" data-tree-people-node data-label="' + (options.label + " " + (options.value || "")).toLowerCase() + '">' +
      '<div class="tree-people-row">' + toggle +
      '<label class="tree-people-check-label">' +
      peopleCheckbox({
        value: options.value || options.label,
        checked: options.checked,
        indeterminate: options.indeterminate,
        person: options.person,
        display: options.label,
        avatar: options.avatar
      }) +
      avatar + '<span class="tree-people-name">' + options.label + "</span></label></div>" +
      (options.children ? '<div class="tree-people-children">' + options.children + "</div>" : "") +
      "</div>";
  }

  function selectedPerson(value, avatar) {
    return '<div class="tree-people-selected-item" data-tree-people-selected data-value="' + value + '">' +
      personAvatar(avatar, value) +
      '<span>Character Name</span><button type="button" data-tree-people-remove aria-label="移除 ' + value + '">' + H.icon("close") + "</button></div>";
  }

  function peopleTreeSpec() {
    var people =
      peopleRow({ label: "Character Name", value: "Maya Chen", avatar: "maya", person: true, checked: true }) +
      peopleRow({ label: "Character Name", value: "Omar Reed", avatar: "omar", person: true, checked: true }) +
      peopleRow({ label: "Character Name", value: "Nina Park", avatar: "nina", person: true, checked: true }) +
      peopleRow({ label: "Character Name", value: "Leo Wong", avatar: "leo", person: true });
    var innerDepartment = peopleRow({
      label: "Department name",
      value: "Product Design",
      expanded: true,
      indeterminate: true,
      children: people
    });
    var tree =
      peopleRow({
        label: "Department name",
        value: "Customer Success",
        expanded: false,
        children: peopleRow({ label: "Character Name", value: "Ava Lin", avatar: "ava", person: true })
      }) +
      peopleRow({
        label: "Department name",
        value: "Product",
        expanded: true,
        indeterminate: true,
        children: innerDepartment
      });
    return '<div class="tree-people-demo" data-tree-people>' +
      '<section class="tree-people-browser" aria-label="部门与成员">' +
      '<label class="tree-people-search">' + H.icon("search") + '<input type="search" data-tree-people-search placeholder="Search employee name" aria-label="搜索成员"><button type="button" data-tree-people-search-clear aria-label="清空搜索">' + H.icon("cancel") + "</button></label>" +
      '<div class="tree-people-tree" role="tree">' + tree + '<p class="tree-people-empty" data-tree-people-empty hidden>未找到成员</p></div></section>' +
      '<aside class="tree-people-selected-panel" aria-label="已选成员"><header><strong>Selected (<span data-tree-people-count>3</span>)</strong><button type="button" data-tree-people-clear>Empty</button></header>' +
      '<div class="tree-people-selected-list" data-tree-people-selected-list>' +
      selectedPerson("Maya Chen", "maya") + selectedPerson("Omar Reed", "omar") + selectedPerson("Nina Park", "nina") +
      "</div></aside></div>";
  }

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var sourceTreeSelect = H.sourceTreeSelect;
    var sourceNavigationTree = H.sourceNavigationTree;
        return row("使用规则", [
          cell("多级关系数据 · 单选或多选", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "activated" }))
        ], "适用于公司层级、学科系统和分类目录等多级关系") + row("组成要素", [
          cell("箭头 / 文本 / 复选框（勾选型）", '<div class="tree-anatomy">' + sourceTreeSelect({ selected: ["Level III 2-1-2"], checkable: true, state: "activated" }) + '<ol><li>箭头</li><li>文本</li><li>复选框</li></ol></div>')
        ], "箭头只负责展开折叠；文本负责选择；勾选型通过复选框表达父子关系") + row("控件类型 · 类型总览", [
          cell("基础树选择", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "activated" })),
          cell("勾选型树选择", sourceTreeSelect({ selected: ["Level I 2", "Level II 2-1", "Level III 2-1-1", "Level III 2-1-2", "Level III 2-1-3"], checkable: true, state: "activated" }))
        ], "基础型的父子选项可独立；勾选型父子选择联动") + row("基础树选择 · 导航", [
          cell("多级结构导航", sourceNavigationTree())
        ], "用于明确展示当前位置并快速移动到其他层级") + row("基础树选择 · 单选", [
          cell("选择一项", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "second-activated" }))
        ], "父级是否可选由内容决定；选择后回显当前项") + row("基础树选择 · 多选", [
          cell("父子项可独立选择", sourceTreeSelect({ selected: ["Level I 1", "Level III 2-1-2"], multiple: true, state: "second-activated" }))
        ], "父项不自动代表全部子项，允许父子同时作为独立结果") + row("基础树选择 · 通用样式规则", [
          cell("240—600px 触发器 / 420px 面板 / 256px 推荐高", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "activated" }))
        ], "多选触发器最高 188px；面板超高后滚动，文本超长优先扩展面板宽度") + row("基础树选择 · 导航状态", [
          cell("Default", sourceTreeSelect({ state: "normal", open: true })),
          cell("Hover", sourceTreeSelect({ state: "hover-list", open: true })),
          cell("Selected", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "second-activated" }))
        ], "导航中 Hover 与 Selected 清晰区分") + row("基础树选择 · 单选状态", [
          cell("Normal", sourceTreeSelect({ state: "normal", open: false })),
          cell("Hover Input", sourceTreeSelect({ state: "hover-input", open: false })),
          cell("Complete", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "normal", open: false })),
          cell("Disabled", sourceTreeSelect({ state: "disabled", open: false })),
          cell("Readonly", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "readonly", open: false })),
          cell("Activated", sourceTreeSelect({ state: "activated" })),
          cell("Search", sourceTreeSelect({ selected: ["Level III 2-1-2"], state: "search" })),
          cell("Loading", sourceTreeSelect({ state: "loading" })),
          cell("Search no results", sourceTreeSelect({ state: "no-result" }))
        ], "输入、面板、加载与无结果状态均来自源图") + row("基础树选择 · 多选状态", [
          cell("Normal", sourceTreeSelect({ multiple: true, state: "normal", open: false })),
          cell("Complete", sourceTreeSelect({ selected: ["Level I 1", "Level III 2-1-1", "Level III 2-1-2", "Level III 2-1-3", "Level III 2-2-1"], multiple: true, state: "normal", open: false })),
          cell("Activated", sourceTreeSelect({ multiple: true, state: "activated" })),
          cell("Search", sourceTreeSelect({ selected: ["Level III 2-1-2"], multiple: true, state: "search" })),
          cell("Loading", sourceTreeSelect({ multiple: true, state: "loading" })),
          cell("Search no results", sourceTreeSelect({ multiple: true, state: "no-result" }))
        ], "多选使用标签回显，超出数量折叠但不丢失完整结果") + row("勾选型树选择 · 使用场景", [
          cell("父项选择自动包含全部子项", sourceTreeSelect({ selected: ["Level II 2-1", "Level III 2-1-1", "Level III 2-1-2", "Level III 2-1-3"], checkable: true, state: "activated" }))
        ], "部分子项选中时父项进入部分选中；适合部门与人员等集合关系") + row("勾选型树选择 · 展示示例", [
          cell("部门 / 人员选择", peopleTreeSpec())
        ], "搜索与已选结果可并列呈现，已选项支持移除") + row("勾选型树选择 · 状态说明", [
          cell("Normal / Complete / Activated / Search / Loading / No result", '<div class="tree-state-stack">' + sourceTreeSelect({ checkable: true, state: "normal", open: false }) + sourceTreeSelect({ selected: ["Level III 2-1-2"], checkable: true, state: "normal", open: false }) + sourceTreeSelect({ checkable: true, state: "activated" }) + sourceTreeSelect({ checkable: true, state: "loading" }) + sourceTreeSelect({ checkable: true, state: "no-result" }) + "</div>")
        ], "点击父项自动展开下层；二次激活后定位并展开到选中层级");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var docsNodes = [
    { label: "Asia", expanded: true, children: [
      { label: "China", expanded: true, children: [{ label: "Shanghai" }, { label: "Shenzhen" }] },
      { label: "Japan", children: [{ label: "Tokyo" }] }
    ] },
    { label: "Europe", expanded: true, children: [
      { label: "France", expanded: true, children: [{ label: "Paris" }, { label: "Lyon" }] },
      { label: "Germany", children: [{ label: "Berlin" }] }
    ] }
  ];
  var stateLabels = {
    normal: "Normal",
    disabled: "Disabled",
    readonly: "Readonly",
    loading: "Loading",
    "no-result": "No result"
  };

  function normalizeSelection(selection, changedKey) {
    if (selection.variant === "基础树选择-导航") {
      selection.state = "normal";
      selection.open = "true";
      selection.query = "empty";
      if (selection.selection === "two") selection.selection = "shanghai";
      return selection;
    }
    if (selection.variant === "基础树选择-单选" && selection.selection === "two") selection.selection = "shanghai";
    if (selection.state === "disabled" || selection.state === "readonly") selection.open = "false";
    if (selection.state === "loading" || selection.state === "no-result") {
      selection.open = "true";
      selection.query = "empty";
    }
    if (changedKey === "query" && selection.query !== "empty") {
      selection.state = "normal";
      selection.open = "true";
    }
    return selection;
  }

  function isSelectionAllowed(selection) {
    if (selection.variant === "基础树选择-导航") {
      return selection.state === "normal" && selection.open === "true" && selection.query === "empty" && selection.selection !== "two";
    }
    if (selection.variant === "基础树选择-单选" && selection.selection === "two") return false;
    if ((selection.state === "disabled" || selection.state === "readonly") && selection.open !== "false") return false;
    if ((selection.state === "loading" || selection.state === "no-result") && (selection.open !== "true" || selection.query !== "empty")) return false;
    return true;
  }

  function invalidSelectionReason(selection) {
    if (selection.variant === "基础树选择-导航") return "导航型持续展开，只支持 normal、空查询和最多一个选中项";
    if (selection.variant === "基础树选择-单选" && selection.selection === "two") return "单选型最多返回一个节点";
    if (selection.state === "disabled" || selection.state === "readonly") return "Disabled / Readonly 必须关闭弹层";
    if (selection.state === "loading" || selection.state === "no-result") return "反馈态必须展开弹层且不接受查询词";
    return "该组合不在公开 Contract 中";
  }

  function selectedValues(value) {
    if (value === "shanghai") return ["Shanghai"];
    if (value === "two") return ["Shanghai", "Paris"];
    return [];
  }

  function resolveSelection(selection) {
    var locked = selection.state === "disabled" || selection.state === "readonly";
    var feedback = selection.state === "loading" || selection.state === "no-result";
    var selected = selectedValues(selection.selection);
    return {
      category: selection.variant === "勾选型树选择" ? "集合层级选择" : "基础层级选择",
      label: selection.variant + " · " + stateLabels[selection.state],
      description: "使用调用方节点数据展示 Asia / Europe 三级目录；当前选中 " + (selected.length ? selected.join("、") : "空") + "。导航、单选、多选与勾选型均由 canonical source factory 输出。",
      interaction: locked
        ? "当前受控状态不响应选择与展开操作。"
        : feedback
          ? "反馈态展示加载或空结果，切回 Normal 后可继续搜索、展开与选择。"
          : "点击或键盘操作真实节点；公开事件分别报告开合、选择、展开与搜索，事件后代码和参数同步。",
      props: {
        variant: selection.variant,
        state: selection.state,
        open: selection.open === "true",
        nodes: docsNodes,
        selected: selected,
        query: selection.query === "shang" ? "Shang" : "",
        label: "区域层级"
      },
      parameterKeys: ["variant", "state", "open", "nodes", "selected", "query", "label"]
    };
  }

  var docsConfig = {
    id: "C-28",
    title: "Tree Select 树选择",
    introduction: "用于从层级数据中导航或选择节点。Renderer 只把公开 props 映射到 H.sourceNavigationTree() / H.sourceTreeSelect()，共享 interaction 负责 DOM 状态、键盘、焦点与 ARIA。",
    categories: [
      { name: "基础层级选择", description: "导航、单选与多选保留相同层级语义，并按场景限制选择数量。" },
      { name: "集合层级选择", description: "勾选型表达父子集合关系，父子勾选状态由 canonical interaction 联动。" }
    ],
    variants: [
      { key: "navigation", label: "基础树选择-导航", category: "基础层级选择" },
      { key: "single", label: "基础树选择-单选", category: "基础层级选择" },
      { key: "multiple", label: "基础树选择-多选", category: "基础层级选择" },
      { key: "checkable", label: "勾选型树选择", category: "集合层级选择" }
    ],
    controlsEyebrow: "全部合法变体与交互",
    controlsHeading: "组合类型、受控状态、开合、选择和查询",
    controlGroups: [
      { key: "variant", label: "类型", options: [
        { value: "基础树选择-导航", label: "导航" },
        { value: "基础树选择-单选", label: "单选" },
        { value: "基础树选择-多选", label: "多选" },
        { value: "勾选型树选择", label: "勾选型" }
      ] },
      { key: "state", label: "状态", note: "Hover / Focus 由真实操作到达", options: [
        { value: "normal", label: "Normal" },
        { value: "disabled", label: "Disabled" },
        { value: "readonly", label: "Readonly" },
        { value: "loading", label: "Loading" },
        { value: "no-result", label: "No result" }
      ] },
      { key: "open", label: "弹层", options: [{ value: "false", label: "Closed" }, { value: "true", label: "Open" }] },
      { key: "selection", label: "选择", options: [
        { value: "none", label: "Empty" },
        { value: "shanghai", label: "Shanghai" },
        { value: "two", label: "Shanghai + Paris" }
      ] },
      { key: "query", label: "查询", options: [{ value: "empty", label: "Empty" }, { value: "shang", label: "Shang" }] }
    ],
    initialSelection: { variant: "勾选型树选择", state: "normal", open: "false", selection: "none", query: "empty" },
    variantCoverage: ["基础树选择-导航", "基础树选择-单选", "基础树选择-多选", "勾选型树选择"],
    normalizeSelection: normalizeSelection,
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function syncSelectionFromEvent(name, event, selection) {
      var detail = event.detail || {};
      if (name === "b2b:tree-open" || name === "b2b:tree-close") selection.open = detail.open ? "true" : "false";
      if (name === "b2b:tree-change") {
        selection.selection = detail.values && detail.values.length > 1 ? "two" : detail.values && detail.values.length ? "shanghai" : "none";
      }
      if (name === "b2b:tree-search") selection.query = detail.query ? "shang" : "empty";
      return normalizeSelection(selection, name);
    },
    events: ["b2b:tree-open", "b2b:tree-close", "b2b:tree-change", "b2b:tree-expand", "b2b:tree-search"],
    slotSelector: "#tree-select-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-28"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-28"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-28"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-28"]');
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
  D.registerComponent("C-28", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
