(function registerFinalEightApiDocs(global) {
  "use strict";
  var D = global.B2BDesignSource;
  var docsApi = D.componentApiDocs;
  var revisions = Object.create(null);
  var targetIds = ["C-12", "C-18", "C-19", "C-32", "C-41", "C-45", "C-47", "C-51"];
  function options(values) { return values.map(function (value) { return { value: value, label: value }; }); }
  function category(name, description) { return { name: name, description: description }; }
  function variants(values, categoryName) { return values.map(function (value) { return { key: value, label: value, category: categoryName }; }); }
  function scenario(config, selection, props, description, interaction) {
    var item = config.variants.find(function (candidate) { return candidate.key === selection.variant; });
    return { category: item.category, label: item.label, description: description, interaction: interaction, props: Object.assign({ variant: selection.variant }, props), parameterKeys: Object.keys(Object.assign({ variant: selection.variant }, props)) };
  }
  function base(id, title, introduction, variantValues, categoryName) {
    return { id: id, title: title, introduction: introduction, categories: [category(categoryName, introduction), category("状态与行为", "通过正式 props 切换状态、尺寸和交互策略。")], variants: variants(variantValues, categoryName), variantCoverage: variantValues, controlsEyebrow: "全部合法变体与真实交互", controlsHeading: "按维度切换正式 Renderer", slotSelector: "#component-slot" };
  }
  var c12 = base("C-12", "Navigation Menu 导航菜单", "结构、展开状态与操作区内容保持正交：顶部默认使用 Full 完整操作区；窄宽度时导航项按真实宽度进入 More，完整操作区进入更多操作菜单。", ["top-horizontal-web", "side-web-expanded", "side-web-collapsed", "side-desktop", "side-desktop-tree", "no-background"], "导航结构");
  var c12Labels = {
    "top-horizontal-web": "Top Horizontal 顶部横向",
    "side-web-expanded": "Side Expanded 侧边展开",
    "side-web-collapsed": "Side Collapsed 侧边收起",
    "side-desktop": "Desktop Side 桌面侧边",
    "side-desktop-tree": "Desktop Tree 桌面树形",
    "no-background": "No Background 无背景"
  };
  c12.variants.forEach(function (item) { item.label = c12Labels[item.key]; });
  c12.controlGroups = [
    { key: "variant", label: "结构", options: c12.variantCoverage.map(function (value) { return { value: value, label: c12Labels[value] }; }) },
    { key: "mode", label: "状态", options: [{ value: "default", label: "Default 默认" }, { value: "expanded", label: "Expanded 展开" }] },
    { key: "actionArea", label: "操作区", note: "仅顶部呈现；切换到侧栏时保留选择，返回顶部后仍恢复原操作区。", options: [{ value: "compact", label: "Compact 精简" }, { value: "full", label: "Full 完整" }] }
  ];
  c12.initialSelection = { variant: "top-horizontal-web", mode: "expanded", actionArea: "full" };
  c12.events = ["b2b:navigation-change", "b2b:navigation-expand", "b2b:navigation-collapse", "b2b:navigation-resize", "b2b:navigation-more-open", "b2b:navigation-action"];
  c12.resolveSelection = function (selection) {
    var side = selection.variant !== "top-horizontal-web";
    var topLabels = ["概览", "项目", "成员", "报表", "自动化", "设置", "帮助", "管理后台"];
    if (!side && selection.mode === "expanded") topLabels = topLabels.concat(["资产中心", "数据治理", "开放平台", "审计日志", "系统监控", "服务配置", "权限中心", "开发工具"]);
    var items = side ? [{ id: "overview", label: "概览", icon: "dashboard" }, { id: "projects", label: "项目", icon: "folder", children: [{ id: "active", label: "进行中项目", children: [{ id: "alpha", label: "Alpha 计划" }, { id: "beta", label: "Beta 计划" }] }, { id: "archive", label: "归档项目", actionItems: [{ id: "restore-archive", label: "恢复项目", icon: "restore" }] }] }, { id: "members", label: "成员", icon: "group" }, { id: "reports", label: "报表", icon: "bar_chart", actionItems: [{ id: "open", label: "打开报表", icon: "open_in_new" }, { id: "share", label: "分享", icon: "share", children: [{ id: "team", label: "团队", icon: "groups" }, { id: "link", label: "复制链接", icon: "link" }] }, { id: "delete", label: "删除", icon: "delete", danger: true }] }, { id: "automation", label: "自动化", icon: "bolt" }, { id: "assets", label: "资产中心", icon: "inventory_2" }, { id: "data", label: "数据治理", icon: "database" }, { id: "audit", label: "审计日志", icon: "fact_check" }, { id: "monitor", label: "系统监控", icon: "monitoring" }, { id: "permissions", label: "权限中心", icon: "admin_panel_settings" }, { id: "developers", label: "开发工具", icon: "terminal" }, { id: "settings", label: "设置", icon: "settings" }] : topLabels.map(function (label, index) { return { id: "top-" + index, label: label, icon: ["dashboard", "folder", "group", "bar_chart", "bolt", "settings", "help", "admin_panel_settings"][index % 8] }; });
    var props = { items: items, activeId: side ? "overview" : "top-0", expandedIds: selection.mode === "expanded" && side ? ["projects"] : [], brand: { label: "项目中心", icon: "deployed_code" }, ariaLabel: "业务导航" };
    if (selection.variant === "top-horizontal-web") {
      var compactActions = [{ id: "create", kind: "button", label: "新建", icon: "add" }, { id: "account", kind: "avatar", label: "账户", text: "林", fallback: "林" }];
      var fullActions = [{ id: "preview", kind: "icon-button", label: "预览", icon: "visibility" }, { id: "download", kind: "icon-button", label: "下载", icon: "download" }, { id: "delete", kind: "icon-button", label: "删除", icon: "delete" }, { id: "create", kind: "button", label: "新建", icon: "add" }, { id: "account", kind: "avatar", label: "账户", text: "林", fallback: "林" }];
      Object.assign(props, { actions: selection.actionArea === "full" ? fullActions : compactActions, moreOpen: false });
    }
    if (["side-desktop", "side-desktop-tree", "no-background"].indexOf(selection.variant) >= 0) props.width = 280;
    return scenario(c12, selection, props, "caller-owned 导航数据；宽度测量、层级、焦点和更多菜单由 Renderer 管理。", "点击、方向键与 Escape 验证公开导航事件恰好一次。窄屏查看顶部溢出。 ");
  };

  var c18 = base("C-18", "Data Visualization 数据可视化", "七种生产语义均采用 caller-data 模型；Renderer 只把声明数据交给 canonical 图形 factory。", ["comparison-bar", "trend-line", "composition-donut", "distribution-scatter", "relationship-flow", "funnel", "map"], "图形语义");
  c18.controlGroups = [{ key: "variant", label: "图形", options: options(c18.variantCoverage) }, { key: "state", label: "状态", options: options(["default", "selected", "loading", "empty", "error", "partial-data", "disabled"]) }];
  c18.initialSelection = { variant: "comparison-bar", state: "default" }; c18.events = ["b2b:visualization-mark-select", "b2b:visualization-legend-toggle"];
  c18.resolveSelection = function (selection) { var data = selection.variant === "relationship-flow" ? [{ source: "提交", target: "审批", value: 42 }, { source: "审批", target: "完成", value: 28 }] : [{ label: "设计", value: 42, level: 2 }, { label: "研发", value: 68, level: 4 }, { label: "产品", value: 55, level: 3 }]; return scenario(c18, selection, { title: "项目交付数据", description: "caller-owned 示例数据", data: data, state: selection.state }, "所有图形从当前 data 生成，不复制 specimen preset。", "点击或键盘激活数据标记，验证选择事件恰好一次。"); };

  var c19 = base("C-19", "Date Picker 日期选择器", "覆盖日期、范围、粒度和日期时间；date-time-range 在单面板内分阶段编辑开始与结束时间。", ["date", "date-range", "week", "month", "quarter", "year", "date-time", "date-time-range"], "选择粒度");
  c19.controlGroups = [{ key: "variant", label: "类型", options: options(c19.variantCoverage) }, { key: "open", label: "面板", options: options(["open", "closed"]) }]; c19.initialSelection = { variant: "date-time-range", open: "open" }; c19.events = ["b2b:date-picker-open", "b2b:date-picker-change", "b2b:date-picker-phase"];
  c19.normalizeSelection = function (selection, changedKey) { if (changedKey === "variant") delete selection.value; return selection; };
  c19.syncSelectionFromEvent = function (name, event, selection) { if (name === "b2b:date-picker-open") selection.open = event.detail.open ? "open" : "closed"; if (name === "b2b:date-picker-change") selection.value = event.detail.value; return selection; };
  c19.resolveSelection = function (selection) { var timed = selection.variant === "date-time" || selection.variant === "date-time-range"; var values = { date: "2026-07-13", "date-range": "2026-07-13 — 2026-07-20", week: "第 29 周", month: "7 月", quarter: "Q3", year: "2026", "date-time": "2026-07-13 14:30:45", "date-time-range": "2026-07-13 09:00:15 — 2026-07-20 18:00:45" }; return scenario(c19, selection, { value: Object.prototype.hasOwnProperty.call(selection, "value") ? selection.value : values[selection.variant], placeholder: "请选择", label: "选择时间", open: selection.open === "open", disabled: false, error: false, clearable: true, showActions: true, timeSeconds: timed }, "日期时间范围只保留一份日历，并用开始/结束页签切换端点的时、分、秒。", "切换阶段，分别选择时分秒并确认；Escape 关闭并恢复触发器焦点。"); };

  var c32 = base("C-32", "Avatar 头像", "图片与 fallback、在线/离线、头像组及 +x 展开均来自已归一 canonical 证据。", ["image", "text", "icon", "group", "with-status"], "内容类型");
  c32.controlGroups = [{ key: "variant", label: "内容", options: options(c32.variantCoverage) }, { key: "size", label: "尺寸", options: options([24, 32, 40, 48, 64]) }]; c32.initialSelection = { variant: "group", size: 40 }; c32.events = ["b2b:avatar-fallback", "b2b:avatar-overflow-change"];
  c32.resolveSelection = function (selection) { var image = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%233376e8'/%3E%3Ctext x='32' y='39' text-anchor='middle' font-size='24' fill='white'%3E林%3C/text%3E%3C/svg%3E"; var props = { text: "林", image: selection.variant === "image" ? image : null, fallback: "林", icon: selection.variant === "icon" ? "person" : null, size: selection.size, label: "林七七", shape: "round", loading: false, status: "online", items: [], maxVisible: 3, expanded: false }; if (selection.variant === "group") props.items = ["林", "王", "赵", "M", "L"].map(function (text, index) { return { text: text, label: "成员 " + (index + 1) }; }); return scenario(c32, selection, props, "图片错误时回退文本；群组超过 maxVisible 后显示 +x。", "点击 +x 展开剩余成员，Escape 收起并恢复焦点。"); };

  var c41 = base("C-41", "Tabs 标签页", "支持 caller-owned 内容、manual activation、逐项 badge/closable 与 overflow。", ["line", "capsule", "card"], "视觉类型");
  c41.controlGroups = [{ key: "variant", label: "类型", options: options(c41.variantCoverage) }, { key: "activation", label: "激活", options: options(["automatic", "manual"]) }]; c41.initialSelection = { variant: "line", activation: "manual" }; c41.events = ["b2b:tabs-change", "b2b:tab-close", "b2b:tab-add", "b2b:tabs-overflow-change"];
  c41.resolveSelection = function (selection) { var card = selection.variant === "card"; var items = [1, 2, 3, 4].map(function (index) { return { id: "tab-" + index, label: "标签 " + index, content: "caller-owned 内容 " + index, badge: index === 2 ? "2" : null, closable: card && index > 1 }; }); return scenario(c41, selection, { size: "medium", items: items, activeId: "tab-1", ariaLabel: "项目视图", activation: selection.activation, addable: card, scrollable: !card, overflowItems: card ? [] : [{ id: "tab-5", label: "更多标签", content: "更多内容", badge: null }] }, "内容由 caller 提供，Renderer 维护 tab/panel 关系、焦点和 overflow。", "方向键移动焦点；manual 模式按 Enter/Space 激活；Card 可关闭与新增。"); };

  var c45 = base("C-45", "Dialog 对话框", "覆盖基础语义、表单、任务、单选、设置、偏好与订阅；C-45 只拥有 Modal shell、生命周期、焦点、ARIA 和组合布局。", ["confirmation", "notification", "success", "warning", "error", "destructive", "form", "task", "choice", "settings", "preferences", "subscription"], "任务类型");
  c45.controlGroups = [
    { key: "variant", label: "类型", options: options(c45.variantCoverage) },
    { key: "size", label: "尺寸", options: options(["small", "medium", "large", "extra-large"]) },
    { key: "open", label: "生命周期", options: options(["closed", "open"]) },
    { key: "placement", label: "位置", options: options(["center", "top"]) },
    { key: "confirmState", label: "确认状态", options: options(["default", "loading", "disabled"]) }
  ];
  c45.initialSelection = { variant: "confirmation", size: "small", open: "closed", placement: "center", confirmState: "default" };
  c45.events = ["b2b:dialog-action", "b2b:dialog-open-change"];
  c45.syncSelectionFromEvent = function (name, event, selection, context) {
    if (name !== "b2b:dialog-open-change" || !event.detail || typeof event.detail.open !== "boolean") return null;
    if (!event.detail.open && context && context.preserveControlledOpen) return selection;
    selection.open = event.detail.open ? "open" : "closed";
    return selection;
  };
  c45.resolveSelection = function (selection) {
    var variant = selection.variant;
    var semantic = {
      confirmation: ["确认提交？", "提交后当前配置将立即生效。", "确认提交", "取消"],
      notification: ["提示", "当前设置已保存。", "知道了", null],
      success: ["操作成功", "结果已保存。", "知道了", null],
      warning: ["发送通知？", "请选择继续方式。", "发送", "不删除"],
      error: ["操作失败", "请检查信息后重试。", "知道了", null],
      destructive: ["删除项目？", "删除后所有记录将无法恢复。", "删除", "取消"]
    };
    var source = semantic[variant] || [variant === "form" ? "新建项目" : variant === "task" ? "选择文件" : variant === "choice" ? "选择选项" : variant === "settings" ? "任务设置" : variant === "preferences" ? "翻译偏好" : "订阅日历", "", variant === "subscription" ? "完成" : "确认", variant === "subscription" ? null : "取消"];
    var props = {
      title: source[0], body: source[1], description: variant === "form" ? "填写项目基础信息" : variant === "task" ? "选择需要处理的文件" : "",
      size: selection.size, placement: selection.placement, scrollable: variant === "task",
      open: selection.open === "open", closable: ["notification", "success", "warning", "error", "destructive"].indexOf(variant) < 0,
      closeOnBackdrop: true, closeOnEscape: true, confirmLabel: source[2], cancelLabel: source[3],
      alternativeLabel: variant === "warning" ? "不发送" : null, confirmLoading: selection.confirmState === "loading", confirmDisabled: selection.confirmState === "disabled",
      fields: variant === "form" ? [{ label: "项目名称", value: "", placeholder: "请输入项目名称" }] : [],
      items: variant === "task" ? [{ label: "组件源码.zip", checked: true }, { label: "验收证据.json", checked: false }, { label: "视觉截图.png", checked: false }] : [],
      choices: variant === "choice" ? ["选项一", "选项二", "选项三"] : variant === "settings" ? ["可阅读用户", "可编辑用户"] : variant === "preferences" ? ["仅译文", "原文和译文"] : [],
      selectedChoice: 0,
      tabs: variant === "settings" ? ["评论设置", "分享设置", "安全设置"] : [], activeTab: 0,
      permissions: variant === "preferences" ? ["获得链接的企业用户", "仅协作者", "仅自己"] : [],
      selectedPermission: variant === "preferences" ? "获得链接的企业用户" : "",
      switches: variant === "preferences" ? [{ label: "句首自动大写", description: "翻译后自动大写首字母", checked: true, disabled: false, loading: false }, { label: "语法纠错", description: "自动修正常见语法问题", checked: false, disabled: false, loading: false }] : [],
      subscriptions: variant === "subscription" ? [{ label: "设计团队日历", detail: "产品设计团队", initial: "D", subscribed: false, actionLabel: "订阅", subscribedLabel: "已订阅" }, { label: "市场活动", detail: "品牌中心", initial: "M", subscribed: true, actionLabel: "订阅", subscribedLabel: "已订阅" }] : [],
      searchPlaceholder: "搜索日历"
    };
    if (variant === "settings") props.body = "谁可以评论当前文档";
    if (variant === "preferences") props.body = "翻译显示效果";
    if (variant === "subscription") props.body = "搜索并选择需要订阅的日历。";
    return scenario(c45, selection, props, "外壳内所有操作与内容控件均为真实 C-02/C-04/C-11/C-21/C-22/C-23/C-27/C-32/C-41 Renderer 实例。", "切换 open 打开 Modal；验证 Tooltip 不存在、Tab/Shift+Tab 焦点约束、Escape/遮罩/操作按钮事件恰好一次。");
  };

  var c47 = base("C-47", "Loading 加载", "C-47 只拥有 spinner、skeleton 和 overlay；按钮加载由 C-02 组合，插画不属于此 API。", ["spinner", "skeleton", "overlay"], "加载反馈");
  c47.controlGroups = [{ key: "variant", label: "类型", options: options(c47.variantCoverage) }, { key: "size", label: "尺寸", options: options(["small", "medium", "large"]) }]; c47.initialSelection = { variant: "overlay", size: "large" }; c47.events = [];
  c47.resolveSelection = function (selection) { var skeleton = selection.variant === "skeleton"; return scenario(c47, selection, { size: selection.size, text: "正在加载数据…", layout: skeleton ? "profile" : "vertical", avatar: true, image: skeleton, inverse: false, neutral: false }, "Spinner 尺寸映射为 canonical 14/24/40px；骨架和蒙层保留既有 anatomy。", "使用读屏检查 role=status；Skeleton 为布局占位，不伪装进度值。"); };

  var c51 = base("C-51", "Progress 进度", "线性、圆形、分段和不确定进度均从现存 canonical style/DOM 命名归一。", ["line", "circle", "steps", "indeterminate"], "进度形态");
  c51.controlGroups = [{ key: "variant", label: "形态", options: options(c51.variantCoverage) }, { key: "state", label: "状态", options: options(["not-started", "progress", "success", "error"]) }]; c51.initialSelection = { variant: "steps", state: "progress" }; c51.events = [];
  c51.normalizeSelection = function (selection) { if (selection.variant === "indeterminate") selection.state = "progress"; return selection; };
  c51.isSelectionAllowed = function (selection) { return selection.variant !== "indeterminate" || selection.state === "progress"; };
  c51.resolveSelection = function (selection) { var value = selection.state === "success" ? 100 : selection.state === "not-started" ? 0 : 60; return scenario(c51, selection, { value: value, state: selection.state, valueLabel: selection.variant !== "indeterminate", steps: 5, label: "任务进度" }, "状态、数值与 ARIA 同步；indeterminate 不暴露 aria-valuenow。", "检查读屏进度语义；切换状态验证非法组合会在创建前拒绝。"); };

  var configs = [c12, c18, c19, c32, c41, c45, c47, c51].reduce(function (map, config) { map[config.id] = config; return map; }, {});
  function mount(id, scope) {
    if (!docsApi) return Promise.resolve([]);
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="' + id + '"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="' + id + '"]') ? root : root.closest && root.closest('article[data-component-card="' + id + '"]') || root.querySelector && root.querySelector('article[data-component-card="' + id + '"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    revisions[id] = (revisions[id] || 0) + 1; var revision = revisions[id];
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="' + id + '"]'); if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(configs[id])); var docs = preview.nextElementSibling;
    return docsApi.mount(configs[id], docs).then(function (result) { return revisions[id] === revision ? result : []; });
  }
  D.finalEightApiDocs = Object.freeze({ ids: targetIds.slice(), configs: configs, mount: mount });
  targetIds.forEach(function (id) { D.registerComponent(id, { mountSpecimen: function (scope) { return mount(id, scope); } }); });
  document.addEventListener("b2b:specimens-rendered", function (event) { var scope = event.detail && event.detail.root ? event.detail.root : document; targetIds.forEach(function (id) { mount(id, scope); }); });
})(window);
