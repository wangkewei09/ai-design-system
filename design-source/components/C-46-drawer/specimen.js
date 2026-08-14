(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var drawerSpec = H.drawerSpec;
        return row("使用规则", [
          cell("临时任务 · 保留父窗体", drawerSpec({ title: "Create sub-object", form: true, size: "small" })),
          cell("附加面板 · 控制父窗体", drawerSpec({ title: "Display settings", body: "控制原页面的展示方式。", mode: "push" }))
        ], "抽屉从屏幕侧边滑入；完成后平滑回到原任务") + row("组成要素", [
          cell("1 · 标题", drawerSpec({ title: "Side pull window title", actions: false })),
          cell("2 · 描述（可选）", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", actions: false })),
          cell("3 · 关闭（可选）", drawerSpec({ title: "Close control", actions: false })),
          cell("4 · 内容", drawerSpec({ title: "Content", form: true, actions: false })),
          cell("5 · 容器", drawerSpec({ title: "Container", body: "承载标题、内容和操作。", actions: false })),
          cell("6 · 按钮（可选）", drawerSpec({ title: "Operation area", body: "操作区固定吸底。" }))
        ]) + row("控件类型 · 模态 / 非模态", [
          cell("模态抽屉", drawerSpec({ mode: "overlay", title: "Required form", form: true, primary: "Save" })),
          cell("非模态抽屉", drawerSpec({ mode: "push", title: "Detail information", body: "只展示信息；空白处、关闭或其他操作均可退出。", actions: false }))
        ], "表单或必选操作使用模态；无强制操作、只展示信息时使用非模态") + row("控件类型 · 覆盖型 / 挤压型", [
          cell("覆盖型抽屉", drawerSpec({ mode: "overlay", title: "Filter", form: true })),
          cell("挤压型抽屉", drawerSpec({ mode: "push", title: "Comments", body: "与父内容左右联动并常驻。", actions: false }))
        ], "覆盖型使用 #000 55% 遮罩；挤压型与内容同层级、通常无投影，建议仅用小尺寸") + row("组件结构 · 标题区", [
          cell("基础", drawerSpec({ title: "Side pull window title", actions: false })),
          cell("带标签", drawerSpec({ title: "Side pull window title", tag: true, actions: false })),
          cell("图标 / 文字操作", drawerSpec({ title: "Side pull window title", operations: true, actions: false })),
          cell("辅助信息", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", actions: false })),
          cell("头像", drawerSpec({ title: "Side pull window title", avatar: true, description: "Description text", actions: false })),
          cell("Tabs", drawerSpec({ title: "Side pull window title", tabs: true, actions: false, size: "medium" }))
        ], "标题建议不超过 20 个字符，辅助信息不超过一行；标题操作最多显示 3 个") + row("内容区", [
          cell("标题固定吸顶 / 内容独立滚动 / 操作固定吸底", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", form: true, scroll: true, size: "medium" }))
        ], "内容滚动时标题区与内容区域间距为 0px") + row("操作区", [
          cell("右对齐 · 主操作居右", drawerSpec({ title: "Right aligned", body: "Operation area", align: "right", primary: "Save", secondary: "Cancel" })),
          cell("左对齐 · 主操作居左", drawerSpec({ title: "Left aligned", body: "Operation area", align: "left", primary: "Send to Lark Group", secondary: "Clear" })),
          cell("无操作区", drawerSpec({ title: "Read-only detail", body: "内容区四周使用一致间距。", actions: false }))
        ]) + row("使用场景", [
          cell("覆盖型 · 详情 / 筛选 / 表单", drawerSpec({ mode: "overlay", title: "Target Align Preview", form: true })),
          cell("挤压型 · 评论 / 左右联动", drawerSpec({ mode: "push", title: "Comments", body: "内容常驻页面右侧。", actions: false }))
        ]) + row("通用样式规则 · 抽屉尺寸", [
          cell("Small · 350px", drawerSpec({ size: "small", title: "Small size", description: "350px wide" })),
          cell("Medium · 480px", drawerSpec({ size: "medium", title: "Medium size", description: "480px wide" })),
          cell("Large · 680px", drawerSpec({ size: "large", title: "Large size", description: "680px wide" }))
        ], "高度与窗口等高；Web 内容间距 24px，PC 间距 20px；有操作区时内容与操作区间距为 0") + row("标题尺寸", [
          cell("Web 导航高度 · 56px", drawerSpec({ title: "Side pull window title", description: "14px Regular · N600", actions: false })),
          cell("PC 标题区 · 68px", drawerSpec({ title: "Side pull window title", avatar: true, operations: true, actions: false })),
          cell("标题 / Tag 间距 · 4px", drawerSpec({ title: "Side pull window title", tag: true, actions: false })),
          cell("标题 / Tabs 间距 · 16px", drawerSpec({ title: "Side pull window title", tabs: true, actions: false, size: "medium" }))
        ], "标题区与右侧操作最小间距 40px；图标按钮 20px、最多 3 个；头像 40px、与标题间距 8px") + row("状态说明", [
          cell("操作超过 3 个 · 收入 More", drawerSpec({ title: "Side window title", operations: true, tag: true, actions: false })),
          cell("Tabs 溢出 · Hover More", drawerSpec({ title: "Side window title", tabs: true, actions: false, size: "small" }))
        ], "More 悬停展开菜单；剩余页签从菜单中选择") + row("交互说明", [
          cell("点击打开 / 关闭 · 滑入滑出", '<div class="drawer-interaction-demo"><button class="b2b-button is-primary" type="button" data-demo-drawer-toggle aria-expanded="false">打开抽屉</button><aside class="demo-drawer" aria-hidden="true"><header><strong>Interactive drawer</strong></header><p>抽屉从右侧平滑滑入。</p></aside></div>'),
          cell("操作区内容 · 四周 24px", drawerSpec({ title: "Operation spacing", body: "Content", primary: "Main button", secondary: "Secondary button" }))
        ]);
  }

  var variantOptions = [
    { value: "right", label: "Right", category: "方向型" },
    { value: "left", label: "Left", category: "方向型" },
    { value: "top", label: "Top", category: "方向型" },
    { value: "bottom", label: "Bottom", category: "方向型" },
    { value: "detail", label: "Detail", category: "任务型" },
    { value: "form", label: "Form", category: "任务型" }
  ];
  var parameterKeys = ["variant", "size", "title", "body", "description", "actions", "align", "primary", "secondary"];
  var baseByVariant = {
    right: { title: "项目详情", description: "查看项目基础信息", body: "当前项目包含 24 个组件与 6 个待验收项。" },
    left: { title: "左侧导航抽屉", body: "用于保留主页面上下文的辅助导航。" },
    top: { title: "顶部抽屉", body: "顶部方向使用 canonical 固定高度。" },
    bottom: { title: "底部抽屉", body: "底部方向使用 canonical 固定高度。" },
    detail: { title: "成员详情", description: "成员资料与最近活动", body: "查看成员所属项目、最近操作与协作状态。" },
    form: { title: "编辑项目", description: "修改项目基础信息" }
  };

  function invalidSelectionReason(selection) {
    if (["top", "bottom"].indexOf(selection.variant) >= 0 && selection.size !== "small") return "Top / Bottom 使用 canonical 固定高度，只允许 Small";
    if (selection.footer === "none" && selection.align === "left") return "无操作区时没有可对齐的 Footer";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var base = baseByVariant[selection.variant];
    var actions = selection.footer === "actions";
    var props = {
      variant: selection.variant,
      size: selection.size,
      title: base.title,
      actions: actions
    };
    if (base.description) props.description = selection.content === "long"
      ? base.description + "；这里使用较长辅助信息验证单行省略与标题区稳定性。"
      : base.description;
    if (selection.variant !== "form") props.body = selection.content === "long"
      ? base.body + " 这是一段用于验证内容区换行、滚动边界和父页面上下文保留情况的长业务文案。"
      : base.body;
    if (actions) {
      props.align = selection.align;
      props.primary = selection.variant === "form" ? "保存" : "确认";
      props.secondary = selection.variant === "form" ? "取消" : "返回";
    }
    return {
      category: variantOptions.find(function (item) { return item.value === selection.variant; }).category,
      label: variantOptions.find(function (item) { return item.value === selection.variant; }).label + " · " + selection.size + " · " + (actions ? selection.align + " actions" : "no actions"),
      description: selection.variant === "form"
        ? "Form 复用 canonical 六字段表单与可滚动内容；Header、Footer 和父页面上下文仍由 Drawer factory 创建。"
        : selection.variant === "detail"
          ? "Detail 保留 canonical Avatar、Tag、三项 Header 操作、Tabs 与滚动内容。"
          : "方向由 variant 映射到 canonical stage mode；页面不传 mode、direction、class 或 HTML。",
      interaction: "点击真实关闭按钮后，canonical interaction 先进入 is-dismissing，再隐藏 Drawer，并只桥接一次 b2b:drawer-close；未公开 Escape 或程序化 open。",
      props: props,
      parameterKeys: parameterKeys.filter(function (name) { return Object.prototype.hasOwnProperty.call(props, name); })
    };
  }

  var docsConfig = {
    id: "C-46",
    title: "Drawer 抽屉",
    introduction: "用于在保留父页面上下文时查看详情或完成辅助编辑；Renderer 复用 H.drawerSpec() 的真实 DOM、样式与关闭交互，页面只提供业务文案并监听 b2b:drawer-close。",
    categories: [
      { name: "方向型", description: "Right、Left、Top、Bottom 由 canonical stage mode 决定位置与遮罩，不向调用方公开 mode 或 direction。" },
      { name: "任务型", description: "Detail 组合 Header 信息、Tabs 与滚动内容；Form 使用 canonical 六字段表单与固定操作区。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: item.category }; }),
    controlsEyebrow: "全部变体与真实关闭交互",
    controlsHeading: "按维度选择，操作真实 Drawer",
    controlGroups: [
      { key: "variant", label: "变体", options: variantOptions },
      { key: "size", label: "尺寸", note: "Top / Bottom 仅有固定 Small 几何", options: [{ value: "small", label: "Small · 350px" }, { value: "medium", label: "Medium · 480px" }, { value: "large", label: "Large · 680px" }] },
      { key: "content", label: "内容", options: [{ value: "standard", label: "标准文案" }, { value: "long", label: "长文案" }] },
      { key: "footer", label: "操作区", options: [{ value: "actions", label: "显示操作" }, { value: "none", label: "无操作区" }] },
      { key: "align", label: "操作对齐", options: [{ value: "right", label: "Right" }, { value: "left", label: "Left" }] }
    ],
    initialSelection: { variant: "right", size: "medium", content: "standard", footer: "actions", align: "right" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    events: ["b2b:drawer-close"],
    slotSelector: "#drawer-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-46"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-46"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-46"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-46"]');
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
  D.registerComponent("C-46", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
