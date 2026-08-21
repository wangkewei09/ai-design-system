(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    return H.row("表格类型", [
      H.cell("默认 · 仅横向分割线", H.sourceTableSpec({ more: true }), "is-wide"),
      H.cell("传统 · 完整边框与多级表头", H.sourceTableSpec({ groupedHead: true, bordered: true }), "is-wide"),
      H.cell("树形", H.sourceTableSpec({ tree: true, expand: true, more: true }), "is-wide"),
      H.cell("分组", H.sourceTableSpec({ rows: ["Group 1", "Item 1", "Item 2"], tree: true }), "is-wide"),
      H.cell("嵌套", H.sourceTableSpec({ nested: true, more: true }), "is-wide")
    ], "生产区仅调用 C-40 Renderer；本区是只读 source/evidence，不进入生产文档区") + H.row("密度与响应", [
      H.cell("紧凑 · 上下 8px", H.sourceTableSpec({ density: "compact" }), "is-wide"),
      H.cell("基础 · 上下 12px", H.sourceTableSpec({ density: "standard" }), "is-wide"),
      H.cell("宽松 · 上下 16px", H.sourceTableSpec({ density: "comfortable" }), "is-wide"),
      H.cell("勾选 40px / 展开 28px / 前后吸附", '<div class="table-responsive-demo">' + H.sourceTableSpec({ tree: true, expand: true, fixedColumns: true, more: true }) + "</div>", "is-wide")
    ]);
  }

  var variants = [
    { value: "default", label: "默认", category: "基础" },
    { value: "traditional", label: "传统", category: "基础" },
    { value: "tree", label: "树形表格", category: "层级" },
    { value: "grouped", label: "分组表格", category: "层级" },
    { value: "nested", label: "嵌套表格", category: "层级" }
  ];
  var yesNo = [{ value: "on", label: "显示" }, { value: "off", label: "隐藏" }];
  var fixedOptions = [{ value: "on", label: "固定" }, { value: "off", label: "不固定" }];
  var parameterOrder = ["variant", "density", "multiLevelHeader", "columns", "rows", "toolbar", "batchActions", "pagination", "fixedColumns", "ariaLabel"];

  function enabled(selection, key) { return selection[key] === "on"; }
  function cell(columnKey, text, extra) { return Object.assign({ columnKey: columnKey, text: text }, extra || {}); }

  function buildData(selection) {
    var columns = [{ key: "name", label: "项目名称", type: selection.variant === "tree" ? "tree" : "text", sortable: enabled(selection, "sort") && selection.variant !== "tree", truncate: true }];
    if (enabled(selection, "avatar")) columns.push({ key: "owner", label: "负责人", type: "avatar", sortable: false, truncate: false });
    if (enabled(selection, "tag")) columns.push({ key: "tag", label: "标签", type: "tag", sortable: false, truncate: false });
    if (enabled(selection, "status")) {
      var statusColumn = { key: "status", label: "状态", type: "status", sortable: false, truncate: false };
      if (enabled(selection, "filter")) statusColumn.filterOptions = ["进行中", "已完成"];
      columns.push(statusColumn);
    }
    if (enabled(selection, "number")) columns.push({ key: "quantity", label: "数量", type: "number", sortable: enabled(selection, "sort"), truncate: false });
    if (enabled(selection, "switch")) columns.push({ key: "enabled", label: "启用", type: "switch", sortable: false, truncate: false });
    if (enabled(selection, "actions")) columns.push({ key: "actions", label: "操作", type: "actions", sortable: false, truncate: false });
    if (enabled(selection, "filter") && !enabled(selection, "status")) columns[0].filterOptions = ["预算审批", "合同评审", "发布复核"];
    if (enabled(selection, "editable")) columns[0].editable = true;
    if (enabled(selection, "multiLevelHeader")) columns.forEach(function (column, index) { if (column.type !== "actions") column.headerGroup = index < Math.ceil((columns.length - 1) / 2) ? "基础信息" : "业务信息"; });

    var labels = ["预算审批", "合同评审", "发布复核"];
    var rows = labels.map(function (label, rowIndex) {
      var row = {
        id: "project-" + (rowIndex + 1), label: label, checked: false,
        cells: columns.map(function (column) {
          if (column.type === "actions") return { columnKey: column.key, actions: rowIndex === 0 ? [
            { id: "view", label: "查看", tone: "default", disabled: false },
            { id: "edit", label: "编辑", tone: "default", disabled: false },
            { id: "duplicate", label: "复制", tone: "default", disabled: false },
            { id: "archive", label: "归档", tone: "default", disabled: false },
            { id: "delete", label: "删除", tone: "danger", disabled: false }
          ] : [{ id: "view", label: "查看", tone: "default", disabled: false }, { id: "delete", label: "删除", tone: "danger", disabled: false }] };
          if (column.type === "switch") return { columnKey: column.key, checked: rowIndex !== 1, disabled: false };
          if (column.type === "avatar") return cell(column.key, rowIndex === 1 ? "林曦" : "陈晨", { avatarText: rowIndex === 1 ? "林" : "陈" });
          if (column.type === "tag") return cell(column.key, rowIndex === 1 ? "法务" : "项目", { tone: rowIndex === 1 ? "neutral" : "blue" });
          if (column.type === "status") return cell(column.key, rowIndex === 2 ? "已完成" : "进行中", { tone: rowIndex === 2 ? "green" : "blue" });
          if (column.type === "number") return cell(column.key, (10000 * (rowIndex + 1)).toLocaleString(), column.sortable ? { sortValue: 10000 * (rowIndex + 1) } : {});
          return cell(column.key, label, column.sortable ? { sortValue: label } : {});
        })
      };
      if (selection.variant === "tree") { if (rowIndex) row.parentId = "project-1"; else row.expanded = true; }
      if (selection.variant === "grouped") row.group = rowIndex < 2 ? "进行中项目" : "已完成项目";
      if (selection.variant === "nested") { row.expanded = rowIndex === 0; row.detail = label + " 包含审批节点、负责人和当前进度等详情。"; }
      return row;
    });
    return { columns: columns, rows: rows };
  }

  function invalidSelectionReason(selection) {
    if (enabled(selection, "multiLevelHeader") && selection.variant !== "traditional") return "多级表头仅传统类型允许开启";
    if (enabled(selection, "editable") && !enabled(selection, "actions")) return "可编辑栏目需要开启操作栏";
    return "";
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection); if (error) throw new Error(error);
    var data = buildData(selection);
    var toolbarVisible = enabled(selection, "toolbar");
    var titleVisible = enabled(selection, "title");
    var buttonsVisible = enabled(selection, "buttonGroup");
    var props = {
      variant: selection.variant,
      density: selection.density,
      multiLevelHeader: enabled(selection, "multiLevelHeader"),
      columns: data.columns,
      rows: data.rows,
      toolbar: toolbarVisible ? Object.assign({ visible: true, showTitle: titleVisible, showButtonGroup: buttonsVisible }, titleVisible ? { title: "项目交付记录" } : {}, buttonsVisible ? { searchPlaceholder: "搜索项目", searchLabel: "搜索项目", actions: [{ id: "export", label: "导出", variant: "secondary-gray", disabled: false }, { id: "create", label: "新建", variant: "primary", disabled: false }] } : {}) : { visible: false },
      batchActions: enabled(selection, "batch") ? { visible: true, actions: [{ id: "assign", label: "批量分派", variant: "secondary-blue", disabled: false }, { id: "export-selected", label: "导出", variant: "secondary-gray", disabled: false }] } : { visible: false },
      pagination: enabled(selection, "pagination") ? { visible: true, total: 1200, current: 1 } : { visible: false },
      fixedColumns: { leading: enabled(selection, "fixedLeading"), trailing: enabled(selection, "fixedTrailing"), leadingWidth: "standard", trailingWidth: "standard" },
      ariaLabel: "项目交付记录"
    };
    var variant = variants.find(function (item) { return item.value === selection.variant; });
    return {
      category: variant.category,
      label: variant.label + " · " + ({ compact: "紧凑", standard: "基础", comfortable: "宽松" }[selection.density]),
      description: "预览由当前全部组合开关生成；Hover、Focus、Selected、Sorted、Filtered、Expanded 与 Editing 通过真实操作到达。",
      interaction: ["tree", "grouped", "nested"].indexOf(selection.variant) >= 0 ? "使用鼠标或 Enter / Space 展开收起并核对 aria-expanded；超过三项的行操作通过真实 More 菜单访问。" : "使用真实 Renderer 操作搜索、筛选、排序、选择、More 行操作、开关和分页。",
      props: props,
      parameterKeys: parameterOrder
    };
  }

  var controls = [
    { key: "variant", label: "表格类型", options: variants },
    { key: "density", label: "行密度", options: [{ value: "compact", label: "紧凑 · 8px" }, { value: "standard", label: "基础 · 12px" }, { value: "comfortable", label: "宽松 · 16px" }] },
    { key: "multiLevelHeader", label: "多级表头", options: yesNo },
    { key: "toolbar", label: "顶部标题操作栏", options: yesNo },
    { key: "title", label: "表格标题", options: yesNo },
    { key: "buttonGroup", label: "搜索与按钮组", options: yesNo },
    { key: "batch", label: "批量操作", options: yesNo },
    { key: "filter", label: "筛选", options: yesNo },
    { key: "sort", label: "排序", options: yesNo },
    { key: "tag", label: "内容标签", options: yesNo },
    { key: "avatar", label: "头像名字", options: yesNo },
    { key: "status", label: "内容状态", options: yesNo },
    { key: "number", label: "内容数字", options: yesNo },
    { key: "switch", label: "内容开关", options: yesNo },
    { key: "actions", label: "内容操作栏", options: yesNo },
    { key: "editable", label: "可编辑栏目", options: yesNo },
    { key: "pagination", label: "内容分页", options: yesNo },
    { key: "fixedLeading", label: "前栏目", options: fixedOptions },
    { key: "fixedTrailing", label: "后栏目", options: fixedOptions }
  ];

  var docsConfig = {
    id: "C-40", title: "Data Table 数据表格",
    introduction: "五种表格类型与正交组合开关共用一个 C-40 Renderer；内部内容控件组合真实组件 Renderer，页面只提供结构化数据与监听公开事件。",
    categories: [{ name: "基础", description: "默认只有横向分割线；传统类型拥有完整边框并可开启多级表头。" }, { name: "层级", description: "树形、分组和嵌套保持表格语义、响应式列宽与展开状态。" }],
    variants: variants.map(function (item) { return { key: item.value, label: item.label, category: item.category }; }),
    controlsEyebrow: "全部类型与组合能力", controlsHeading: "按维度选择，操作真实 Data Table", controlGroups: controls,
    initialSelection: { variant: "default", density: "standard", multiLevelHeader: "off", toolbar: "on", title: "on", buttonGroup: "on", batch: "on", filter: "on", sort: "on", tag: "on", avatar: "on", status: "on", number: "on", switch: "on", actions: "on", editable: "off", pagination: "on", fixedLeading: "off", fixedTrailing: "off" },
    variantCoverage: variants.map(function (item) { return item.value; }),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); }, invalidSelectionReason: invalidSelectionReason, resolveSelection: resolveSelection,
    events: ["b2b:table-sort-change", "b2b:table-filter-change", "b2b:table-select-all", "b2b:table-selection-change", "b2b:table-row-action", "b2b:table-toolbar-action", "b2b:table-batch-action", "b2b:table-switch-change", "b2b:table-expand-change", "b2b:table-edit-start", "b2b:table-edit-commit", "b2b:table-edit-cancel", "b2b:table-page-change", "b2b:table-page-size-change"],
    slotSelector: "#data-table-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-40"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-40"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-40"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-40"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-40", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
