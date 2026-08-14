(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var checkboxOption = H.checkboxOption;
    var actionDropdown = H.actionDropdown;
    var loadingSpin = H.loadingSpin;
    var tableFilterDropdown = H.tableFilterDropdown;
    var tableSortButton = H.tableSortButton;
    var tableDemo = H.tableDemo;
    var sourceTableSpec = H.sourceTableSpec;
        return row("使用规则", [cell("大量数据的展示、排序、搜索、分页和操作", tableDemo(), "is-wide")], "表格用于结构化分类展示，不将可比较记录转换为卡片墙") + row("组成要素", [
          cell("操作区 / 表头 / 内容单元格 / 分页 / 批量操作栏", '<div class="table-anatomy">' + tableDemo() + '<ol><li>操作区</li><li>表头</li><li>内容单元格</li><li>分页</li><li>批量操作栏</li></ol></div>', "is-wide")
        ], "勾选列最左、操作列最右；行操作不超过 3 个，更多操作收进 …") + row("控件类型 · 基础表格", [
          cell("默认无边界、无条纹", sourceTableSpec({ more: true }), "is-wide")
        ]) + row("控件类型 · 多级表头表格", [
          cell("有边界和底色的多级表头", sourceTableSpec({ groupedHead: true, bordered: true }), "is-wide")
        ], "表头下有层级时表头居中，内容单元格保持清晰") + row("控件类型 · 树形表格", [
          cell("主要列按树结构组织", sourceTableSpec({ tree: true, expand: true }), "is-wide")
        ], "展开图标所在单元格整格为热区") + row("控件类型 · 分组 / 嵌套 / 数值型", [
          cell("分组表格", sourceTableSpec({ rows: ["Group 1", "Item 1", "Item 2"], tree: true }), "is-wide"),
          cell("嵌套表格", sourceTableSpec({ nested: true, more: true }), "is-wide"),
          cell("数值左对齐", sourceTableSpec({ summary: true }), "is-wide")
        ]) + row("交互说明 · 升降序与表头热区", [
          cell("Sort · 默认 / 升序 / 降序", '<div class="table-head-state"><span aria-sort="none">' + tableSortButton("日期", "date") + '</span><span aria-sort="ascending">' + tableSortButton("日期", "date") + '</span><span aria-sort="descending">' + tableSortButton("日期", "date") + "</span></div>"),
          cell("Info / Checkbox / Dropdown", '<div class="table-head-state">' + button("Title", "is-text", 'type="button" data-component-reference="C-03"', "info") + checkboxOption("Check", "unchecked", { dynamic: true, rootAttrs: 'data-component-reference="C-11"' }) + tableFilterDropdown("Filter", "state", ["Done", "In progress", "Terminated"]) + actionDropdown(button("", "is-icon is-subtle", 'type="button" data-popup-trigger data-component-reference="C-04" aria-haspopup="menu" aria-expanded="false" aria-label="更多操作"', "more_horiz"), ["编辑", "复制", "删除"], "table-action-dropdown", false) + "</div>")
        ], "只读表头仅 Default；可交互文本 B500，图标 N600") + row("交互说明 · 拖动调整表格顺序", [
          cell("行拖拽", '<div class="table-drag-list" data-table-drag-list>' + ["Jimmy","Maya","Nita Khatri"].map(function (name) { return '<div draggable="true" data-table-drag-row>' + icon("drag_indicator") + '<span>' + name + "</span></div>"; }).join("") + "</div>")
        ]) + row("交互说明 · 单行与批量操作", [
          cell("单行操作最多 3 个", sourceTableSpec({ more: true }), "is-wide"),
          cell("勾选后底部浮出批量栏", tableDemo(), "is-wide")
        ], "批量操作栏距表格或分页 24px") + row("交互说明 · 总结行", [
          cell("Total", sourceTableSpec({ summary: true }), "is-wide")
        ]) + row("加载", [
          cell("初始化加载 · 距表头 80px", '<div class="table-loading-stage">' + loadingSpin({ text: "Loading", layout: "vertical" }) + "</div>"),
          cell("刷新加载 · N00 60% 遮罩 / 24px Spin", '<div class="table-refresh-stage">' + sourceTableSpec({}) + "<div>" + loadingSpin({ text: false, size: "medium" }) + "</div></div>", "is-wide"),
          cell("分步加载 · 底部 16px", '<div class="table-step-load">' + sourceTableSpec({}) + button("Loading more", "is-text", 'type="button" data-component-reference="C-03"', "progress_activity") + "</div>", "is-wide")
        ]) + row("通用样式规则 · 表头状态", [
          cell("No bg Default", sourceTableSpec({}), "is-wide"),
          cell("Base color Default", sourceTableSpec({ bordered: true }), "is-wide"),
          cell("Hover / Press / Select", sourceTableSpec({ selected: true }), "is-wide")
        ], "标题 14px Medium / 22px；同一产品相同模块使用同一边界、条纹和尺寸") + row("通用样式规则 · 行密度", [
          cell("紧凑型 · 8px padding / 36px", sourceTableSpec({ density: "compact" }), "is-wide"),
          cell("基础 · 12px padding / 44px", sourceTableSpec({ density: "standard" }), "is-wide"),
          cell("宽松型 · 16px padding", sourceTableSpec({ density: "comfortable" }), "is-wide")
        ]) + row("长文本缺省规则", [
          cell("推荐 · 内容省略，表头稳定", '<div class="table-truncate-demo">' + sourceTableSpec({ rows: ["The name of the universe company is very long", "Galaxy sector", "Asteroid Department"] }) + "</div>", "is-wide"),
          cell("Tooltip 展示完整内容", '<span class="table-truncated" title="The complete long organization name">The complete long organization…</span>')
        ]) + row("响应式 · 固定列与列宽", [
          cell("勾选列 40 / 展开列 28 / 左右吸附列固定", '<div class="table-responsive-demo">' + sourceTableSpec({ tree: true, expand: true, more: true, fixedColumns: true }) + "</div>", "is-wide"),
          cell("其它列左右 12px，按比例伸缩", sourceTableSpec({}), "is-wide"),
          cell("列少时添加空数据列填充剩余宽度", '<div class="source-table-spec"><table><thead><tr><th>Personnel</th><th>Quantity</th><th class="is-empty-column"></th></tr></thead><tbody><tr><td>Monday</td><td>10,000</td><td></td></tr></tbody></table></div>', "is-wide")
        ]) + row("嵌套内容与对齐规则", [
          cell("嵌套内容与展开列后第一列左对齐", sourceTableSpec({ expand: true }), "is-wide"),
          cell("文本/时间/标签/状态/操作左对齐", sourceTableSpec({}), "is-wide"),
          cell("金额/百分比左对齐", sourceTableSpec({ summary: true }), "is-wide")
        ], "基础/紧凑/宽松嵌套内容的上下间距分别为 12/16、8/12、16/20px") + row("位置说明", [
          cell("标题在卡片外 · 左操作 / 右筛选 / 右下分页", tableDemo(), "is-wide"),
          cell("标题在卡片内 · 操作与筛选均在右上", '<div class="table-card-layout"><header><strong>Table title</strong><span>' + button("新增", "is-primary") + button("筛选") + '</span></header>' + sourceTableSpec({}) + "</div>", "is-wide")
        ]) + row("系统状态", [
          cell("Loading", '<div class="table-state"><div class="skeleton"><span></span><span></span><span></span></div></div>'),
          cell("Empty", '<div class="table-state">' + icon("inbox", "is-24") + '<strong>暂无记录</strong></div>'),
          cell("Error", '<div class="table-state is-error">' + icon("error", "is-24") + '<strong>加载失败</strong>' + button("重试") + "</div>")
        ]);
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variants = [
    { value: "basic", label: "Basic", category: "基础浏览" },
    { value: "selection", label: "Selection", category: "基础浏览" },
    { value: "fixed", label: "Fixed columns", category: "结构与层级" },
    { value: "tree", label: "Tree", category: "结构与层级" },
    { value: "grouped", label: "Grouped head", category: "结构与层级" },
    { value: "editable", label: "Editable actions", category: "管理入口" }
  ];
  var variantDescriptions = {
    basic: "基础对比表格，提供勾选、表头筛选、数值排序与行操作。",
    selection: "带搜索、批量选择、分页与批量操作栏的管理表格。",
    fixed: "在容器内保留水平滚动，并固定左侧控制/主列与右侧操作列。",
    tree: "通过实心三角展开符组织父子行，收起父项时子行同步隐藏。",
    grouped: "用 rowspan / colspan 组织两级表头，正文与总结行共享列结构。",
    editable: "在管理表格工具栏暴露新增与批量编辑入口；不伪造 canonical source 未提供的单元格内编辑。"
  };
  var managementVariants = ["selection", "editable"];
  var parameterOrder = ["variant", "density", "columns", "rows", "pagination", "primaryLabel", "secondaryLabel", "searchPlaceholder", "searchLabel", "ariaLabel"];

  var processColumns = [
    { key: "name", label: "流程名称", type: "text", sortable: false, truncate: true },
    { key: "category", label: "类别", type: "text", sortable: false, truncate: true },
    { key: "status", label: "状态", type: "status", sortable: false, truncate: false },
    { key: "assignee", label: "经办人员", type: "text", sortable: false, truncate: true },
    { key: "startedAt", label: "启动时间", type: "datetime", sortable: true, truncate: false },
    { key: "stage", label: "目前环节", type: "text", sortable: false, truncate: true },
    { key: "actions", label: "操作", type: "actions", sortable: false, truncate: false }
  ];

  function processCell(columnKey, value, extra) {
    return Object.assign({ columnKey: columnKey, text: value }, extra || {});
  }

  var processRows = [
    { id: "process-717", label: "717测试", checked: false, cells: [processCell("name", "717测试"), processCell("category", "法务"), processCell("status", "进行中", { tone: "blue", icon: "progress_activity" }), processCell("assignee", "审批意见/同广东科技有限公司-产品技术中心-产品部-周彩霞"), processCell("startedAt", "2026-07-17 16:53:54", { sortValue: "2026-07-17T16:53:54" }), processCell("stage", "审批意见"), { columnKey: "actions", actions: [{ id: "remind", label: "催办", tone: "default", disabled: false }, { id: "withdraw", label: "撤回", tone: "default", disabled: false }, { id: "cancel", label: "取消", tone: "danger", disabled: false }] }] },
    { id: "process-0528", label: "0528", checked: false, cells: [processCell("name", "0528"), processCell("category", "人事类"), processCell("status", "进行中", { tone: "blue", icon: "progress_activity" }), processCell("assignee", "任务环节/同广东科技有限公司-产品部-周彩霞"), processCell("startedAt", "2026-07-17 16:51:10", { sortValue: "2026-07-17T16:51:10" }), processCell("stage", "任务环节"), { columnKey: "actions", actions: [{ id: "withdraw", label: "撤回", tone: "default", disabled: false }, { id: "cancel", label: "取消", tone: "danger", disabled: false }] }] },
    { id: "process-400", label: "400抽线处理流程", checked: false, cells: [processCell("name", "400抽线处理流程"), processCell("category", "demo"), processCell("status", "已完成", { tone: "green", icon: "check" }), processCell("assignee", "暂无目前环节"), processCell("startedAt", "2026-07-15 14:47:48", { sortValue: "2026-07-15T14:47:48" }), processCell("stage", "暂无目前环节"), { columnKey: "actions", actions: [] }] }
  ];

  function invalidSelectionReason(selection) {
    if (selection.content === "business" && selection.variant !== "basic") return "调用方结构化 columns/rows 当前仅适用 Basic；其他结构变体保留 canonical 数据";
    if (selection.pagination === "internal" && selection.content !== "business") return "C-40 内部分页必须与调用方 columns/rows 一起使用；否则由外部 C-15 唯一拥有";
    if (selection.labels === "business" && managementVariants.indexOf(selection.variant) < 0) return "工具栏与搜索文案只适用于 Selection / Editable";
    return "";
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var definition = variants.find(function (item) { return item.value === selection.variant; });
    var props = {
      variant: selection.variant,
      density: selection.density,
      ariaLabel: "项目交付记录"
    };
    props.pagination = selection.pagination === "internal" ? { ownership: "internal", total: 53, current: 1, pageSize: 30 } : { ownership: "external" };
    if (selection.content === "business") { props.columns = processColumns; props.rows = processRows; }
    if (managementVariants.indexOf(selection.variant) >= 0) {
      props.primaryLabel = selection.labels === "business" ? "新增交付" : (selection.variant === "editable" ? "新增记录" : "新增");
      props.secondaryLabel = selection.labels === "business" ? "批量分派" : (selection.variant === "editable" ? "批量编辑" : "批量操作");
      props.searchPlaceholder = selection.labels === "business" ? "搜索项目、成员或状态" : "搜索";
      props.searchLabel = selection.labels === "business" ? "搜索交付记录" : "搜索记录";
    }
    var densityLabel = { compact: "Compact · 36px", standard: "Standard · 44px", comfortable: "Comfortable · 52px" }[selection.density];
    var contentLabel = { standard: "Canonical data", business: "Caller-owned 7-column data" }[selection.content];
    var interaction = selection.variant === "tree"
      ? "点击或使用 Enter / Space 收起父行，核对 aria-expanded 与子行可见性。"
      : "使用鼠标或 Enter / Space 操作排序、勾选和弹层；弹层支持 ArrowUp / ArrowDown / Escape 与焦点恢复。";
    return {
      category: definition.category,
      label: definition.label + " · " + densityLabel + " · " + contentLabel,
      description: variantDescriptions[selection.variant] + " Hover / Focus / Sorted / Filtered / Selected 状态通过真实操作到达，不作为 props。",
      interaction: interaction,
      props: props,
      parameterKeys: parameterOrder.filter(function (name) {
        if (name === "variant" || name === "density" || name === "pagination" || name === "ariaLabel") return true;
        if (name === "columns" || name === "rows") return selection.content === "business";
        return managementVariants.indexOf(selection.variant) >= 0;
      })
    };
  }

  var docsConfig = {
    id: "C-40",
    title: "Data Table 数据表格",
    introduction: "用于展示可比较记录，并通过 canonical source 提供排序、筛选、选择、层级展开、固定列与分页。Renderer 负责 DOM、密度、弹层、键盘、焦点、ARIA 和 b2b:table-* 事件。",
    categories: [
      { name: "基础浏览", description: "对比记录与选择管理，保持表格语义和行列关系。" },
      { name: "结构与层级", description: "处理宽列、父子行和多级表头，不转换为卡片墙。" },
      { name: "管理入口", description: "提供工具栏的新增/批量编辑入口，不越过源码能力伪造内联编辑。" }
    ],
    variants: variants.map(function (item) { return { key: item.value, label: item.label, category: item.category }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Data Table",
    controlGroups: [
      { key: "variant", label: "变体", options: variants },
      { key: "density", label: "行密度", options: [{ value: "compact", label: "Compact · 36px" }, { value: "standard", label: "Standard · 44px" }, { value: "comfortable", label: "Comfortable · 52px" }] },
      { key: "content", label: "数据", options: [{ value: "standard", label: "Canonical data" }, { value: "business", label: "Caller-owned 7-column data" }] },
      { key: "pagination", label: "分页所有权", options: [{ value: "external", label: "External C-15" }, { value: "internal", label: "C-40 owns pagination" }] },
      { key: "labels", label: "工具栏文案", options: [{ value: "default", label: "Default labels" }, { value: "business", label: "Business labels" }], note: "仅 Selection / Editable" }
    ],
    initialSelection: { variant: "basic", density: "standard", content: "business", pagination: "internal", labels: "default" },
    variantCoverage: variants.map(function (item) { return item.value; }),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    events: ["b2b:table-sort-change", "b2b:table-filter-change", "b2b:table-select-all", "b2b:table-selection-change", "b2b:table-row-action", "b2b:table-page-change"],
    slotSelector: "#data-table-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-40"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-40"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-40"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-40"]');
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
  D.registerComponent("C-40", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
