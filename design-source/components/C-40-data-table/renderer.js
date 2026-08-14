(function registerDataTableRenderer(global) {
  "use strict";

  var components = global.B2B.components;
  var adapter = components.canonicalAdapter;
  var runtime = components.runtime;
  var variants = ["basic", "selection", "fixed", "tree", "grouped", "editable"];
  var densities = ["compact", "standard", "comfortable"];
  var columnTypes = ["text", "datetime", "status", "actions"];
  var statusTones = ["neutral", "blue", "green", "red", "orange", "purple", "cyan", "yellow"];
  var actionTones = ["default", "danger"];
  var managementVariants = ["selection", "editable"];
  var styles = [
    "shared/popup-layout.css",
    "C-40-data-table/styles.css",
    "C-02-basic-button/styles.css",
    "C-03-text-button/styles.css",
    "C-04-icon-button/styles.css",
    "C-08-dropdown-menu/styles.css",
    "C-11-checkbox/styles.css",
    "C-15-pagination/styles.css",
    "C-21-input/styles.css",
    "C-32-avatar/styles.css",
    "C-36-empty-state/styles.css",
    "C-42-tag/styles.css"
  ];

  function hasOwn(object, name) {
    return Object.prototype.hasOwnProperty.call(object, name);
  }

  function assertPlainObject(value, label) {
    runtime.assert(value && Object.prototype.toString.call(value) === "[object Object]", "C-40 " + label + " must be an object");
  }

  function assertKeys(value, allowed, label) {
    var unknown = Object.keys(value).filter(function (key) { return allowed.indexOf(key) < 0; });
    runtime.assert(!unknown.length, "C-40 " + label + " received undeclared fields: " + unknown.join(", "));
  }

  function assertText(value, label) {
    runtime.assert(typeof value === "string" && value.trim(), "C-40 " + label + " must be a non-empty string");
  }

  function assertPositiveInteger(value, label) {
    runtime.assert(Number.isInteger(value) && value > 0, "C-40 " + label + " must be a positive integer");
  }

  function assertColumns(columns) {
    runtime.assert(Array.isArray(columns) && columns.length > 0, "C-40 columns must contain at least one column");
    var keys = [];
    var actionCount = 0;
    columns.forEach(function (column, index) {
      var label = "columns[" + index + "]";
      assertPlainObject(column, label);
      assertKeys(column, ["key", "label", "type", "sortable", "truncate"], label);
      assertText(column.key, label + ".key");
      runtime.assert(/^[A-Za-z][A-Za-z0-9_-]*$/.test(column.key), "C-40 " + label + ".key must be an attribute-safe identifier");
      runtime.assert(keys.indexOf(column.key) < 0, "C-40 column keys must be unique");
      keys.push(column.key);
      assertText(column.label, label + ".label");
      runtime.assert(columnTypes.indexOf(column.type) >= 0, "C-40 " + label + ".type must be one of " + columnTypes.join(", "));
      runtime.assert(typeof column.sortable === "boolean", "C-40 " + label + ".sortable must be boolean");
      runtime.assert(typeof column.truncate === "boolean", "C-40 " + label + ".truncate must be boolean");
      runtime.assert(column.type !== "actions" || !column.sortable, "C-40 action columns cannot be sortable");
      runtime.assert(column.type !== "actions" || !column.truncate, "C-40 action columns cannot be truncated");
      if (column.type === "actions") actionCount += 1;
    });
    runtime.assert(actionCount <= 1, "C-40 supports at most one actions column");
  }

  function assertRows(rows, columns) {
    runtime.assert(Array.isArray(rows) && rows.length > 0, "C-40 rows must contain at least one structured row");
    var columnByKey = columns.reduce(function (result, column) { result[column.key] = column; return result; }, {});
    var rowIds = [];
    rows.forEach(function (row, rowIndex) {
      var rowLabel = "rows[" + rowIndex + "]";
      assertPlainObject(row, rowLabel);
      assertKeys(row, ["id", "label", "checked", "cells"], rowLabel);
      assertText(row.id, rowLabel + ".id");
      runtime.assert(rowIds.indexOf(row.id) < 0, "C-40 row ids must be unique");
      rowIds.push(row.id);
      if (hasOwn(row, "label")) assertText(row.label, rowLabel + ".label");
      runtime.assert(typeof row.checked === "boolean", "C-40 " + rowLabel + ".checked must be boolean");
      runtime.assert(Array.isArray(row.cells) && row.cells.length === columns.length, "C-40 " + rowLabel + ".cells must match columns exactly");
      var cellKeys = [];
      row.cells.forEach(function (cell, cellIndex) {
        var cellLabel = rowLabel + ".cells[" + cellIndex + "]";
        assertPlainObject(cell, cellLabel);
        assertKeys(cell, ["columnKey", "text", "sortValue", "tone", "icon", "actions"], cellLabel);
        assertText(cell.columnKey, cellLabel + ".columnKey");
        var column = columnByKey[cell.columnKey];
        runtime.assert(Boolean(column), "C-40 " + cellLabel + " references an unknown column");
        runtime.assert(cellKeys.indexOf(cell.columnKey) < 0, "C-40 " + rowLabel + " contains duplicate cells");
        cellKeys.push(cell.columnKey);
        if (column.type === "actions") {
          runtime.assert(!hasOwn(cell, "text") && !hasOwn(cell, "sortValue") && !hasOwn(cell, "tone") && !hasOwn(cell, "icon"), "C-40 action cells accept only columnKey and actions");
          runtime.assert(Array.isArray(cell.actions) && cell.actions.length <= 3, "C-40 " + cellLabel + ".actions supports zero to three text actions");
          var actionIds = [];
          cell.actions.forEach(function (action, actionIndex) {
            var actionLabel = cellLabel + ".actions[" + actionIndex + "]";
            assertPlainObject(action, actionLabel);
            assertKeys(action, ["id", "label", "tone", "disabled"], actionLabel);
            assertText(action.id, actionLabel + ".id");
            runtime.assert(actionIds.indexOf(action.id) < 0, "C-40 row action ids must be unique per row");
            actionIds.push(action.id);
            assertText(action.label, actionLabel + ".label");
            runtime.assert(actionTones.indexOf(action.tone) >= 0, "C-40 " + actionLabel + ".tone must be default or danger");
            runtime.assert(typeof action.disabled === "boolean", "C-40 " + actionLabel + ".disabled must be boolean");
          });
        } else {
          runtime.assert(!hasOwn(cell, "actions"), "C-40 non-action cells cannot contain actions");
          assertText(cell.text, cellLabel + ".text");
          if (hasOwn(cell, "sortValue")) runtime.assert(typeof cell.sortValue === "string" || typeof cell.sortValue === "number" && Number.isFinite(cell.sortValue), "C-40 " + cellLabel + ".sortValue must be string or finite number");
          runtime.assert(column.sortable || !hasOwn(cell, "sortValue"), "C-40 sortValue requires a sortable column");
          if (column.type === "status") {
            if (hasOwn(cell, "tone")) runtime.assert(statusTones.indexOf(cell.tone) >= 0, "C-40 " + cellLabel + ".tone is invalid");
            if (hasOwn(cell, "icon")) runtime.assert(cell.icon === null || typeof cell.icon === "string" && cell.icon.trim(), "C-40 " + cellLabel + ".icon must be a non-empty string or null");
          } else {
            runtime.assert(!hasOwn(cell, "tone") && !hasOwn(cell, "icon"), "C-40 tone/icon require a status column");
          }
        }
      });
    });
  }

  function assertPagination(pagination, structured) {
    assertPlainObject(pagination, "pagination");
    assertKeys(pagination, ["ownership", "total", "current", "pageSize"], "pagination");
    runtime.assert(pagination.ownership === "external" || pagination.ownership === "internal", "C-40 pagination.ownership must be external or internal");
    if (pagination.ownership === "external") {
      runtime.assert(Object.keys(pagination).length === 1, "C-40 external pagination accepts only ownership; render C-15 separately");
      return;
    }
    runtime.assert(structured, "C-40 internal pagination requires caller-owned columns and rows");
    assertPositiveInteger(pagination.total, "pagination.total");
    assertPositiveInteger(pagination.current, "pagination.current");
    assertPositiveInteger(pagination.pageSize, "pagination.pageSize");
    runtime.assert(pagination.current <= Math.max(1, Math.ceil(pagination.total / pagination.pageSize)), "C-40 pagination.current exceeds total pages");
  }

  function assertPublicProps(props) {
    runtime.assert(variants.indexOf(props.variant) >= 0, "C-40 variant is invalid");
    runtime.assert(densities.indexOf(props.density) >= 0, "C-40 density is invalid");
    assertText(props.ariaLabel, "ariaLabel");
    var hasColumns = hasOwn(props, "columns");
    var hasRows = hasOwn(props, "rows");
    runtime.assert(hasColumns === hasRows, "C-40 columns and rows must be supplied together");
    runtime.assert(!hasColumns || props.variant === "basic", "C-40 caller-owned columns/rows are supported by the basic variant");
    if (hasColumns) { assertColumns(props.columns); assertRows(props.rows, props.columns); }
    assertPagination(props.pagination, hasColumns);
    ["primaryLabel", "secondaryLabel", "searchPlaceholder", "searchLabel"].forEach(function (name) {
      if (!hasOwn(props, name)) return;
      runtime.assert(managementVariants.indexOf(props.variant) >= 0, "C-40 " + name + " is supported only by selection and editable variants");
      assertText(props[name], name);
    });
  }

  function sourceProps(props) {
    var result = { density: props.density, pagination: props.pagination };
    if (hasOwn(props, "columns")) {
      result.columns = props.columns;
      result.structuredRows = props.rows;
      result.toolbar = false;
      result.selectable = false;
      return result;
    }
    if (managementVariants.indexOf(props.variant) >= 0) {
      result.selectable = true;
      result.interactiveRows = true;
      ["primaryLabel", "secondaryLabel", "searchPlaceholder", "searchLabel"].forEach(function (name) { if (hasOwn(props, name)) result[name] = props[name]; });
      if (props.variant === "editable" && !hasOwn(props, "primaryLabel") && !hasOwn(props, "secondaryLabel")) {
        result.primaryLabel = "新增记录";
        result.secondaryLabel = "批量编辑";
      }
    }
    if (props.variant === "basic") result.more = true;
    if (props.variant === "fixed") { result.fixedColumns = true; result.more = true; }
    if (props.variant === "tree") { result.tree = true; result.expand = true; result.more = true; }
    if (props.variant === "grouped") { result.groupedHead = true; result.bordered = true; result.summary = true; result.more = true; }
    return result;
  }

  function bindPublicEvents(root, props) {
    function click(event) {
      var action = event.target.closest("[data-table-row-action]");
      if (action && root.contains(action) && !action.disabled) {
        runtime.emit(root, "b2b:table-row-action", { rowId: action.dataset.tableRowId, actionId: action.dataset.tableActionId, source: event.detail === 0 ? "keyboard" : "pointer" });
        return;
      }
      var paginationControl = event.target.closest("[data-pagination] [data-page], [data-pagination] [data-page-nav], [data-pagination] [data-page-jump]");
      if (paginationControl && root.contains(paginationControl)) {
        global.requestAnimationFrame(function () {
          var pagination = root.querySelector("[data-pagination]");
          runtime.emit(root, "b2b:table-page-change", { current: Number(pagination.dataset.currentPage), total: props.pagination.total, pageSize: props.pagination.pageSize, source: event.detail === 0 ? "keyboard" : "pointer" });
        });
      }
    }
    root.addEventListener("click", click);
    return function cleanup() { root.removeEventListener("click", click); };
  }

  adapter.define({
    id: "C-40",
    name: "dataTable",
    styles: styles,
    rawProps: true,
    defaults: { variant: "basic", density: "standard", pagination: { ownership: "external" }, ariaLabel: "数据表格" },
    render: function renderDataTable(props, H) {
      assertPublicProps(props);
      var source = sourceProps(props);
      return hasOwn(props, "columns") || managementVariants.indexOf(props.variant) >= 0 ? H.tableDemo(source) : H.sourceTableSpec(source);
    },
    bind: function bindDataTable(root, props) {
      var table = root.matches("table") ? root : root.querySelector("table");
      if (table) table.setAttribute("aria-label", props.ariaLabel);
      return bindPublicEvents(root, props);
    },
    update: function rejectDataTableUpdate() {
      throw new Error("C-40 does not support update(); destroy and recreate the instance with the next declared props");
    },
    validate: function validateDataTable(root, props) {
      var errors = [];
      var tables = root.matches("table") ? [root] : Array.from(root.querySelectorAll("table"));
      var table = tables[0];
      if (tables.length !== 1) errors.push("C-40 must own exactly one table");
      if (!table || !table.querySelector("thead") || !table.querySelector("tbody")) errors.push("C-40 table anatomy is incomplete");
      if (!root.querySelector("[data-table-live]")) errors.push("C-40 live region is missing");
      if (table && table.getAttribute("aria-label") !== props.ariaLabel) errors.push("C-40 table accessible label is missing");
      if (hasOwn(props, "columns") && table && table.querySelectorAll("thead th").length !== props.columns.length) errors.push("C-40 rendered column count mismatch");
      if (hasOwn(props, "rows") && root.querySelectorAll("[data-table-data-row]").length !== props.rows.length) errors.push("C-40 rendered row count mismatch");
      if (props.pagination.ownership === "external" && root.querySelector("[data-pagination]")) errors.push("C-40 external pagination must not render pagination");
      if (props.pagination.ownership === "internal" && root.querySelectorAll("[data-pagination]").length !== 1) errors.push("C-40 internal pagination must own exactly one pagination");
      return errors;
    }
  });
})(window);
