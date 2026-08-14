(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function radioButtonStateMatrix() {
    var radioButtonGroup = H.radioButtonGroup;
    var columns = ["Normal", "Hover", "Active", "Disabled"];
    var rows = [
      ["Not selected", ["default", "hover", "active", "disabled"], -1],
      ["Selected", ["default", "hover", "active", "disabled"], 0]
    ];
    return '<div class="radio-button-state-matrix" role="table" aria-label="按钮型单选状态">' +
      '<div class="radio-button-state-row is-header" role="row"><span></span>' + columns.map(function (column) {
        return '<strong role="columnheader">' + column + "</strong>";
      }).join("") + "</div>" +
      rows.map(function (rowData) {
        return '<div class="radio-button-state-row" role="row"><strong role="rowheader">' + rowData[0] + "</strong>" +
          rowData[1].map(function (state) {
            return '<span role="cell">' + radioButtonGroup({
              labels: ["Option 1"],
              selected: rowData[2],
              state: state,
              size: "medium",
              className: "is-state-swatch",
              groupLabel: rowData[0] + " " + state
            }) + "</span>";
          }).join("") + "</div>";
      }).join("") + "</div>";
  }

  function calendarEvent(day, start, span, tone, title, time) {
    return '<button class="radio-calendar-event is-' + tone + '" type="button" style="--event-day:' + day + ";--event-start:" + start + ";--event-span:" + span + '" aria-label="' + title + " " + time + '"><strong>' + title + "</strong><span>" + time + "</span></button>";
  }

  function radioCalendarDemo() {
    var radioButtonGroup = H.radioButtonGroup;
    var days = [
      ["SUN", "23"], ["MON", "24"], ["Tuesday", "25"], ["Wednesday", "26"],
      ["Thursday", "27"], ["Fri", "28"], ["Saturday", "29"]
    ];
    var events = [
      calendarEvent(4, 0, 1, "orange", "Team sync", "08:00 – 09:00"),
      calendarEvent(2, 1, 1, "blue", "UI Review", "09:00 – 10:00"),
      calendarEvent(3, 1, 1, "orange", "Team sync", "09:00 – 10:00"),
      calendarEvent(5, 1, 1, "blue", "UI Review", "09:00 – 10:00"),
      calendarEvent(2, 3, 2, "orange", "Team sync", "11:00 – 13:00"),
      calendarEvent(4, 3, 0.5, "blue", "Team sync", "11:00 – 11:30"),
      calendarEvent(6, 3, 1, "blue", "UI Review", "11:00 – 12:00"),
      calendarEvent(3, 4, 1, "blue", "UI Review", "12:00 – 13:00"),
      calendarEvent(5, 4, 1, "blue", "Team sync", "12:00 – 13:00"),
      calendarEvent(2, 5, 0.5, "blue", "Team sync", "13:00 – 13:30"),
      calendarEvent(4, 5, 2, "orange", "Team sync", "13:00 – 15:00"),
      calendarEvent(6, 5, 1, "blue", "UI Review", "13:00 – 14:00"),
      calendarEvent(6, 7, 1, "orange", "Team sync", "15:00 – 16:00")
    ].join("");
    return '<div class="radio-context-demo" data-radio-calendar data-view="Week">' +
      '<header><div class="radio-calendar-toolbar"><button type="button" data-radio-calendar-today>Today</button>' +
      '<span class="radio-calendar-nav"><button type="button" data-radio-calendar-step="-1" aria-label="上个月"><span class="b2b-icon" aria-hidden="true">chevron_left</span></button><button type="button" data-radio-calendar-step="1" aria-label="下个月"><span class="b2b-icon" aria-hidden="true">chevron_right</span></button></span>' +
      '<strong data-radio-calendar-month data-year="2021" data-month="5">June 2021</strong></div>' +
      radioButtonGroup({
        labels: ["Sun", "Week", "Month"],
        values: ["Sun", "Week", "Month"],
        selected: 1,
        size: "medium",
        className: "radio-calendar-view",
        groupLabel: "日历视图",
        dataAttrs: "data-radio-calendar-view"
      }) + "</header>" +
      '<div class="radio-calendar-days"><span class="radio-calendar-zone">GMT + 8</span>' + days.map(function (day, index) {
        return '<span class="' + (index === 3 ? "is-current" : "") + '"><small>' + day[0] + "</small><strong>" + day[1] + "</strong></span>";
      }).join("") + "</div>" +
      '<div class="radio-calendar-body"><div class="radio-calendar-times">' +
      ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"].map(function (time, index) { return '<span style="--time-index:' + (index + 1) + '">' + time + "</span>"; }).join("") +
      '</div><div class="radio-calendar-grid" aria-live="polite">' + events + '<span class="radio-calendar-now"><i></i><b>10:22</b></span></div></div></div>';
  }

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var input = H.input;
    var radioOption = H.radioOption;
    var radioGroupSpec = H.radioGroupSpec;
    var radioStateMatrix = H.radioStateMatrix;
    var radioButtonGroup = H.radioButtonGroup;
        return row("使用规则", [
          cell("直接比较后单选", '<ul class="radio-rule-list"><li>所有选项默认可见</li><li>适合约 6 项以内</li><li>点击新选项后旧选项自动取消</li></ul>'),
          cell("与下拉选择器区分", '<ul class="radio-rule-list"><li>选项需要快速比较：单选框</li><li>选项较多或需节省空间：下拉</li><li>不使用单选表达多选</li></ul>')
        ], "从一组直接展开的互斥选项中选择一个") + row("组成要素", [
          cell("单选框 / 选项描述", '<div class="radio-anatomy">' + radioOption("Option text", "not-selected", { name: "anatomy" }) + '<ol><li>单选框</li><li>选项描述</li></ol></div>')
        ], "源图红色编号仅用于解释，不进入真实组件") + row("控件类型", [
          cell("基础单选", radioGroupSpec({ labels: ["最小请假单位：按天", "按半天", "按小时"] })),
          cell("按钮型单选", radioButtonGroup({ labels: ["日", "周", "月"] }))
        ], "基础单选强调互斥选择；按钮型单选强调选项本身") + row("基础单选 · 状态说明", [
          cell("未选 / 已选完整状态矩阵", radioStateMatrix(), "is-wide")
        ], "Normal、Hover、Pressed、Focus、Disabled、Error 均明确区分") + row("基础单选 · 点击区域", [
          cell("整块标签可点击 · 热区至少 22px", '<div class="radio-hit-demo"><span>' + radioOption("Option text", "not-selected", { name: "hit" }) + '</span><span class="is-control-only">' + radioOption("", "not-selected", { name: "hit-only" }) + "</span></div>")
        ], "视觉控件仍固定为 16×16px，热区由标签内容决定") + row("基础单选 · 尺寸与排列", [
          cell("16×16px · 14px 文本 · 8px 图文间距", '<div class="radio-measure">' + radioOption("Option text", "selected", { name: "measure" }) + '<span>16 / 14 / 8px</span></div>'),
          cell("纵向 · 8px", radioGroupSpec({})),
          cell("横向 · 24px", radioGroupSpec({ horizontal: true }))
        ], "优先纵向排列；文本较短且空间受限时才横排") + row("基础单选 · 位置说明", [
          cell("多行文字与首行上下居中", radioGroupSpec({ labels: ["This is the option description content.", "This is the option description content, this is the option description content.", "This is the option description content, this is the option description content, this is the option description content."], long: true })),
          cell("列表段落整体上下居中", radioGroupSpec({ list: true, labels: ["This is the option description content, this is the option description content, this is the option description content.", "This is the option description content, this is the option description content, this is the option description content."], long: true }))
        ], "大多数场景控件对齐首行；列表场景与整段文字垂直居中") + row("按钮型单选 · 尺寸说明", [
          cell("从左至右依次为 small、medium、large", '<div class="radio-button-size-row">' +
            radioButtonGroup({ size: "small", groupLabel: "Small 按钮型单选" }) +
            radioButtonGroup({ size: "medium", groupLabel: "Medium 按钮型单选" }) +
            radioButtonGroup({ size: "large", groupLabel: "Large 按钮型单选" }) + "</div>", "is-wide")
        ], "三种尺寸保持同一选中与焦点语义") + row("按钮型单选 · 状态说明", [
          cell("未选 / 已选状态矩阵", radioButtonStateMatrix(), "is-wide")
        ], "未选与已选的交互状态分别完整呈现，点击时不位移") + row("按钮型单选 · 使用场景", [
          cell("日 / 周 / 月视图切换", radioCalendarDemo(), "is-wide")
        ], "用于有限的同层级视图或模式切换，不替代全局导航") + row("长文本缺省规则", [
          cell("正确 · 省略 + Tooltip", radioButtonGroup({ labels: ["Business Team", "Project Members with a very long name"] })),
          cell("避免 · 折行超出容器", '<div class="radio-button-group is-medium is-invalid-wrap"><label class="radio-button"><input type="radio"><span>Business Team</span></label><label class="radio-button"><input type="radio"><span>Project Members with a very long name</span></label></div>')
        ], "按钮内保持单行，超出显示省略号并通过 title/Tooltip 提供完整内容") + row("系统状态与响应式", [
          cell("键盘方向键切换", radioGroupSpec({ horizontal: true })),
          cell("窄屏横排可转纵排", '<div class="radio-mobile-rule">横向 24px → 窄屏纵向 8px · 不删除选项</div>')
        ], "原生 Radio 保留 Tab 与方向键语义；焦点必须清晰可见");
  }

  var variantOptions = [
    { value: "基础单选", label: "基础单选" },
    { value: "按钮型单选", label: "按钮型单选" }
  ];

  var variantCategories = {
    "基础单选": "直接比较",
    "按钮型单选": "同层级模式"
  };

  function invalidSelectionReason(selection) {
    if (selection.variant === "基础单选" && selection.size !== "medium") return "基础单选固定使用 16px 源控件，不支持按钮尺寸";
    if (selection.variant === "基础单选" && selection.disabled === "disabled") return "基础单选完整 factory 未公开受控 disabled 组合";
    if (selection.variant === "基础单选" && selection.content === "button-long") return "按钮长文案省略只适用于按钮型单选";
    if (selection.variant === "按钮型单选" && selection.layout !== "vertical") return "按钮型单选不使用基础单选的横向 / 列表排列参数";
    if (selection.variant === "按钮型单选" && selection.content === "multiline") return "按钮型单选保持单行省略，不使用多行对齐";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function selectedIndex(value) {
    return { none: -1, first: 0, second: 1, third: 2 }[value];
  }

  function contentData(variant, content) {
    if (variant === "按钮型单选") {
      if (content === "button-long") {
        return {
          labels: ["Business Team", "Project Members with a very long name", "External Partners"],
          values: ["business", "project-members", "external"]
        };
      }
      return { labels: ["日", "周", "月"], values: ["day", "week", "month"] };
    }
    if (content === "multiline") {
      return {
        labels: [
          "仅工作日接收提醒",
          "工作日与节假日均接收提醒，并保留完整的业务说明",
          "不接收提醒"
        ],
        values: []
      };
    }
    return { labels: ["按创建时间排序", "按更新时间排序", "按名称排序"], values: [] };
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var data = contentData(selection.variant, selection.content);
    var index = selectedIndex(selection.selected);
    var groupLabel = selection.variant === "按钮型单选" ? "日历视图" : "排序方式";
    var props = selection.variant === "按钮型单选"
      ? {
          variant: selection.variant,
          labels: data.labels,
          values: data.values,
          selected: index,
          size: selection.size,
          disabled: selection.disabled === "disabled",
          groupLabel: groupLabel
        }
      : {
          variant: selection.variant,
          labels: data.labels,
          selected: index,
          layout: selection.layout,
          long: selection.content === "multiline",
          groupLabel: groupLabel
        };
    var layoutLabel = { vertical: "纵向 8px", horizontal: "横向 24px", list: "列表段落" }[selection.layout];
    var sizeLabel = { small: "Small", medium: "Medium", large: "Large" }[selection.size];
    var selectedLabel = { none: "未选择", first: "第一项", second: "第二项", third: "第三项" }[selection.selected];
    return {
      category: variantCategories[selection.variant],
      label: selection.variant + " · " + (selection.variant === "基础单选" ? layoutLabel : sizeLabel) + " · " + selectedLabel,
      description: selection.variant === "基础单选"
        ? "固定 16×16px 控件与 14px 文案；可见排列在纵向、横向和列表之间切换，多行文案保持源 factory 的首行对齐。"
        : "突出同层级选项，Small / Medium / Large 三档高度和长文案省略均由原 radioButtonGroup() 样式负责。",
      interaction: selection.disabled === "disabled"
        ? "禁用态保留选中语义但不提交变更；通过切换状态恢复真实指针和键盘操作。"
        : "点击标签或使用方向键切换；按钮型额外支持 Home / End。每次提交只派发一次 b2b:radio-change。",
      props: props,
      parameterKeys: selection.variant === "基础单选"
        ? ["variant", "labels", "selected", "layout", "long", "groupLabel"]
        : ["variant", "labels", "values", "selected", "size", "disabled", "groupLabel"]
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (name !== "b2b:radio-change" || !event.detail) return selection;
    var index = Number(event.detail.selectedIndex);
    var selected = Object.assign({}, selection);
    selected.selected = index < 0 ? "none" : ["first", "second", "third"][index] || "none";
    return selected;
  }

  var docsConfig = {
    id: "C-22",
    title: "Radio 单选框",
    introduction: "用于不超过约 6 个、需要直接比较的互斥选项；Renderer 复用既有 radioGroupSpec() / radioButtonGroup()，负责源码样式、原生选择、方向键、焦点、ARIA 与 b2b:radio-change，页面只提供业务选项并监听公开结果。",
    categories: [
      { name: "直接比较", description: "基础单选让所有选项持续可见，适合排序、偏好和互斥配置。" },
      { name: "同层级模式", description: "按钮型单选突出有限的同级视图或模式，不替代导航。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: variantCategories[item.value] };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按独立维度选择，操作真实 Radio",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "layout", label: "排列", options: [{ value: "vertical", label: "纵向" }, { value: "horizontal", label: "横向" }, { value: "list", label: "列表" }] },
      { key: "size", label: "尺寸", options: [{ value: "small", label: "Small" }, { value: "medium", label: "Medium" }, { value: "large", label: "Large" }] },
      { key: "disabled", label: "状态", note: "Hover / Focus / Pressed 请直接操作组件", options: [{ value: "enabled", label: "Enabled" }, { value: "disabled", label: "Disabled" }] },
      { key: "selected", label: "选择", options: [{ value: "none", label: "未选择" }, { value: "first", label: "第一项" }, { value: "second", label: "第二项" }, { value: "third", label: "第三项" }] },
      { key: "content", label: "内容", options: [{ value: "standard", label: "标准文案" }, { value: "multiline", label: "多行说明" }, { value: "button-long", label: "按钮长文案" }] }
    ],
    initialSelection: { variant: "基础单选", layout: "vertical", size: "medium", disabled: "enabled", selected: "first", content: "standard" },
    variantCoverage: ["基础单选", "按钮型单选"],
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:radio-change"],
    slotSelector: "#radio-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-22"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-22"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-22"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-22"]');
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
  D.registerComponent("C-22", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
