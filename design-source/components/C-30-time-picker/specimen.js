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
    var datePickerSpec = H.datePickerSpec;
    var timePickerSpec = H.timePickerSpec;
    var sourceTimePicker = H.sourceTimePicker;
        return row("使用规则", [
          cell("预约日程 / 提醒时间", timePickerSpec({ separate: false, value: "00:15" }))
        ], "用于选择符合格式要求的时间点；按业务精度选择时、分、秒") + row("组成要素", [
          cell("输入框 / 时间 / 时间 Icon / 清除 / 下拉选择器", timePickerSpec({ separate: true, value: "01:01" }))
        ], "输入框支持大中小尺寸；24 小时制使用 hh:mm 或 hh:mm:ss") + row("控件类型 · 同时选择时和分", [
          cell("间隔 ≥ 15min", timePickerSpec({ separate: false, value: "00:15" })),
          cell("Small", timePickerSpec({ separate: false, value: "00:00", size: "small" })),
          cell("Medium", timePickerSpec({ separate: false, value: "00:00", size: "medium" })),
          cell("Large", timePickerSpec({ separate: false, value: "00:00", size: "large" }))
        ], "合并选项建议使用 15、30 或 60 分钟间隔") + row("控件类型 · 独立选择时和分", [
          cell("Click", timePickerSpec({ separate: true, value: "00:00" })),
          cell("Hover left", timePickerSpec({ separate: true, value: "00:00", state: "hover-left" })),
          cell("Hover right", timePickerSpec({ separate: true, value: "00:00", state: "hover-right" })),
          cell("Selected", timePickerSpec({ separate: true, value: "00:00", open: false }))
        ], "小时跨度 1h；分钟使用 1min 或 5min，且能整除 60") + row("通用规则 · 输入方式", [
          cell("输入 hh:mm", timePickerSpec({ value: "16:30", open: false })),
          cell("下拉选择", timePickerSpec({ separate: true, value: "16:30" }))
        ], "非法或超出范围的输入恢复为上一有效时间；点击外部保存并收起") + row("12 小时制", [
          cell("时分合并 · 12:15 AM", timePickerSpec({ separate: false, twelve: true, value: "00:15" })),
          cell("时分独立 · PM / 01 / 01", timePickerSpec({ separate: true, twelve: true, value: "13:01" }))
        ], "默认跟随系统时间制度；无法识别时使用 24 小时制") + row("选择器状态", [
          cell("Default", timePickerSpec({ value: "", open: false })),
          cell("Hover", timePickerSpec({ value: "", open: false, state: "hover" })),
          cell("Selected", timePickerSpec({ value: "12:00", open: false, state: "selected" })),
          cell("Disabled", timePickerSpec({ value: "", open: false, state: "disabled" })),
          cell("Error", timePickerSpec({ value: "", open: false, state: "error" })),
          cell("No time icon", timePickerSpec({ value: "", open: false, noIcon: true }))
        ], "Hover、选中、禁用和错误必须同时通过边框与文本反馈") + row("选择秒（可选）", [
          cell("hh:mm:ss", timePickerSpec({ separate: true, seconds: true, value: "01:01:00" }))
        ], "精确到秒时增加秒列") + row("清除（可选）", [
          cell("支持空值", timePickerSpec({ separate: false, value: "01:01" }))
        ], "默认允许清除；清除后保留输入焦点") + row("禁用时间（可选）", [
          cell("显示连续禁用时间", timePickerSpec({ separate: false, value: "04:00", disabledBefore: 4 })),
          cell("隐藏禁用时间后的可选段", timePickerSpec({ separate: true, value: "04:00", disabledBefore: 4 }))
        ], "禁用时间可见但不可选择，或按场景隐藏") + row("选择日期＋时间", [
          cell("分别调用", '<div class="time-date-combo">' + datePickerSpec({ value: "2022-03-16", open: false }) + timePickerSpec({ separate: false, value: "12:00", open: false }) + "</div>"),
          cell("合并容器", sourceTimePicker({ variant: "with-date", value: "2022-03-16 01:01", open: true }))
        ], "需要分开调整时分别调用；需要同时调整时使用合并面板") + row("选择时间跨度", [
          cell("横线分隔", sourceTimePicker({ variant: "range", value: "12:00 - 18:00", open: false })),
          cell("结束项展示跨度", timePickerSpec({ separate: false, value: "12:30" }))
        ], "不单独提供时间跨度组件；第二端点不得早于第一端点") + row("选择器底部配置项（可选）", [
          cell("Cancel / Done", '<div class="time-calendar-combo is-footer-config">' + datePickerSpec({
            withTime: true,
            timeSeconds: false,
            hideShortcuts: true,
            cancelLabel: "Cancel",
            confirmLabel: "Done",
            value: "2022-03-06 00:00",
            year: 2022,
            month: 3,
            timeUnitLabels: { hour: "hr", minute: "min" },
            showTimeChecks: true,
            open: true
          }) + "</div>"),
          cell("Current Time", '<div class="time-calendar-combo is-footer-config">' + datePickerSpec({
            withTime: true,
            timeSeconds: false,
            currentTime: true,
            showActions: false,
            value: "2022-03-06 00:00",
            year: 2022,
            month: 3,
            timeUnitLabels: { hour: "hr", minute: "min" },
            showTimeChecks: true,
            open: true
          }) + "</div>")
        ], "大数据量或不能实时刷新时开启确认；Current Time 适用于精确到分钟");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantLabels = { time: "基础时间", range: "时间范围", "12-hour": "12 小时制", "24-hour": "24 小时制", "with-date": "日期＋时间" };

  function normalizeSelection(selection, changedKey) {
    if (selection.variant === "with-date") {
      selection.size = "32";
      selection.disabledBefore = "0";
    } else selection.footer = "false";
    if (selection.state === "disabled") selection.open = "false";
    if (changedKey !== "event") delete selection.actualValue;
    return selection;
  }
  function isSelectionAllowed(selection) {
    if (selection.state === "disabled" && selection.open !== "false") return false;
    if (selection.variant === "with-date" && (selection.size !== "32" || selection.disabledBefore !== "0")) return false;
    return true;
  }
  function invalidSelectionReason(selection) {
    if (selection.state === "disabled") return "Disabled 状态必须关闭面板";
    if (selection.variant === "with-date") return "日期＋时间的源码只提供 32px 且不公开禁用小时";
    return "该组合不在公开 Contract 中";
  }
  function defaultValue(selection) {
    if (selection.variant === "with-date") return selection.precision === "second" ? "2026-07-13 14:30:00" : "2026-07-13 14:30";
    if (selection.variant === "range") return selection.precision === "second" ? "09:00:00 - 18:00:00" : "09:00 - 18:00";
    return selection.precision === "second" ? "14:30:00" : "14:30";
  }
  function resolveSelection(selection) {
    var value = selection.actualValue || defaultValue(selection);
    var feedback = selection.state === "disabled" ? "当前禁用，不响应指针或键盘。" : selection.variant === "with-date" ? "可通过触发器、日期时间列、Current Time、确认、取消和 Escape 操作。" : "可通过触发器、时间列、鼠标滚轮、滚动条拖动、方向键、清除和 Escape 操作。";
    var props = {
      variant: selection.variant,
      state: selection.state,
      size: Number(selection.size),
      value: value,
      open: selection.open === "true",
      seconds: selection.precision === "second",
      clearable: selection.clearable === "true",
      disabledBefore: Number(selection.disabledBefore),
      label: variantLabels[selection.variant]
    };
    if (selection.variant === "with-date") props.footer = selection.footer === "true";
    return {
      category: selection.variant === "range" ? "时间范围" : selection.variant === "with-date" ? "日期时间组合" : "时间点",
      label: variantLabels[selection.variant] + " · " + selection.size + "px · " + selection.state,
      description: "当前值 " + value + "；" + (selection.precision === "second" ? "秒级精度" : "分钟精度") + "。Renderer 只调用 H.sourceTimePicker()，不重画触发器、列或日期面板。",
      interaction: feedback + " 公开事件在真实状态变化后同步当前代码和参数。",
      props: props,
      parameterKeys: Object.keys(props)
    };
  }

  var docsConfig = {
    id: "C-30",
    title: "Time Picker 时间选择器",
    introduction: "用于选择时间点、时间范围或日期时间。H.sourceTimePicker() 是五个 Contract 变体的唯一 canonical factory，并复用共享 time/date interaction。",
    categories: [
      { name: "时间点", description: "基础、12 小时与 24 小时模式支持尺寸、精度和禁用时段。" },
      { name: "时间范围", description: "两个 canonical 时间端点由统一范围容器组合，结束时间不得早于开始时间。" },
      { name: "日期时间组合", description: "复用 C-19 日期面板和 C-30 时间列，在同一面板完成确认。" }
    ],
    variants: [
      { key: "time", label: "Time", category: "时间点" },
      { key: "range", label: "Range", category: "时间范围" },
      { key: "12-hour", label: "12-hour", category: "时间点" },
      { key: "24-hour", label: "24-hour", category: "时间点" },
      { key: "with-date", label: "With date", category: "日期时间组合" }
    ],
    controlsEyebrow: "全部合法变体与交互",
    controlsHeading: "组合类型、尺寸、状态、精度与操作区",
    controlGroups: [
      { key: "variant", label: "类型", options: [
        { value: "time", label: "Time" }, { value: "range", label: "Range" }, { value: "12-hour", label: "12-hour" }, { value: "24-hour", label: "24-hour" }, { value: "with-date", label: "With date" }
      ] },
      { key: "state", label: "状态", note: "Hover / Focus 由真实操作到达", options: [
        { value: "default", label: "Default" }, { value: "selected", label: "Selected" }, { value: "disabled", label: "Disabled" }, { value: "error", label: "Error" }
      ] },
      { key: "size", label: "尺寸", options: [{ value: "28", label: "28px" }, { value: "32", label: "32px" }, { value: "40", label: "40px" }] },
      { key: "open", label: "面板", options: [{ value: "false", label: "Closed" }, { value: "true", label: "Open" }] },
      { key: "precision", label: "精度", options: [{ value: "minute", label: "Minute" }, { value: "second", label: "Second" }] },
      { key: "footer", label: "操作区", visibleWhen: function (selection) { return selection.variant === "with-date"; }, options: [{ value: "true", label: "Footer" }, { value: "false", label: "No footer" }] },
      { key: "clearable", label: "清除", options: [{ value: "true", label: "Clearable" }, { value: "false", label: "Fixed" }] },
      { key: "disabledBefore", label: "禁用小时", options: [{ value: "0", label: "None" }, { value: "9", label: "Before 09:00" }] }
    ],
    initialSelection: { variant: "range", state: "default", size: "32", open: "false", precision: "minute", footer: "false", clearable: "true", disabledBefore: "0" },
    variantCoverage: ["time", "range", "12-hour", "24-hour", "with-date"],
    normalizeSelection: normalizeSelection,
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function syncSelectionFromEvent(name, event, selection) {
      var detail = event.detail || {};
      if (name === "b2b:time-open" || name === "b2b:time-close") selection.open = detail.open ? "true" : "false";
      if (name === "b2b:time-change" || name === "b2b:time-confirm" || name === "b2b:time-clear") selection.actualValue = detail.value || defaultValue(selection);
      return normalizeSelection(selection, "event");
    },
    events: ["b2b:time-open", "b2b:time-close", "b2b:time-change", "b2b:time-confirm", "b2b:time-clear"],
    slotSelector: "#time-picker-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-30"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-30"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-30"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-30"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-30", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
