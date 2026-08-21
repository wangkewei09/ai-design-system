(function registerDataTableRenderer(global) {
  "use strict";

  var components = global.B2B.components;
  var adapter = components.canonicalAdapter;
  var runtime = components.runtime;
  var variants = ["default", "traditional", "tree", "grouped", "nested"];
  var densities = ["compact", "standard", "comfortable"];
  var columnTypes = ["text", "tree", "avatar", "tag", "status", "number", "switch", "actions"];
  var tagTones = ["neutral", "blue", "green", "red", "orange", "purple", "cyan", "yellow"];
  var statusTones = ["neutral", "gray", "green", "blue", "red"];
  var buttonVariants = ["primary", "danger", "secondary-blue", "secondary-danger", "secondary-gray"];
  var fixedWidths = ["compact", "standard", "wide"];
  var styles = [
    "shared/popup-layout.css", "shared/regression.css", "C-40-data-table/styles.css",
    "C-02-basic-button/styles.css", "C-03-text-button/styles.css", "C-04-icon-button/styles.css",
    "C-08-dropdown-menu/styles.css", "C-11-checkbox/styles.css", "C-15-pagination/styles.css",
    "C-21-input/styles.css", "C-23-select/styles.css", "C-27-switch/styles.css", "C-32-avatar/styles.css",
    "C-33-badge/styles.css", "C-42-tag/styles.css"
  ];

  function hasOwn(object, name) { return Object.prototype.hasOwnProperty.call(object, name); }
  function plain(value) { return value && Object.prototype.toString.call(value) === "[object Object]"; }
  function assertObject(value, label) { runtime.assert(plain(value), "C-40 " + label + " must be an object"); }
  function assertKeys(value, allowed, label) {
    var unknown = Object.keys(value).filter(function (key) { return allowed.indexOf(key) < 0; });
    runtime.assert(!unknown.length, "C-40 " + label + " received undeclared fields: " + unknown.join(", "));
  }
  function assertText(value, label) { runtime.assert(typeof value === "string" && value.trim(), "C-40 " + label + " must be a non-empty string"); }
  function assertBoolean(value, label) { runtime.assert(typeof value === "boolean", "C-40 " + label + " must be boolean"); }
  function assertPositiveInteger(value, label) { runtime.assert(Number.isInteger(value) && value > 0, "C-40 " + label + " must be a positive integer"); }

  function assertActions(actions, label, max) {
    runtime.assert(Array.isArray(actions) && actions.length > 0 && (!max || actions.length <= max), "C-40 " + label + " must contain " + (max ? "one to " + max : "at least one") + " actions");
    var ids = [];
    actions.forEach(function (action, index) {
      var actionLabel = label + "[" + index + "]";
      assertObject(action, actionLabel);
      assertKeys(action, ["id", "label", "variant", "tone", "disabled"], actionLabel);
      assertText(action.id, actionLabel + ".id");
      runtime.assert(ids.indexOf(action.id) < 0, "C-40 " + label + " action ids must be unique");
      ids.push(action.id);
      assertText(action.label, actionLabel + ".label");
      if (hasOwn(action, "variant")) runtime.assert(buttonVariants.indexOf(action.variant) >= 0, "C-40 " + actionLabel + ".variant is invalid");
      if (hasOwn(action, "tone")) runtime.assert(action.tone === "default" || action.tone === "danger", "C-40 " + actionLabel + ".tone is invalid");
      assertBoolean(action.disabled, actionLabel + ".disabled");
    });
  }

  function assertColumns(columns, props) {
    runtime.assert(Array.isArray(columns) && columns.length > 0, "C-40 columns must contain at least one column");
    var keys = [];
    var actionCount = 0;
    var treeCount = 0;
    columns.forEach(function (column, index) {
      var label = "columns[" + index + "]";
      assertObject(column, label);
      assertKeys(column, ["key", "label", "type", "sortable", "truncate", "filterOptions", "headerGroup", "editable"], label);
      assertText(column.key, label + ".key");
      runtime.assert(/^[A-Za-z][A-Za-z0-9_-]*$/.test(column.key), "C-40 " + label + ".key must be attribute-safe");
      runtime.assert(keys.indexOf(column.key) < 0, "C-40 column keys must be unique");
      keys.push(column.key);
      assertText(column.label, label + ".label");
      runtime.assert(columnTypes.indexOf(column.type) >= 0, "C-40 " + label + ".type is invalid");
      assertBoolean(column.sortable, label + ".sortable");
      assertBoolean(column.truncate, label + ".truncate");
      runtime.assert(["actions", "switch", "avatar"].indexOf(column.type) < 0 || !column.sortable, "C-40 actions/switch/avatar columns cannot be sortable");
      runtime.assert(column.type !== "actions" || !column.truncate, "C-40 actions columns cannot truncate");
      if (hasOwn(column, "filterOptions")) {
        runtime.assert(Array.isArray(column.filterOptions) && column.filterOptions.length > 0, "C-40 " + label + ".filterOptions must contain values");
        column.filterOptions.forEach(function (value, optionIndex) { assertText(value, label + ".filterOptions[" + optionIndex + "]"); });
        runtime.assert(["actions", "switch", "avatar", "tree"].indexOf(column.type) < 0, "C-40 " + label + " type cannot be filtered");
      }
      if (hasOwn(column, "headerGroup")) assertText(column.headerGroup, label + ".headerGroup");
      if (hasOwn(column, "editable")) {
        assertBoolean(column.editable, label + ".editable");
        runtime.assert(!column.editable || ["text", "tree", "number"].indexOf(column.type) >= 0, "C-40 editable columns must be text/tree/number");
      }
      if (column.type === "actions") actionCount += 1;
      if (column.type === "tree") treeCount += 1;
    });
    runtime.assert(actionCount <= 1, "C-40 supports at most one actions column");
    if (actionCount) runtime.assert(columns[columns.length - 1].type === "actions", "C-40 actions column must be final");
    runtime.assert(props.variant === "tree" ? treeCount === 1 : treeCount === 0, "C-40 tree column belongs exactly once to the tree variant");
    if (props.multiLevelHeader) {
      runtime.assert(props.variant === "traditional", "C-40 multiLevelHeader is allowed only for traditional");
      runtime.assert(columns.some(function (column) { return Boolean(column.headerGroup); }), "C-40 multiLevelHeader requires headerGroup columns");
    } else runtime.assert(columns.every(function (column) { return !hasOwn(column, "headerGroup"); }), "C-40 headerGroup requires multiLevelHeader=true");
    if (columns.some(function (column) { return column.editable; })) runtime.assert(actionCount === 1, "C-40 editable columns require one final actions column");
  }

  function assertCell(cell, column, label) {
    assertObject(cell, label);
    assertKeys(cell, ["columnKey", "text", "sortValue", "tone", "avatarText", "avatarImage", "checked", "disabled", "actions"], label);
    assertText(cell.columnKey, label + ".columnKey");
    if (column.type === "actions") {
      runtime.assert(Object.keys(cell).every(function (key) { return key === "columnKey" || key === "actions"; }), "C-40 " + label + " action cell accepts only actions");
      assertActions(cell.actions, label + ".actions");
      return;
    }
    if (column.type === "switch") {
      runtime.assert(Object.keys(cell).every(function (key) { return ["columnKey", "checked", "disabled"].indexOf(key) >= 0; }), "C-40 " + label + " switch cell accepts checked/disabled only");
      assertBoolean(cell.checked, label + ".checked");
      assertBoolean(cell.disabled, label + ".disabled");
      return;
    }
    assertText(cell.text, label + ".text");
    if (hasOwn(cell, "sortValue")) runtime.assert(typeof cell.sortValue === "string" || typeof cell.sortValue === "number" && Number.isFinite(cell.sortValue), "C-40 " + label + ".sortValue must be string or finite number");
    runtime.assert(column.sortable || !hasOwn(cell, "sortValue"), "C-40 sortValue requires sortable=true");
    if (column.type === "avatar") {
      if (hasOwn(cell, "avatarText")) assertText(cell.avatarText, label + ".avatarText");
      if (hasOwn(cell, "avatarImage")) assertText(cell.avatarImage, label + ".avatarImage");
    } else runtime.assert(!hasOwn(cell, "avatarText") && !hasOwn(cell, "avatarImage"), "C-40 avatar fields require avatar column");
    if (column.type === "tag") runtime.assert(!hasOwn(cell, "tone") || tagTones.indexOf(cell.tone) >= 0, "C-40 " + label + ".tone is invalid");
    else if (column.type === "status") runtime.assert(!hasOwn(cell, "tone") || statusTones.indexOf(cell.tone) >= 0, "C-40 " + label + ".tone is invalid");
    else runtime.assert(!hasOwn(cell, "tone"), "C-40 tone requires tag/status column");
  }

  function assertRows(rows, columns, props) {
    runtime.assert(Array.isArray(rows) && rows.length > 0, "C-40 rows must contain at least one row");
    var columnByKey = columns.reduce(function (map, column) { map[column.key] = column; return map; }, {});
    var rowIds = [];
    rows.forEach(function (row, rowIndex) {
      var label = "rows[" + rowIndex + "]";
      assertObject(row, label);
      assertKeys(row, ["id", "label", "checked", "parentId", "expanded", "group", "detail", "cells"], label);
      assertText(row.id, label + ".id");
      runtime.assert(rowIds.indexOf(row.id) < 0, "C-40 row ids must be unique");
      rowIds.push(row.id);
      if (hasOwn(row, "label")) assertText(row.label, label + ".label");
      assertBoolean(row.checked, label + ".checked");
      runtime.assert(Array.isArray(row.cells) && row.cells.length === columns.length, "C-40 " + label + ".cells must match columns exactly");
      var cellKeys = [];
      row.cells.forEach(function (cell, cellIndex) {
        var cellLabel = label + ".cells[" + cellIndex + "]";
        assertObject(cell, cellLabel);
        var column = columnByKey[cell.columnKey];
        runtime.assert(Boolean(column), "C-40 " + cellLabel + " references unknown column");
        runtime.assert(cellKeys.indexOf(cell.columnKey) < 0, "C-40 " + label + " has duplicate cells");
        cellKeys.push(cell.columnKey);
        assertCell(cell, column, cellLabel);
      });
      if (props.variant === "tree") {
        if (hasOwn(row, "parentId")) assertText(row.parentId, label + ".parentId");
        if (hasOwn(row, "expanded")) assertBoolean(row.expanded, label + ".expanded");
        runtime.assert(!hasOwn(row, "group") && !hasOwn(row, "detail"), "C-40 tree rows cannot contain group/detail");
      } else if (props.variant === "grouped") {
        assertText(row.group, label + ".group");
        runtime.assert(!hasOwn(row, "parentId") && !hasOwn(row, "expanded") && !hasOwn(row, "detail"), "C-40 grouped rows accept group only");
      } else if (props.variant === "nested") {
        assertText(row.detail, label + ".detail");
        assertBoolean(row.expanded, label + ".expanded");
        runtime.assert(!hasOwn(row, "parentId") && !hasOwn(row, "group"), "C-40 nested rows accept detail/expanded only");
      } else runtime.assert(!hasOwn(row, "parentId") && !hasOwn(row, "expanded") && !hasOwn(row, "group") && !hasOwn(row, "detail"), "C-40 default/traditional rows cannot contain hierarchy fields");
    });
    if (props.variant === "tree") rows.forEach(function (row) {
      if (row.parentId) runtime.assert(rowIds.indexOf(row.parentId) >= 0 && row.parentId !== row.id, "C-40 tree parentId must reference another row");
    });
  }

  function assertToolbar(toolbar) {
    assertObject(toolbar, "toolbar");
    assertKeys(toolbar, ["visible", "showTitle", "showButtonGroup", "title", "searchPlaceholder", "searchLabel", "actions"], "toolbar");
    assertBoolean(toolbar.visible, "toolbar.visible");
    if (!toolbar.visible) { runtime.assert(Object.keys(toolbar).length === 1, "C-40 hidden toolbar accepts only visible"); return; }
    assertBoolean(toolbar.showTitle, "toolbar.showTitle");
    assertBoolean(toolbar.showButtonGroup, "toolbar.showButtonGroup");
    if (toolbar.showTitle) assertText(toolbar.title, "toolbar.title"); else runtime.assert(!hasOwn(toolbar, "title"), "C-40 toolbar.title requires showTitle=true");
    if (toolbar.showButtonGroup) {
      assertText(toolbar.searchPlaceholder, "toolbar.searchPlaceholder"); assertText(toolbar.searchLabel, "toolbar.searchLabel"); assertActions(toolbar.actions, "toolbar.actions", 3);
      runtime.assert(toolbar.actions.every(function (action) { return hasOwn(action, "variant") && !hasOwn(action, "tone"); }), "C-40 toolbar actions require C-02 variant");
    } else runtime.assert(!hasOwn(toolbar, "searchPlaceholder") && !hasOwn(toolbar, "searchLabel") && !hasOwn(toolbar, "actions"), "C-40 hidden button group cannot carry search/actions");
  }

  function assertBatch(batch) {
    assertObject(batch, "batchActions"); assertKeys(batch, ["visible", "actions"], "batchActions"); assertBoolean(batch.visible, "batchActions.visible");
    if (!batch.visible) { runtime.assert(Object.keys(batch).length === 1, "C-40 hidden batchActions accepts only visible"); return; }
    assertActions(batch.actions, "batchActions.actions", 3);
    runtime.assert(batch.actions.every(function (action) { return hasOwn(action, "variant") && !hasOwn(action, "tone"); }), "C-40 batch actions require C-02 variant");
  }

  function assertPagination(pagination) {
    assertObject(pagination, "pagination"); assertKeys(pagination, ["visible", "total", "current"], "pagination"); assertBoolean(pagination.visible, "pagination.visible");
    if (!pagination.visible) { runtime.assert(Object.keys(pagination).length === 1, "C-40 hidden pagination accepts only visible"); return; }
    assertPositiveInteger(pagination.total, "pagination.total"); assertPositiveInteger(pagination.current, "pagination.current");
    runtime.assert(pagination.current <= Math.max(1, Math.ceil(pagination.total / 20)), "C-40 pagination.current exceeds total pages");
  }

  function assertFixed(fixed) {
    assertObject(fixed, "fixedColumns"); assertKeys(fixed, ["leading", "trailing", "leadingWidth", "trailingWidth"], "fixedColumns");
    assertBoolean(fixed.leading, "fixedColumns.leading"); assertBoolean(fixed.trailing, "fixedColumns.trailing");
    runtime.assert(fixedWidths.indexOf(fixed.leadingWidth) >= 0 && fixedWidths.indexOf(fixed.trailingWidth) >= 0, "C-40 fixed column width preset is invalid");
  }

  function assertPublicProps(props) {
    runtime.assert(variants.indexOf(props.variant) >= 0, "C-40 variant is invalid");
    runtime.assert(densities.indexOf(props.density) >= 0, "C-40 density is invalid");
    assertBoolean(props.multiLevelHeader, "multiLevelHeader"); assertText(props.ariaLabel, "ariaLabel");
    assertToolbar(props.toolbar); assertBatch(props.batchActions); assertPagination(props.pagination); assertFixed(props.fixedColumns);
    assertColumns(props.columns, props); assertRows(props.rows, props.columns, props);
    runtime.assert(!props.multiLevelHeader || props.variant === "traditional", "C-40 multiLevelHeader is allowed only for traditional");
    runtime.assert(!props.fixedColumns.trailing || props.columns.length > 0, "C-40 trailing fixed column requires columns");
  }

  function normalizedActionText(value) {
    return String(value || "").trim().toLocaleLowerCase();
  }

  function isEditAction(action) {
    return normalizedActionText(action && action.id) === "edit" || ["edit", "编辑"].indexOf(normalizedActionText(action && action.label)) >= 0;
  }

  function normalizeRowActions(actions, editable) {
    var seenIds = Object.create(null);
    var seenLabels = Object.create(null);
    var normalized = [];
    (actions || []).forEach(function (action) {
      var id = normalizedActionText(action.id);
      var label = normalizedActionText(action.label);
      if (id && seenIds[id] || label && seenLabels[label]) return;
      if (id) seenIds[id] = true;
      if (label) seenLabels[label] = true;
      if (!editable && isEditAction(action)) return;
      normalized.push(Object.assign({}, action, { _tableEdit: editable && isEditAction(action) }));
    });
    if (editable && !normalized.some(function (action) { return action._tableEdit; })) {
      normalized.push({ id: "edit", label: "编辑", tone: "default", disabled: false, _tableEdit: true });
    }
    return normalized;
  }

  function hasEditableColumns(props) {
    return props.columns.some(function (column) { return column.editable; });
  }

  function sourceRows(props) {
    var editable = hasEditableColumns(props);
    return props.rows.map(function (row) {
      return Object.assign({}, row, {
        cells: row.cells.map(function (cell) {
          return Array.isArray(cell.actions) ? Object.assign({}, cell, { actions: normalizeRowActions(cell.actions, editable) }) : Object.assign({}, cell);
        })
      });
    });
  }

  function sourceProps(props) {
    var pagination = props.pagination.visible ? { visible: true, total: props.pagination.total, current: props.pagination.current, pageSize: 20 } : props.pagination;
    return { variant: props.variant, density: props.density, multiLevelHeader: props.multiLevelHeader, toolbar: props.toolbar, batchActions: props.batchActions, pagination: pagination, fixedColumns: props.fixedColumns, columns: props.columns, structuredRows: sourceRows(props) };
  }

  function paginationWindow(current, totalPages) {
    var count = Math.min(5, totalPages); var start = Math.max(1, Math.min(totalPages - count + 1, current - Math.floor(count / 2)));
    return Array.from({ length: count }, function (_, index) { return start + index; });
  }

  function childProps(slot, props) {
    var role = slot.dataset.tableComponentRole;
    var rowIndex = Number(slot.dataset.tableRowIndex);
    var columnIndex = Number(slot.dataset.tableColumnIndex);
    var actionIndex = Number(slot.dataset.tableActionIndex);
    var row = props.rows[rowIndex];
    var column = props.columns[columnIndex];
    var cell = row && column ? row.cells.find(function (item) { return item.columnKey === column.key; }) : null;
    var rowActions = cell && Array.isArray(cell.actions) ? normalizeRowActions(cell.actions, hasEditableColumns(props)) : [];
    if (role === "select-all") {
      var selected = props.rows.filter(function (item) { return item.checked; }).length;
      return { api: "checkbox", props: { variant: selected > 0 && selected < props.rows.length ? "indeterminate" : "standalone", label: "全选当前表格", value: "select-all", description: null, selectAllLabel: "全选当前表格", items: [], checked: selected === props.rows.length, mixed: selected > 0 && selected < props.rows.length, disabled: false, error: false, errorMessage: null, orientation: "vertical", compact: true } };
    }
    if (role === "row-select") return { api: "checkbox", props: { variant: "standalone", label: "选择 " + row.label, value: row.id, description: null, selectAllLabel: "全选", items: [], checked: row.checked, mixed: false, disabled: false, error: false, errorMessage: null, orientation: "vertical", compact: true } };
    if (role === "filter-option") return { api: "checkbox", props: { variant: "standalone", label: slot.dataset.filterLabel, value: slot.dataset.filterValue, description: null, selectAllLabel: "全选", items: [], checked: false, mixed: false, disabled: false, error: false, errorMessage: null, orientation: "vertical", compact: true } };
    if (role === "toolbar-search") return { api: "input", props: { variant: "带图标输入框", size: "medium", state: "default", label: props.toolbar.searchLabel, value: "", placeholder: props.toolbar.searchPlaceholder, clearable: true, prefixIcon: "search" } };
    if (role === "edit-input") return { api: "input", props: { variant: "基础输入框", size: "small", state: "default", label: "编辑 " + column.label, value: cell.text, placeholder: column.label, clearable: false }, row: row, column: column };
    if (role === "avatar") return { api: "avatar", props: { variant: cell.avatarImage ? "image" : "text", text: cell.avatarText || cell.text.charAt(0), image: cell.avatarImage || null, fallback: cell.avatarText || cell.text.charAt(0), icon: null, size: 24, label: cell.text, shape: "round", loading: false, status: "online", items: [], maxVisible: 5, expanded: false } };
    if (role === "tag") return { api: "tag", props: { variant: "category", type: "property", size: "medium", color: cell.tone || "blue", text: cell.text, icon: null, avatar: null, closable: false, checkable: false, checked: false, loading: false, bordered: false, solid: false, disabled: false } };
    if (role === "status") return { api: "badge", props: { variant: "dot", color: { neutral: "gray", gray: "gray", green: "green", blue: "blue", red: "red" }[cell.tone] || "gray", size: 6, text: "", icon: "", appearance: "fill", label: cell.text } };
    if (role === "switch") return { api: "switch", props: { variant: "base", state: (cell.checked ? "on" : "off") + (cell.disabled ? "-disabled" : "-normal"), size: "small", label: column.label + " " + row.label }, row: row, column: column };
    if (role === "pagination") {
      var totalPages = Math.max(1, Math.ceil(props.pagination.total / 20)); var pages = paginationWindow(props.pagination.current, totalPages);
      return { api: "pagination", props: { variant: "default-pagination", current: props.pagination.current, totalPages: totalPages, pages: pages, showTotal: true, showPageSize: true, showJumper: true, totalText: "共 " + props.pagination.total + " 条", startEllipsis: pages[0] > 1, endEllipsis: pages[pages.length - 1] < totalPages } };
    }
    if (role === "row-expand") {
      return { api: "iconButton", props: { variant: "Button_Icon", icon: row.expanded ? "arrow_drop_down" : "arrow_right", label: (row.expanded ? "收起 " : "展开 ") + (row.label || row.id), size: 28, disabled: false, tooltip: false, items: [] }, row: row };
    }
    if (role === "group-expand") {
      var groupLabel = slot.dataset.tableGroup;
      return { api: "iconButton", props: { variant: "Button_Icon", icon: "arrow_drop_down", label: "收起分组 " + groupLabel, size: 28, disabled: false, tooltip: false, items: [] }, group: groupLabel };
    }
    if (role === "row-action-more") {
      var actionOffset = Number(slot.dataset.tableActionOffset);
      var overflowActions = rowActions.slice(actionOffset);
      return { api: "iconButton", props: { variant: "menu trigger", icon: "more_horiz", label: "更多操作", size: 32, disabled: false, tooltip: false, items: overflowActions.map(function (action) { return { label: action.label, danger: action.tone === "danger", disabled: action.disabled }; }) }, actions: overflowActions, actionOffset: actionOffset, row: row, column: column };
    }
    if (role === "toolbar-action") { var toolbarAction = props.toolbar.actions[actionIndex]; return { api: "basicButton", props: { label: toolbarAction.label, variant: toolbarAction.variant, size: "medium", width: "default", icon: null, disabled: toolbarAction.disabled, loading: false }, action: toolbarAction }; }
    if (role === "batch-action") { var batchAction = props.batchActions.actions[actionIndex]; return { api: "basicButton", props: { label: batchAction.label, variant: batchAction.variant, size: "medium", width: "default", icon: null, disabled: batchAction.disabled, loading: false }, action: batchAction }; }
    if (role === "row-action") { var rowAction = rowActions[actionIndex]; return { api: "textButton", props: { label: rowAction.label, variant: rowAction.tone === "danger" ? "Button_Text" : "Button_Link", tone: rowAction.tone === "danger" ? "danger" : "primary", leadingIcon: null, trailingArrow: null, href: null, disabled: rowAction.disabled }, action: rowAction, row: row, column: column }; }
    if (["edit-start", "edit-commit", "edit-cancel", "clear-selection"].indexOf(role) >= 0) {
      var labels = { "edit-start": "编辑", "edit-commit": "保存", "edit-cancel": "取消", "clear-selection": "清除" };
      var editAction = role === "edit-start" ? rowActions[actionIndex] : null;
      return { api: "textButton", props: { label: editAction ? editAction.label : labels[role], variant: role === "clear-selection" ? "Button_Text" : "Button_Link", tone: "primary", leadingIcon: null, trailingArrow: null, href: null, disabled: Boolean(editAction && editAction.disabled) }, row: row, action: editAction };
    }
    throw new Error("C-40 unknown composition role: " + role);
  }

  function configureChild(slot, child, config) {
    var role = slot.dataset.tableComponentRole;
    var root = child.element;
    if (role === "select-all" || role === "row-select" || role === "filter-option") {
      var input = root.querySelector("input[type=checkbox]");
      if (role === "select-all") input.setAttribute("data-demo-select-all", "");
      if (role === "row-select") input.setAttribute("data-demo-row-select", "");
      if (role === "filter-option") {
        input.setAttribute("data-table-filter-option", ""); input.dataset.filterKey = slot.dataset.filterKey; input.dataset.filterValue = slot.dataset.filterValue;
        root.classList.add("table-filter-option");
      }
    }
    if (role === "toolbar-search") root.querySelector("input").setAttribute("data-table-search", "");
    if (role === "row-expand") {
      var expandButton = root.querySelector("button");
      expandButton.setAttribute("data-table-expand", "");
      if (slot.dataset.tableExpandKind === "tree") expandButton.setAttribute("data-tree-expand", "");
      expandButton.setAttribute("aria-expanded", String(config.row.expanded));
      root.dataset.tableRowId = config.row.id;
    }
    if (role === "group-expand") {
      var groupButton = root.querySelector("button");
      groupButton.setAttribute("data-table-expand", "");
      groupButton.setAttribute("data-table-group-toggle", "");
      groupButton.setAttribute("aria-expanded", "true");
      groupButton.dataset.tableGroup = config.group;
      root.dataset.tableGroup = config.group;
    }
    if (role === "row-action-more") {
      var popupRoot = root.querySelector("[data-popup-root]");
      if (popupRoot) popupRoot.classList.add("table-action-dropdown");
      root.querySelectorAll("[role='menuitem']").forEach(function (item, index) {
        var action = config.actions[index];
        if (!action) return;
        item.dataset.tableActionId = action.id;
        if (action._tableEdit) item.setAttribute("data-table-edit-menu-action", "");
      });
      root.setAttribute("data-table-row-action-more", "");
      root.dataset.tableRowId = config.row.id;
      root.dataset.tableRowIndex = slot.dataset.tableRowIndex;
      root.dataset.tableColumnIndex = slot.dataset.tableColumnIndex;
      root.dataset.tableActionOffset = String(config.actionOffset);
    }
    if (role === "edit-input") {
      var editInput = root.querySelector("input"); editInput.setAttribute("data-table-edit-input", ""); editInput.dataset.tableRowId = config.row.id; editInput.dataset.tableColumnKey = config.column.key;
    }
    if (role === "toolbar-action") { root.setAttribute("data-table-toolbar-action", ""); root.dataset.tableActionId = config.action.id; }
    if (role === "batch-action") { root.setAttribute("data-table-batch-action", ""); root.dataset.tableActionId = config.action.id; }
    var textControl = root.querySelector("button") || root;
    if (role === "row-action") { textControl.setAttribute("data-table-row-action", ""); textControl.dataset.tableRowId = config.row.id; textControl.dataset.tableActionId = config.action.id; }
    if (role === "edit-start") { textControl.setAttribute("data-table-edit-start", ""); if (config.action) textControl.dataset.tableActionId = config.action.id; }
    if (role === "edit-commit") textControl.setAttribute("data-table-edit-commit", "");
    if (role === "edit-cancel") textControl.setAttribute("data-table-edit-cancel", "");
    if (role === "clear-selection") textControl.setAttribute("data-table-clear-selection", "");
    if (role === "switch") { root.dataset.tableRowId = config.row.id; root.dataset.tableColumnKey = config.column.key; }
  }

  function composeChildren(root, props) {
    var children = [];
    root.querySelectorAll("[data-table-component-slot]").forEach(function (slot) {
      var config = childProps(slot, props); var api = components[config.api];
      runtime.assert(api && typeof api.create === "function", "C-40 missing composed Renderer: " + slot.dataset.tableComponentSlot);
      slot.replaceChildren(); var child = api.create(config.props); child.mount(slot); configureChild(slot, child, config); children.push(child);
    });
    root.querySelectorAll("[data-table-c02-slot]").forEach(function (slot) {
      if (slot.querySelector("[data-component-renderer='basicButton']")) return;
      var confirm = slot.dataset.tableButtonRole === "filter-confirm";
      slot.replaceChildren(); var child = components.basicButton.create({ label: confirm ? "确定" : "重置", variant: confirm ? "primary" : "secondary-gray", size: "mini", width: "default", icon: null, disabled: false, loading: false });
      child.mount(slot); child.element.setAttribute(confirm ? "data-table-filter-confirm" : "data-table-filter-reset", ""); children.push(child);
    });
    root.dispatchEvent(new CustomEvent("b2b:specimens-rendered", { bubbles: true, detail: { root: root } }));
    return children;
  }

  function bindPublicEvents(root, props) {
    function click(event) {
      var rowAction = event.target.closest("[data-table-row-action]");
      if (rowAction && root.contains(rowAction)) runtime.emit(root, "b2b:table-row-action", { rowId: rowAction.dataset.tableRowId, actionId: rowAction.dataset.tableActionId, source: event.detail === 0 ? "keyboard" : "pointer" });
      var toolbarAction = event.target.closest("[data-table-toolbar-action]");
      if (toolbarAction && root.contains(toolbarAction)) runtime.emit(root, "b2b:table-toolbar-action", { actionId: toolbarAction.dataset.tableActionId, source: event.detail === 0 ? "keyboard" : "pointer" });
      var batchAction = event.target.closest("[data-table-batch-action]");
      if (batchAction && root.contains(batchAction)) runtime.emit(root, "b2b:table-batch-action", { actionId: batchAction.dataset.tableActionId, selected: root.querySelectorAll("[data-demo-row-select]:checked").length, source: event.detail === 0 ? "keyboard" : "pointer" });
      var expand = event.target.closest("[data-table-expand]");
      if (expand && root.contains(expand)) global.requestAnimationFrame(function () {
        var rowElement = expand.closest("tr");
        runtime.emit(root, "b2b:table-expand-change", { rowId: rowElement.dataset.tableRowId, group: expand.dataset.tableGroup || null, expanded: expand.getAttribute("aria-expanded") === "true", source: event.detail === 0 ? "keyboard" : "pointer" });
      });
    }
    function overflowAction(event) {
      var control = event.target.closest("[data-table-row-action-more]");
      if (!control || !root.contains(control)) return;
      var rowIndex = Number(control.dataset.tableRowIndex);
      var columnIndex = Number(control.dataset.tableColumnIndex);
      var offset = Number(control.dataset.tableActionOffset);
      var row = props.rows[rowIndex];
      var column = props.columns[columnIndex];
      var cell = row.cells.find(function (item) { return item.columnKey === column.key; });
      var action = normalizeRowActions(cell.actions, hasEditableColumns(props))[offset + Number(event.detail.index)];
      if (!action) return;
      if (action._tableEdit) {
        var trigger = control.querySelector("[data-popup-trigger]");
        global.requestAnimationFrame(function () {
          if (global.B2BDesignSource && typeof global.B2BDesignSource.beginTableEdit === "function") global.B2BDesignSource.beginTableEdit(trigger, event.detail.source || "canonical-interaction");
        });
        return;
      }
      runtime.emit(root, "b2b:table-row-action", { rowId: row.id, actionId: action.id, source: event.detail.source || "canonical-interaction" });
    }
    function pagination(event) { if (event.target.closest("[data-table-component-role='pagination']")) runtime.emit(root, "b2b:table-page-change", { current: event.detail.current, total: props.pagination.total, pageSize: 20, source: event.detail.source }); }
    function paginationPageSize(event) { if (event.target.closest("[data-table-component-role='pagination']")) runtime.emit(root, "b2b:table-page-size-change", { pageSize: event.detail.pageSize, total: props.pagination.total, source: event.detail.source }); }
    function switchChange(event) { var control = event.target.closest("[data-table-component-role='switch']"); if (control) runtime.emit(root, "b2b:table-switch-change", { rowId: event.target.dataset.tableRowId, columnKey: event.target.dataset.tableColumnKey, checked: event.detail.checked, source: "native" }); }
    root.addEventListener("click", click); root.addEventListener("b2b:icon-menu-select", overflowAction); root.addEventListener("b2b:pagination-change", pagination); root.addEventListener("b2b:pagination-page-size-change", paginationPageSize); root.addEventListener("b2b:switch-change", switchChange);
    return function () { root.removeEventListener("click", click); root.removeEventListener("b2b:icon-menu-select", overflowAction); root.removeEventListener("b2b:pagination-change", pagination); root.removeEventListener("b2b:pagination-page-size-change", paginationPageSize); root.removeEventListener("b2b:switch-change", switchChange); };
  }

  adapter.define({
    id: "C-40", name: "dataTable", styles: styles, rawProps: true,
    defaults: {
      variant: "default", density: "standard", multiLevelHeader: false,
      toolbar: { visible: false }, batchActions: { visible: false }, pagination: { visible: false },
      fixedColumns: { leading: false, trailing: false, leadingWidth: "standard", trailingWidth: "standard" }, ariaLabel: "数据表格"
    },
    render: function (props, H) { assertPublicProps(props); return H.tableDemo(sourceProps(props)); },
    bind: function (root, props) {
      var table = root.querySelector("table"); if (table) table.setAttribute("aria-label", props.ariaLabel);
      var children = composeChildren(root, props); var cleanupEvents = bindPublicEvents(root, props);
      return function () { cleanupEvents(); children.splice(0).forEach(function (child) { child.destroy(); }); };
    },
    update: function (next, root, instance, currentProps) { assertPublicProps(Object.assign({}, currentProps, next || {})); throw new Error("C-40 does not support update(); destroy and recreate the instance"); },
    validate: function (root, props) {
      var errors = []; var table = root.querySelector("table"); assertPublicProps(props);
      if (root.querySelectorAll("table").length !== 1 || !table || !table.querySelector("thead") || !table.querySelector("tbody")) errors.push("C-40 table anatomy is incomplete");
      if (!root.querySelector("[data-table-live]") || table && table.getAttribute("aria-label") !== props.ariaLabel) errors.push("C-40 accessible name/live region is incomplete");
      if (table && table.querySelectorAll("thead [data-table-column-key]").length !== props.columns.length) errors.push("C-40 column count mismatch");
      if (root.querySelectorAll("[data-table-data-row]").length !== props.rows.length) errors.push("C-40 row count mismatch");
      root.querySelectorAll("[data-table-component-slot]").forEach(function (slot) { if (slot.querySelectorAll("[data-component-renderer]").length !== 1) errors.push("C-40 composition slot must own one real Renderer: " + slot.dataset.tableComponentRole); });
      if (props.pagination.visible && root.querySelectorAll("[data-component-renderer='pagination'][data-pagination]").length !== 1) errors.push("C-40 pagination must compose one real C-15 Renderer");
      if (!props.pagination.visible && root.querySelector("[data-pagination]")) errors.push("C-40 hidden pagination must render none");
      if (props.multiLevelHeader && root.querySelectorAll("thead tr").length !== 2) errors.push("C-40 multi-level header anatomy mismatch");
      if (props.variant === "traditional" && !root.matches(".is-bordered")) errors.push("C-40 traditional border anatomy missing");
      if (props.variant !== "traditional" && root.matches(".is-bordered")) errors.push("C-40 non-traditional types must be borderless");
      if (props.variant === "tree" && !root.querySelector("[data-table-tree-row]")) errors.push("C-40 tree anatomy missing");
      if (props.variant === "grouped" && !root.querySelector("[data-table-group-row]")) errors.push("C-40 grouped anatomy missing");
      if (props.variant === "grouped" && !root.querySelector("[data-table-group-toggle][aria-expanded]")) errors.push("C-40 grouped expand control missing");
      if (props.variant === "nested" && !root.querySelector(".table-nested-detail")) errors.push("C-40 nested anatomy missing");
      if (props.rows.some(function (row) {
        return row.cells.some(function (cell) {
          var column = cell && props.columns.find(function (candidate) { return candidate.key === cell.columnKey; });
          return column && column.type === "actions" && normalizeRowActions(cell.actions, hasEditableColumns(props)).length > 3;
        });
      }) && !root.querySelector("[data-component-renderer='iconButton'][data-table-row-action-more]")) errors.push("C-40 overflow row actions require one real C-04 More Renderer");
      if (props.fixedColumns.leading && !root.querySelector(".is-fixed-left") || props.fixedColumns.trailing && !root.querySelector(".is-fixed-right")) errors.push("C-40 sticky anchor mismatch");
      return errors;
    }
  });
})(window);
