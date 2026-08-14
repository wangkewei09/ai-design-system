(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var paginationSpec = H.paginationSpec;
        return row("使用规则", [
          cell("适用", '<ul class="pagination-rule-list"><li>数据总量较大且需要分段浏览</li><li>用户需要知道当前页位置</li><li>需要稳定的前后翻页入口</li></ul>'),
          cell("不适用", '<ul class="pagination-rule-list is-avoid"><li>数据可在一屏完整展示</li><li>无限滚动更符合连续阅读</li><li>用分页掩盖筛选能力缺失</li></ul>')
        ], "分页只承担数据分组，不改变数据排序与筛选") + row("组成要素", [
          cell("总量 / 翻页 / 页码 / 省略号 / 每页条数 / 跳转", '<div class="pagination-anatomy">' + paginationSpec({ complete: true }) + '<ol><li>数据总量</li><li>前后翻页按钮</li><li>页码</li><li>省略号</li><li>每页条数选择器</li><li>跳转输入框</li></ol></div>')
        ], "源图标注编号只用于说明，不进入真实分页内容") + row("控件类型", [
          cell("普通分页", paginationSpec({ complete: true })),
          cell("小型分页", paginationSpec({ small: true, total: false, complete: false }))
        ], "普通分页用于完整控制，小型分页用于受限空间") + row("类型总览", [
          cell("Default", paginationSpec({ complete: true })),
          cell("Small", paginationSpec({ small: true, total: false }))
        ], "两种尺寸使用同一页码窗口和边界逻辑") + row("普通分页 · 使用场景", [
          cell("数据列表底部", '<div class="pagination-table-context"><div class="pagination-fake-table"><span></span><span></span><span></span><span></span><span></span></div>' + paginationSpec({ complete: true }) + "</div>")
        ], "用于数据量较大的列表、表格或查询结果") + row("普通分页 · 通用规则样式与尺寸说明", [
          cell("28×28px · 间距 4px", '<div class="pagination-measure"><span>28px / 4px</span>' + paginationSpec({ total: false }) + "</div>"),
          cell("三位页码自适应延伸", paginationSpec({ total: false, pages: [98, 99, 100, 101, 102], current: 100, totalPages: 200 })),
          cell("首尾边界禁用", paginationSpec({ total: false, pages: [1, 2, 3, 4, 5], current: 1 }))
        ], "数字按钮最小 28px；当前页 1px 主色描边") + row("普通分页 · 交互规则", [
          cell("常规翻页", paginationSpec({ total: false, current: 3 })),
          cell("省略号 Hover/Click 跳 5 页", paginationSpec({ total: false, current: 8, startEllipsis: true, pages: [8, 9, 10, 11, 12] })),
          cell("页码输入后 Enter 跳转", paginationSpec({ complete: true, current: 2 }))
        ], "操作后更新当前页、边界禁用状态和 aria-live") + row("小型分页 · 使用场景", [
          cell("空间受限的数据模块", '<div class="pagination-dashboard-context"><div><strong>235</strong><small>结构说明</small></div><div class="pagination-mini-chart"></div>' + paginationSpec({ small: true, total: false }) + "</div>")
        ], "用于卡片、图表或局部数据区，但不作为装饰") + row("小型分页 · 通用规则样式与尺寸说明", [
          cell("24×24px · 紧凑间距", '<div class="pagination-measure is-small"><span>24px</span>' + paginationSpec({ small: true, total: false }) + "</div>"),
          cell("最少页码", paginationSpec({ small: true, total: false, pages: [1, 2, 3], current: 1, endEllipsis: false, totalPages: 3 })),
          cell("最大页码窗口", paginationSpec({ small: true, total: false, pages: [4, 5, 6, 7, 8], current: 6, startEllipsis: true }))
        ], "小型分页只收缩尺寸，不删除边界和当前页反馈") + row("小型分页 · 交互规则", [
          cell("点击页码", paginationSpec({ small: true, total: false, current: 2 })),
          cell("Hover 省略号跳段", paginationSpec({ small: true, total: false, current: 8, startEllipsis: true, pages: [8, 9, 10, 11, 12] })),
          cell("末页下一页禁用", paginationSpec({ small: true, total: false, current: 20, pages: [16, 17, 18, 19, 20], endEllipsis: false }))
        ], "普通与小型分页使用同一交互模型");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "default-pagination", label: "Default" },
    { value: "small-pagination", label: "Small" },
    { value: "minimal", label: "Minimal" },
    { value: "with-page-size", label: "With page size" },
    { value: "with-jumper", label: "With jumper" }
  ];
  var variantCategories = {
    "default-pagination": "完整分页",
    "with-page-size": "完整分页",
    "with-jumper": "完整分页",
    "small-pagination": "紧凑分页",
    "minimal": "极简分页"
  };
  var variantDescriptions = {
    "default-pagination": "展示总量、前后翻页、连续页码与省略号，适合列表、表格和查询结果。",
    "small-pagination": "使用 24px 页码按钮压缩占用空间，保留当前页、边界禁用与页码窗口。",
    "minimal": "只保留前后翻页、页数状态与可选总量，适合窄区域和局部数据模块。",
    "with-page-size": "在完整分页后追加 canonical 每页条数选择器。",
    "with-jumper": "在完整分页后追加 canonical 页码跳转输入框。"
  };
  var parameterKeys = ["variant", "current", "totalPages", "pages", "showTotal", "totalText", "startEllipsis", "endEllipsis"];

  function baseWindow(variant, position) {
    var totalPages = variant === "small-pagination" ? 10 : 20;
    if (variant === "minimal") {
      return {
        current: position === "start" ? 1 : position === "end" ? totalPages : 3,
        totalPages: totalPages,
        pages: [],
        startEllipsis: false,
        endEllipsis: false
      };
    }
    if (position === "start") return { current: 1, totalPages: totalPages, pages: [1, 2, 3, 4, 5], startEllipsis: false, endEllipsis: true };
    if (position === "end") return { current: totalPages, totalPages: totalPages, pages: [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages], startEllipsis: true, endEllipsis: false };
    if (variant === "small-pagination") return { current: 5, totalPages: totalPages, pages: [3, 4, 5, 6, 7], startEllipsis: true, endEllipsis: true };
    return { current: 6, totalPages: totalPages, pages: [4, 5, 6, 7, 8], startEllipsis: true, endEllipsis: true };
  }

  function invalidSelectionReason(selection) {
    if (selection.total === "hidden" && selection.content === "long") return "隐藏总量时，长总量文案没有可观察结果";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var windowState = selection.runtimeVariant === selection.variant && selection.runtimePosition === selection.position
      ? {
        current: selection.current,
        totalPages: selection.totalPages,
        pages: selection.pages.slice(),
        startEllipsis: selection.startEllipsis,
        endEllipsis: selection.endEllipsis
      }
      : baseWindow(selection.variant, selection.position);
    var totalText = selection.content === "long" ? "共 12,345 条筛选结果" : "共 1000 条";
    var props = {
      variant: selection.variant,
      current: windowState.current,
      totalPages: windowState.totalPages,
      pages: windowState.pages,
      showTotal: selection.total === "visible",
      totalText: totalText,
      startEllipsis: windowState.startEllipsis,
      endEllipsis: windowState.endEllipsis
    };
    var positionLabel = { start: "首 页", middle: "中间页", end: "末 页" }[selection.position];
    var totalLabel = selection.total === "visible" ? (selection.content === "long" ? "长总量" : "标准总量") : "隐藏总量";
    var interaction = selection.variant === "minimal"
      ? "点击或使用 Enter / Space 翻页；边界禁用、aria-live 与 b2b:pagination-change 同步。"
      : selection.variant === "with-page-size"
        ? "页码、前后按钮和省略号触发一次 b2b:pagination-change；每页条数选择触发一次 b2b:pagination-page-size-change。"
        : selection.variant === "with-jumper"
          ? "页码、前后按钮、省略号与 Enter 跳转触发一次 b2b:pagination-change。"
        : "点击或使用 Enter / Space 选择页码；省略号按 5 页跳转，并同步当前页、页码窗口、边界禁用和 ARIA。";
    return {
      category: variantCategories[selection.variant],
      label: variantOptions.find(function (item) { return item.value === selection.variant; }).label + " · " + positionLabel + " · " + totalLabel,
      description: variantDescriptions[selection.variant] + " Hover / Pressed / Focus 通过真实鼠标与键盘操作到达。",
      interaction: interaction,
      props: props,
      parameterKeys: parameterKeys.slice()
    };
  }

  function syncSelectionFromEvent(name, event, selection) {
    if (name !== "b2b:pagination-change") return selection;
    var detail = event.detail || {};
    var next = Object.assign({}, selection);
    next.current = detail.current;
    next.totalPages = detail.totalPages;
    next.pages = (detail.pages || []).slice();
    next.startEllipsis = Boolean(detail.startEllipsis);
    next.endEllipsis = Boolean(detail.endEllipsis);
    next.position = detail.current === 1 ? "start" : detail.current === detail.totalPages ? "end" : "middle";
    next.runtimePosition = next.position;
    next.runtimeVariant = detail.variant;
    return next;
  }

  var docsConfig = {
    id: "C-15",
    title: "Pagination 分页",
    introduction: "用于把大量内容分成稳定页组；Renderer 负责 canonical 页码 anatomy、尺寸、边界、页码窗口、每页条数、跳转、焦点、ARIA 与公开事件，页面只提供真实总量文案和合法分页数据。",
    categories: [
      { name: "完整分页", description: "展示总量、页码窗口、省略号和边界控制；按业务需要分别追加每页条数或跳转输入。" },
      { name: "紧凑分页", description: "使用 24px 页码按钮，适合卡片、图表和受限空间的数据区域。" },
      { name: "极简分页", description: "只保留前后翻页与页数状态，减少窄区域中的视觉负担。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: variantCategories[item.value] };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Pagination",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "position", label: "当前页", options: [{ value: "start", label: "首页" }, { value: "middle", label: "中间页" }, { value: "end", label: "末页" }] },
      { key: "total", label: "总量", options: [{ value: "visible", label: "显示" }, { value: "hidden", label: "隐藏" }] },
      { key: "content", label: "总量文案", options: [{ value: "standard", label: "标准" }, { value: "long", label: "长文案" }] }
    ],
    initialSelection: { variant: "with-jumper", position: "middle", total: "visible", content: "standard" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: syncSelectionFromEvent,
    events: ["b2b:pagination-change", "b2b:pagination-page-size-change"],
    slotSelector: "#pagination-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-15"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-15"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-15"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-15"]');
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

  D.registerComponent("C-15", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
