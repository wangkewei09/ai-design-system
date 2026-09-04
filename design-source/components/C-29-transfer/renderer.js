(function registerTransferRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-29 renderer requires components/runtime/core.js");

  var variants = ["列表", "树结构", "分组结构", "自定义选项", "自定义已选项"];
  var itemKeys = ["label", "type", "level", "branch", "expanded", "partial"];

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function itemLabel(item) {
    return typeof item === "string" ? item : item.label;
  }

  function isGroup(item) {
    return item && typeof item === "object" && item.type === "group";
  }

  function optionItems(items) {
    return items.filter(function (item) { return !isGroup(item); });
  }

  function selectedValues(root) {
    return Array.from(root.querySelectorAll("[data-transfer-selected]")).map(function (item) {
      return item.dataset.value;
    });
  }

  function sameOrder(left, right) {
    return left.length === right.length && left.every(function (value, index) { return value === right[index]; });
  }

  function sameSet(left, right) {
    return sameOrder(left.slice().sort(), right.slice().sort());
  }

  function assertItem(item, index, props, labels) {
    runtime.assert(typeof item === "string" || item && typeof item === "object" && !Array.isArray(item), "C-29 item " + index + " must be a string or object");
    if (typeof item === "object") {
      var unknown = Object.keys(item).filter(function (key) { return itemKeys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, "C-29 item " + index + " received unsupported fields: " + unknown.join(", "));
    }
    var label = itemLabel(item);
    runtime.assert(typeof label === "string" && label.trim(), "C-29 item label cannot be empty at index " + index);
    runtime.assert(labels.indexOf(label) < 0, "C-29 item labels must be unique: " + label);
    labels.push(label);

    if (typeof item === "string") return;
    if (hasOwn(item, "type")) runtime.assert(item.type === "group", "C-29 item.type only supports group");
    if (hasOwn(item, "level")) runtime.assert(Number.isInteger(item.level) && item.level >= 0 && item.level <= 3, "C-29 item.level must be an integer from 0 to 3");
    ["branch", "expanded", "partial"].forEach(function (key) {
      if (hasOwn(item, key)) runtime.assert(typeof item[key] === "boolean", "C-29 item." + key + " must be boolean");
    });
    if (hasOwn(item, "expanded") || hasOwn(item, "partial")) runtime.assert(item.branch === true, "C-29 expanded/partial items must be branches");
    if (isGroup(item)) runtime.assert(Object.keys(item).every(function (key) { return key === "type" || key === "label"; }), "C-29 group headings only support type and label");
    if (props.variant !== "树结构") runtime.assert(!hasOwn(item, "level") && !hasOwn(item, "branch") && !hasOwn(item, "expanded") && !hasOwn(item, "partial"), "C-29 tree item fields require 树结构 variant");
    if (props.variant !== "分组结构") runtime.assert(!isGroup(item), "C-29 group headings require 分组结构 variant");
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-29 variant");
    runtime.assert(Array.isArray(props.items), "C-29 items must be an array");
    runtime.assert(Array.isArray(props.selected), "C-29 selected must be an array");
    runtime.assert(typeof props.compact === "boolean", "C-29 compact must be boolean");
    runtime.assert(typeof props.customHeader === "string", "C-29 customHeader must be a string");
    runtime.assert(typeof props.targetHeader === "string", "C-29 targetHeader must be a string");

    var labels = [];
    props.items.forEach(function (item, index) { assertItem(item, index, props, labels); });
    var selectableLabels = optionItems(props.items).map(itemLabel);
    props.selected.forEach(function (value) {
      runtime.assert(typeof value === "string" && selectableLabels.indexOf(value) >= 0, "C-29 selected label must match a selectable item: " + String(value));
    });
    runtime.assert(new Set(props.selected).size === props.selected.length, "C-29 selected labels must be unique");

    if (props.variant === "树结构") {
      runtime.assert(props.items.length === 0 || props.items.some(function (item) { return typeof item === "object" && hasOwn(item, "level"); }), "C-29 树结构 requires level evidence when items are present");
    }
    if (props.variant === "分组结构") {
      runtime.assert(props.items.length === 0 || props.items.some(isGroup), "C-29 分组结构 requires at least one group heading when items are present");
    }
    if (props.variant !== "自定义已选项") {
      runtime.assert(!props.customHeader && !props.targetHeader, "C-29 custom headers require 自定义已选项 variant");
    }
  }

  function sourceProps(props) {
    return {
      items: props.items,
      selected: props.selected,
      compact: props.compact,
      customRow: props.variant === "自定义选项",
      draggable: props.variant === "自定义已选项",
      customHeader: props.variant === "自定义已选项" ? props.customHeader : "",
      targetHeader: props.variant === "自定义已选项" ? props.targetHeader : ""
    };
  }

  function eventDetail(props, selected) {
    return {
      variant: props.variant,
      selected: selected.slice(),
      count: selected.length
    };
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    root.dataset.compact = String(props.compact);
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "穿梭框");
    var source = root.querySelector(".transfer-source");
    var target = root.querySelector(".transfer-target");
    if (source) {
      source.setAttribute("role", "group");
      source.setAttribute("aria-label", "全部选项");
    }
    if (target) {
      target.setAttribute("role", "group");
      target.setAttribute("aria-label", "已选项");
    }

    var previous = selectedValues(root);
    var scheduled = false;
    function flush() {
      scheduled = false;
      var next = selectedValues(root);
      if (sameOrder(next, previous)) return;
      if (sameSet(next, previous)) {
        runtime.emit(root, "b2b:transfer-reorder", Object.assign(eventDetail(props, next), { order: next.slice() }));
      } else {
        runtime.emit(root, "b2b:transfer-change", eventDetail(props, next));
      }
      previous = next;
    }
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root.querySelector("[data-transfer-target-list]"), { childList: true });

    function onInput(event) {
      if (!event.target.matches("[data-transfer-search]")) return;
      global.queueMicrotask(function () {
        runtime.emit(root, "b2b:transfer-search", {
          variant: props.variant,
          query: event.target.value,
          visibleCount: Array.from(root.querySelectorAll("[data-transfer-choice]")).filter(function (choice) {
            return !choice.closest(".transfer-choice").hidden;
          }).length
        });
      });
    }
    root.addEventListener("input", onInput);
    return function cleanup() {
      observer.disconnect();
      root.removeEventListener("input", onInput);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-29",
    name: "transfer",
    styles: ["C-29-transfer/styles.css", "C-11-checkbox/styles.css", "C-21-input/styles.css", "C-42-tag/styles.css"],
    defaults: {
      variant: "列表",
      items: ["选项 1", "选项 2", "选项 3"],
      selected: [],
      compact: false,
      customHeader: "",
      targetHeader: ""
    },
    render: function render(props, H) {
      assertProps(props);
      return H.transferSpec(sourceProps(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-29 transfer does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var choices = Array.from(root.querySelectorAll("[data-transfer-choice]"));
      var selected = selectedValues(root);
      var selectableLabels = optionItems(props.items).map(itemLabel);
      if (!root.matches(".source-transfer[data-transfer]")) errors.push("C-29 root must preserve source-transfer anatomy");
      if (root.querySelectorAll(":scope > section").length !== 2 || !root.querySelector(".transfer-source") || !root.querySelector(".transfer-target")) errors.push("C-29 two-section anatomy is incomplete");
      if (!root.querySelector("[data-transfer-search]") || !root.querySelector("[data-transfer-all]") || !root.querySelector("[data-transfer-selected-count]") || !root.querySelector("[data-transfer-total-count]") || !root.querySelector("[data-transfer-source-list]") || !root.querySelector("[data-transfer-target-list]")) errors.push("C-29 search, select-all count or list anatomy is incomplete");
      if (choices.length !== selectableLabels.length) errors.push("C-29 selectable item count mismatch");
      if (selected.some(function (value) { return selectableLabels.indexOf(value) < 0; })) errors.push("C-29 rendered selection contains an unknown item");
      if (root.querySelectorAll("[data-transfer-selected]").length !== selected.length) errors.push("C-29 selected row count mismatch");
      if (props.variant === "树结构" && props.items.length && !root.querySelector(".transfer-choice.is-tree")) errors.push("C-29 tree variant lacks tree anatomy");
      if (props.variant === "分组结构" && props.items.length && root.querySelectorAll(".transfer-group-title").length !== props.items.filter(isGroup).length) errors.push("C-29 grouped variant heading count mismatch");
      if (props.variant === "自定义选项" && props.items.length && !root.querySelector(".transfer-choice-copy.is-rich")) errors.push("C-29 custom option variant lacks rich row anatomy");
      if (props.variant === "自定义已选项" && selected.length && root.querySelectorAll("[data-transfer-selected][draggable='true']").length !== selected.length) errors.push("C-29 custom selected variant lacks draggable selected rows");
      if (root.classList.contains("is-compact") !== props.compact) errors.push("C-29 compact class mismatch");
      if (root.getAttribute("role") !== "group" || root.getAttribute("aria-label") !== "穿梭框") errors.push("C-29 root ARIA metadata mismatch");
      return errors;
    }
  });
})(window);
