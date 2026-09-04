(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var input = H.input;
    var topNavigation = H.topNavigation;
    var breadcrumbSpec = H.breadcrumbSpec;
        return row("应用于页面的场景", [
          cell("页面层级定位", '<div class="breadcrumb-page-context">' + topNavigation({ more: true }) + '<div><aside></aside><main>' + breadcrumbSpec(["Home", "Project", "Current"]) + '<h3>Title</h3></main></div></div>')
        ], "显示当前页面在系统层级结构中的位置，并支持向上返回") + row("应用于穿梭框的场景", [
          cell("组件内部层级定位", '<div class="breadcrumb-transfer-context"><label class="search-shell">' + icon("search") + '<input placeholder="Search" aria-label="搜索"></label>' + breadcrumbSpec(["Contacts", "Project", "Current"], { context: true }) + '<div><ul><li>Li Tian</li><li>Li Mei</li><li>Linda</li></ul><aside>Selected (2)</aside></div></div>')
        ], "组件内导航使用同一面包屑规则，不复制页面全局导航") + row("使用规则", [
          cell("适用", '<ul class="breadcrumb-rule-list"><li>系统具有超过两级的层级结构</li><li>用户需要查看所在位置</li><li>用户需要向上导航</li></ul>'),
          cell("不适用", '<ul class="breadcrumb-rule-list is-avoid"><li>仅有一级的简单页面</li><li>用面包屑替代主导航</li><li>把末级做成可点击链接</li></ul>')
        ], "面包屑是位置辅助，不承担主导航职责") + row("组成要素", [
          cell("文本 / 省略符 / 分割符 / 背景", '<div class="breadcrumb-anatomy">' + breadcrumbSpec(["Home", "Project 1", "Project 2", "Current"], { collapsed: true, open: true }) + '<ol><li>文本：描述该层级的页面名称</li><li>省略符：展示被折叠层级</li><li>分割符：表达层级关系</li><li>背景：承载被隐藏层级</li></ol></div>')
        ], "源图红色标注只用于解释，不进入组件内容") + row("控件类型", [
          cell("类型总览", '<div class="breadcrumb-type-list">' + breadcrumbSpec(["Home"]) + breadcrumbSpec(["Home", "Current"]) + breadcrumbSpec(["Home", "Project", "Current"]) + breadcrumbSpec(["Home", "Project 1", "Project 2", "Current"]) + breadcrumbSpec(["Home", "Project", "Current"], { collapsed: true, open: true }) + "</div>")
        ], "页面内与组件内使用同一视觉体系") + row("类型总览", [
          cell("单层", breadcrumbSpec(["Home"])),
          cell("两层", breadcrumbSpec(["Home", "Current"])),
          cell("三层", breadcrumbSpec(["Home", "Project", "Current"])),
          cell("四层", breadcrumbSpec(["Home", "Project 1", "Project 2", "Current"])),
          cell("折叠历史", breadcrumbSpec(["Home", "Project", "Current"], { collapsed: true, open: true }))
        ], "层级增长时保持根级与当前级稳定，不把面包屑换成 Tabs") + row("属性标签 · 通用样式规则", [
          cell("文本与分隔符", breadcrumbSpec(["Home", "Project", "Current"])),
          cell("折叠背景", breadcrumbSpec(["Home", "Project", "Current"], { collapsed: true, open: true }))
        ], "末级使用主文本色且不可点击；上层使用次要文本色并提供 Hover") + row("属性标签 · 尺寸说明", [
          cell("层级/分隔符间距 4px", '<div class="breadcrumb-measure"><span>4px</span>' + breadcrumbSpec(["Home", "Project", "Current"]) + "</div>"),
          cell("分隔符 16px · 背景内 8×12px", '<div class="breadcrumb-measure"><span>16px / 8px / 12px</span>' + breadcrumbSpec(["Home", "Project", "Current"], { collapsed: true, open: true }) + "</div>")
        ], "尺寸从源图标注读取，不按截图像素缩放猜测") + row("属性标签 · 状态说明", [
          cell("Normal", breadcrumbSpec(["Home", "Current"])),
          cell("Hover", breadcrumbSpec(["Home", "Current"], { hoverIndex: 0 })),
          cell("Press", breadcrumbSpec(["Home", "Current"], { pressedIndex: 0 })),
          cell("Hover More", breadcrumbSpec(["Home", "Project", "Current"], { collapsed: true, open: true }))
        ], "只过渡颜色和背景，不产生位移") + row("属性标签 · 超长处理", [
          cell("自动折叠中间层", '<div class="breadcrumb-overflow-demo is-narrow">' + breadcrumbSpec(["Home", "Project n-4", "Project n-3", "Project n-2", "Project n-1", "Current"], { collapsed: true, history: ["Project n-4", "Project n-3", "Project n-2", "Project n-1"], open: true }) + "</div>"),
          cell("宽容器展开更多历史", '<div class="breadcrumb-overflow-demo is-wide">' + breadcrumbSpec(["Home", "Project n-4", "Project n-3", "Project n-2", "Project n-1", "Current"], { collapsed: true, history: ["Project n-4", "Project n-3", "Project n-2", "Project n-1"], open: true }) + "</div>"),
          cell("单层长字段省略 + Tooltip", breadcrumbSpec(["Home", "Copywriting beyond beyond beyond beyond beyond", "Project", "Current"], { long: true, longIndex: 1 }))
        ], "折叠层级随容器宽度自适应；单层级长字段保留完整 title/Tooltip");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "single-level", label: "单层", category: "基础层级" },
    { value: "two-level", label: "两层", category: "基础层级" },
    { value: "three-level", label: "三层", category: "基础层级" },
    { value: "four-level", label: "四层", category: "基础层级" },
    { value: "collapsed-history", label: "折叠历史", category: "超长路径" },
    { value: "component-context", label: "组件内路径", category: "组件内导航" }
  ];
  var typeOptions = variantOptions.filter(function (item) { return item.value !== "component-context"; });
  var baseItems = {
    "single-level": ["工作台"],
    "two-level": ["工作台", "项目管理"],
    "three-level": ["工作台", "项目管理", "设计系统"],
    "four-level": ["工作台", "项目管理", "设计系统", "组件详情"],
    "collapsed-history": ["工作台", "项目管理", "设计系统", "组件规范", "面包屑"],
    "component-context": ["组件库", "导航组件", "面包屑"]
  };

  function selectedVariant(selection) {
    return selection.scene === "component" ? "component-context" : selection.type;
  }

  function invalidSelectionReason(selection) {
    var variant = selectedVariant(selection);
    if (selection.open === "open" && variant !== "collapsed-history") return "只有折叠历史类型具有可展开的历史层级";
    if (selection.content === "long" && ["single-level", "two-level", "collapsed-history"].indexOf(variant) >= 0) return "长字段 Tooltip 需要至少一个非根、非末级的可点击层级";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function normalizeSelection(selection, changedKey) {
    if (["type", "scene", "content"].indexOf(changedKey) >= 0) {
      delete selection.overrideVariant;
      delete selection.itemsOverride;
    }
    if (changedKey === "scene" && selection.scene === "component") selection.type = "three-level";
    if (changedKey === "type" && selection.type !== "three-level") selection.scene = "page";
    return selection;
  }

  function resolveSelection(selection) {
    var reason = invalidSelectionReason(selection);
    if (reason) throw new Error(reason);
    var variant = selectedVariant(selection);
    var items = baseItems[variant].slice();
    if (selection.overrideVariant === variant && Array.isArray(selection.itemsOverride)) items = selection.itemsOverride.slice();
    var longLabelIndex = null;
    if (selection.content === "long") {
      items[1] = "企业级设计系统与组件规范文档";
      longLabelIndex = 1;
    }
    var option = variantOptions.find(function (item) { return item.value === variant; });
    var open = variant === "collapsed-history" && selection.open === "open";
    return {
      category: option.category,
      label: (variant === "component-context" ? "组件内路径 · 三层场景" : option.label) + (open ? " · 已展开" : "") + (longLabelIndex !== null ? " · 长字段" : ""),
      description: variant === "collapsed-history"
        ? "保留根级、靠近当前页的层级与当前页，中间层通过源码历史菜单展示。"
        : variant === "component-context"
          ? "组件内路径是使用场景而非独立视觉类型；保留 component-context 仅用于既有 API 兼容和源码场景标记。"
          : "按真实层级数量呈现祖先链接、16px 分隔符与不可点击的当前页。",
      interaction: variant === "collapsed-history"
        ? "点击省略符或按 ArrowDown 打开历史；方向键、Home / End 移动，Escape 关闭并恢复焦点。"
        : "点击祖先层级触发一次 b2b:breadcrumb-navigate；Hover / Press / Focus 请直接操作真实链接。",
      props: {
        variant: variant,
        items: items,
        open: open,
        longLabelIndex: longLabelIndex
      },
      parameterKeys: ["variant", "items", "open", "longLabelIndex"]
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (name === "b2b:breadcrumb-history-toggle") {
      selection.open = event.detail && event.detail.open ? "open" : "closed";
      return selection;
    }
    if (name === "b2b:breadcrumb-navigate" && event.detail && Array.isArray(event.detail.items)) {
      selection.type = event.detail.variant === "component-context" ? "three-level" : event.detail.variant;
      selection.scene = event.detail.variant === "component-context" ? "component" : "page";
      selection.open = "closed";
      selection.content = "standard";
      selection.overrideVariant = event.detail.variant;
      selection.itemsOverride = event.detail.items.slice();
      return selection;
    }
    return null;
  }

  var docsConfig = {
    id: "C-13",
    title: "Breadcrumb 面包屑",
    introduction: "显示当前位置并支持向上返回。层级数量与折叠历史是可见类型；组件内路径是复用同一视觉和交互的使用场景，component-context 继续作为兼容 API 标记保留。",
    categories: [
      { name: "基础层级", description: "单层至四层路径；末级始终是不可点击的当前页。" },
      { name: "超长路径", description: "中间层折叠到历史菜单，长字段使用源码 Tooltip 保留完整内容。" },
      { name: "组件内导航", description: "穿梭框等组件内部沿用同一面包屑规则；这是场景示例，不是额外视觉类型。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: item.category };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Breadcrumb",
    controlGroups: [
      { key: "type", label: "类型", options: typeOptions.map(function (item) { return { value: item.value, label: item.label }; }) },
      { key: "scene", label: "使用场景", options: [
        { value: "page", label: "页面路径", description: "按所选层级类型渲染页面位置" },
        { value: "component", label: "组件内路径", description: "三层场景示例；视觉与交互不新增分支" }
      ] },
      { key: "open", label: "历史菜单", options: [{ value: "closed", label: "收起" }, { value: "open", label: "展开" }] },
      { key: "content", label: "字段长度", note: "Hover / Focus 长字段以查看完整 Tooltip", options: [{ value: "standard", label: "标准字段" }, { value: "long", label: "长字段" }] }
    ],
    initialSelection: { type: "three-level", scene: "page", open: "closed", content: "standard" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    normalizeSelection: normalizeSelection,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:breadcrumb-navigate", "b2b:breadcrumb-history-toggle"],
    slotSelector: "#breadcrumb-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-13"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-13"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-13"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-13"]');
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
  D.registerComponent("C-13", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
