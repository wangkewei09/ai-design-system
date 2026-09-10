(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var timelineSpec = H.timelineSpec;

    function comparison(leftLabel, left, rightLabel, right) {
      return '<div class="timeline-compare-columns"><section><h4>' + leftLabel + "</h4>" + left + '</section><section><h4>' + rightLabel + "</h4>" + right + "</section></div>";
    }

    function customNodeIcon(type) {
      if (type === "smile") {
        return '<svg class="timeline-custom-icon" viewBox="0 0 12 12" fill="none" aria-hidden="true"><circle cx="4" cy="4.5" r=".8" fill="currentColor"/><circle cx="8" cy="4.5" r=".8" fill="currentColor"/><path d="M3.4 7.2c.7 1 1.55 1.5 2.6 1.5s1.9-.5 2.6-1.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>';
      }
      return '<svg class="timeline-custom-icon" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2.25V6h3.15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }

    function compactStates(dotOnly, validationOnly) {
      var states = validationOnly
        ? [["Success", "success"], ["Warning", "warning"], ["Error", "error"]]
        : [["Done", "done"], ["Current", "current"], ["Notarrived", "waiting"], ["Loading", "loading"]];
      return timelineSpec({
        spacing: "small",
        items: states.map(function (item) {
          return { title: item[0], state: item[1], dot: dotOnly, time: false, description: false };
        })
      });
    }

    var fullBasicItems = [
      { title: "Event node", state: "done" },
      { title: "Event node", state: "done", description: false },
      { title: false, state: "done", description: "Description information" },
      { title: "Event node", state: "done", time: false, description: false }
    ];
    var combinationItems = [
      { title: "Event node", state: "done", tag: "Tag", avatars: ["A", "B", "C", "D", "E"], avatarOverflow: 99 },
      { title: "Event node", state: "done", tag: "Tag", person: "Dorothy Liu" },
      { title: false, state: "done", tag: "Tag", person: "Dorothy Liu", time: false, description: "Description information", inline: true }
    ];
    var customNodeStrip = '<div class="timeline-custom-node-strip">' +
      '<span><i class="is-done">' + customNodeIcon("smile") + "</i>Done</span>" +
      '<span><i class="is-current">' + customNodeIcon("smile") + "</i>Current</span>" +
      '<span><i class="is-waiting">' + customNodeIcon("clock") + "</i>Notarrived</span>" +
      "</div>";

    return row("何时使用", [
      cell("一系列信息按时间垂直排序", timelineSpec({}))
    ], "用于事件追溯，记录应详细清晰；不同于步骤条的简短操作指引") +
      row("时间轴与步骤条区别", [
        cell("时间轴 · 陈述句 / 事件追溯 / 时间点重要", timelineSpec({ items: [{ title: "订单已提交" }, { title: "商品出库" }] })),
        cell("步骤条 · 祈使句 / 表单流程 / 节点尽量少", '<div class="timeline-step-compare"><span>1 选择收货地址</span><span>2 填写支付信息</span></div>')
      ]) +
      row("组成要素", [
        cell("连接线 / 节点标签 / 标题 / 时间", '<div class="timeline-anatomy">' + timelineSpec({}) + '<ol><li>连接线</li><li>圆点或自定义图标节点</li><li>节点标题</li><li>节点时间</li></ol></div>')
      ], "标题建议 2–7 个字；时间组合按场景配置；支持正序或倒序") +
      row("控件类型 · 按结构分类", [
        cell("右侧结构", timelineSpec({ layout: "right" })),
        cell("左右结构", timelineSpec({ layout: "alternate", items: [{ title: "Event node" }, { title: "Event node" }, { title: "Event node" }] }))
      ]) +
      row("控件类型 · 按属性分类", [
        cell("连续时间轴 · 有预设节点", timelineSpec({ items: [{ title: "Done", state: "done" }, { title: "Current", state: "current" }, { title: "Notarrived", state: "waiting", timePrefix: false }] })),
        cell("断点时间轴 · 节点无限累计", timelineSpec({ breakpoint: true, items: [{ title: "Operation record", dot: true }, { title: "Operation record", dot: true }, { title: "Current", state: "current", dot: true }, { title: "Notarrived", state: "waiting", dot: true, timePrefix: false }] }))
      ]) +
      row("控件类型 · 含校验节点", [
        cell("图标节点 / 圆点节点", comparison(
          "Icon",
          timelineSpec({ items: [{ title: "Success", state: "success" }, { title: "Error", state: "error" }, { title: "Warning", state: "warning" }, { title: "Loading", state: "loading", timePrefix: false }] }),
          "Dot",
          timelineSpec({ items: [{ title: "Success", state: "success", dot: true }, { title: "Error", state: "error", dot: true }, { title: "Warning", state: "warning", dot: true }, { title: "Loading", state: "loading", dot: true, timePrefix: false }] })
        ), "is-wide")
      ]) +
      row("常用时间轴信息组合 · 单侧", [
        cell("Basic / Combination", comparison("basic", timelineSpec({ items: fullBasicItems }), "Combination", timelineSpec({ items: combinationItems })), "is-wide")
      ]) +
      row("常用时间轴信息组合 · 双侧", [
        cell("Basic / Combination", comparison("basic", timelineSpec({ layout: "alternate", items: fullBasicItems }), "Combination", timelineSpec({ layout: "alternate", items: combinationItems })), "is-wide")
      ]) +
      row("规则说明 · 无需校验节点", [
        cell("图标节点 / 圆点节点", comparison("Icon", compactStates(false, false), "Dot", compactStates(true, false)), "is-wide")
      ], "已完成、当前、未到达、次要和加载中必须可区分") +
      row("规则说明 · 校验节点", [
        cell("图标节点 / 圆点节点", comparison("Icon", compactStates(false, true), "Dot", compactStates(true, true)), "is-wide")
      ], "失败节点可允许重试或直接终止流程，必须由业务定义") +
      row("规则说明 · 自定义节点", [
        cell("自定义 Icon", customNodeStrip, "is-wide")
      ], "自定义图标保持 20px 节点盒与文字基线一致") +
      row("尺寸说明", [
        cell("紧凑型 · 16px", timelineSpec({ spacing: "small", items: [{ title: "Event node", state: "done" }, { title: "Event node", state: "done" }, { title: "Current", state: "current" }] })),
        cell("普通型 · 24px", timelineSpec({ spacing: "medium", items: [{ title: "Event node", state: "done" }, { title: "Event node", state: "done" }, { title: "Current", state: "current" }] })),
        cell("宽松型 · 32px", timelineSpec({ spacing: "large", items: [{ title: "Event node", state: "done" }, { title: "Event node", state: "done" }, { title: "Current", state: "current" }] }))
      ], "时间轴宽度自适应；节点文字尽量不换行；上下间距遵循 4N") +
      row("折叠交互说明", [
        cell("Normal · 点击展开", timelineSpec({ collapsible: true, items: [{ title: "Event node" }, { title: "Event node" }, { title: "Event node" }, { title: "Event node" }, { title: "Event node" }] })),
        cell("Hover", '<div class="timeline-demo-hover">' + timelineSpec({ collapsible: true, items: [{ title: "Event node" }, { title: "Event node" }, { title: "Event node" }, { title: "Event node" }] }) + "</div>"),
        cell("Loading", timelineSpec({ items: [{ title: "Event node" }, { title: "Event node" }, { title: "正在展开", state: "loading", time: false, description: false }] }))
      ], "可折叠末端多个节点，节点数量按场景定义");
  }

  var variantOptions = [
    { value: "vertical", label: "Vertical", category: "常规时间轴" },
    { value: "horizontal", label: "Horizontal", category: "常规时间轴" },
    { value: "alternate", label: "Alternate", category: "双侧时间轴" },
    { value: "breakpoint", label: "Breakpoint", category: "断点时间轴" }
  ];

  var contentOptions = {
    standard: [
      { title: "提交申请", state: "done", time: "2026-08-10 09:30", description: "申请已提交" },
      { title: "主管审批", state: "current", time: "2026-08-10 10:20", description: "等待主管审批" },
      { title: "财务复核", state: "waiting", time: "2026-08-11", description: "尚未开始" },
      { title: "流程完成", state: "waiting", time: false, description: "完成后自动通知申请人" }
    ],
    validation: [
      { title: "校验通过", state: "success", description: "数据完整" },
      { title: "需要确认", state: "warning", description: "部分信息待确认" },
      { title: "处理失败", state: "error", description: "请检查失败原因" },
      { title: "正在重试", state: "loading", time: false, description: "系统正在重新处理" }
    ],
    combination: [
      { title: "创建项目", state: "done", person: "Maya", tag: "已完成", description: "项目创建完成" },
      { title: "邀请成员", state: "success", avatars: ["L", "J", "W"], avatarOverflow: 5, description: "成员已加入" },
      { title: "配置权限", state: "warning", person: "Linda", tag: "待处理", description: "部分权限需要确认" },
      { title: false, state: "waiting", person: "Dorothy Liu", tag: "排队中", time: false, description: "等待发布", inline: true }
    ],
    dots: [
      { title: "项目启动", state: "done", dot: true },
      { title: "方案评审", state: "success", dot: true },
      { title: "交付验收", state: "current", dot: true },
      { title: "项目完成", state: "waiting", dot: true }
    ]
  };

  function cloneItems(items) {
    return items.map(function (item) {
      var next = Object.assign({}, item);
      if (item.avatars) next.avatars = item.avatars.slice();
      return next;
    });
  }

  function isSelectionAllowed(selection) {
    if (selection.variant === "horizontal" && selection.spacing !== "standard") return false;
    return selection.collapsible !== "yes" || selection.variant === "vertical" || selection.variant === "alternate";
  }

  function invalidSelectionReason(selection) {
    if (selection.variant === "horizontal" && selection.spacing !== "standard") return "Horizontal 源码排布只有 Standard 间距具有可见几何";
    if (!isSelectionAllowed(selection)) return "折叠只有垂直与左右交替时间轴有源码证据";
    return "";
  }

  function resolveSelection(selection) {
    var variant = variantOptions.find(function (item) { return item.value === selection.variant; });
    var spacingLabels = { compact: "Compact · 16px", standard: "Standard · 24px", spacious: "Spacious · 32px" };
    var contentLabels = { standard: "基础事件", validation: "校验状态", combination: "复合信息", dots: "圆点节点" };
    var props = {
      variant: selection.variant,
      spacing: selection.spacing,
      items: cloneItems(contentOptions[selection.content]),
      collapsible: selection.collapsible === "yes",
      label: "审批进度时间轴"
    };
    return {
      category: variant.category,
      label: variant.label + " · " + spacingLabels[selection.spacing] + " · " + contentLabels[selection.content],
      description: selection.variant === "breakpoint"
        ? "断续连接线表达持续累积的操作记录；节点状态同时由颜色、图标或圆点与文字表达。"
        : "时间轴只读展示按时间排序的事件；排布、节点状态、间距与折叠交互均由 Renderer 负责。",
      interaction: props.collapsible
        ? "点击或键盘激活“展开更多”，验证 aria-expanded、隐藏节点、实时区域与 b2b:timeline-expand / collapse 各触发一次。"
        : "节点本身不可点击或选择；Hover 与焦点状态只通过真实操作到达，不作为 props 公开。",
      props: props,
      parameterKeys: ["variant", "spacing", "items", "collapsible", "label"]
    };
  }

  var docsConfig = {
    id: "C-43",
    title: "Timeline 时间轴",
    introduction: "用于展示审批轨迹或按时间排序的事件。Renderer 复用 H.timelineSpec() 的源码 anatomy、C-43 视觉和共享折叠交互；页面只提供业务节点并监听公开事件。",
    categories: [
      { name: "常规时间轴", description: "Vertical 适合详细记录，Horizontal 适合少量等宽阶段的横向回顾。" },
      { name: "双侧时间轴", description: "Alternate 将相邻事件分布在连接线两侧，可用宽度小于 600px 时回落为单侧。" },
      { name: "断点时间轴", description: "Breakpoint 使用断续连接线，表达节点可持续累积的操作记录。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: item.category };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Timeline",
    controlGroups: [
      { key: "variant", label: "排布", options: variantOptions },
      { key: "spacing", label: "间距", options: [{ value: "compact", label: "Compact · 16px" }, { value: "standard", label: "Standard · 24px" }, { value: "spacious", label: "Spacious · 32px" }] },
      { key: "content", label: "节点内容", note: "Hover / Focus 请直接操作组件", options: [{ value: "standard", label: "基础事件" }, { value: "validation", label: "校验状态" }, { value: "combination", label: "复合信息" }, { value: "dots", label: "圆点节点" }] },
      { key: "collapsible", label: "长记录", options: [{ value: "no", label: "全部展示" }, { value: "yes", label: "可折叠" }] }
    ],
    initialSelection: { variant: "vertical", spacing: "standard", content: "standard", collapsible: "no" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    events: ["b2b:timeline-expand", "b2b:timeline-collapse"],
    slotSelector: "#timeline-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-43"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-43"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-43"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-43"]');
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
  D.registerComponent("C-43", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
