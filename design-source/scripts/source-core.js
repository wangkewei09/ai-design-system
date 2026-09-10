(function bootstrapDesignSource() {
  "use strict";

  var scriptUrl = document.currentScript && document.currentScript.src;
  var workspaceRoot = scriptUrl ? new URL("../../", scriptUrl).href : "../";
  var D = window.B2BDesignSource = window.B2BDesignSource || {};

  D.modules = D.modules || {
    pages: {},
    components: {},
    layouts: {},
    templates: {}
  };
  function register(type, id, module) {
    var current = D.modules[type][id] || {};
    Object.keys(module || {}).forEach(function (key) { current[key] = module[key]; });
    D.modules[type][id] = current;
    return current;
  }
  D.registerPage = function registerPage(id, module) { return register("pages", id, module); };
  D.registerComponent = function registerComponent(id, module) { return register("components", id, module); };
  D.registerLayout = function registerLayout(id, module) { return register("layouts", id, module); };
  D.registerTemplate = function registerTemplate(id, module) { return register("templates", id, module); };

  D.version = "1.0.6";
  D.theme = "system-enterprise";
  D.generatedAt = "2026-09-10";
  D.workspaceRoot = workspaceRoot;
  D.assetUrl = function assetUrl(path) {
    return new URL(path.split("/").map(encodeURIComponent).join("/"), workspaceRoot).href;
  };
  D.evidenceAssetMarkup = function evidenceAssetMarkup(item) {
    function escapeAttribute(value) {
      return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
    return '<div class="evidence-asset" data-evidence-asset>' +
      '<img class="evidence-image" src="' + escapeAttribute(item.asset) + '" alt="' + escapeAttribute(item.name) + ' 原始参考截图" loading="lazy">' +
      '<div class="evidence-local-note" role="status" hidden>' +
      '<span class="b2b-icon" aria-hidden="true">image_not_supported</span>' +
      '<strong>原始参考资料仅本地可用</strong>' +
      '<p>此发布版本未包含参考截图；证据结论和映射信息仍可正常查看。</p>' +
      '</div></div>';
  };

  D.meta = {
    title: "AI Design System",
    description: "基于 69 张设计规范与 49 张应用页面截图提炼的原生 HTML/CSS/JS 设计体系。",
    sourcePriority: ["master", "semantic", "component", "page", "inference"],
    desktopStatus: "verified",
    mobileStatus: "provisional",
    implementation: "vanilla-html-css-js"
  };

  D.icons = {
    source: "Google Material Symbols",
    family: "Material Symbols Outlined",
    style: "outlined",
    fontFile: "variablefont/MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].woff2",
    codepointsFile: "variablefont/MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].codepoints",
    license: "Apache-2.0",
    confidence: "exact",
    defaultAxes: { FILL: 0, wght: 400, GRAD: 0, opsz: 20 },
    supportedAxes: {
      FILL: { min: 0, max: 1, usage: "选中或强调状态" },
      wght: { min: 100, max: 700, usage: "与文字层级和控件密度对齐" },
      GRAD: { min: -50, max: 200, usage: "不改变占位的视觉强调" },
      opsz: { min: 20, max: 48, usage: "优先使用 20 或 24" }
    },
    registry: [
      { name: "home", role: "首页", category: "导航" },
      { name: "dashboard", role: "工作台", category: "导航" },
      { name: "menu", role: "展开导航", category: "导航" },
      { name: "chevron_left", role: "上一级", category: "导航" },
      { name: "chevron_right", role: "下一级", category: "导航" },
      { name: "expand_more", role: "展开", category: "导航" },
      { name: "search", role: "搜索", category: "操作" },
      { name: "filter_alt", role: "筛选", category: "操作" },
      { name: "add", role: "新建", category: "操作" },
      { name: "edit", role: "编辑", category: "操作" },
      { name: "delete", role: "删除", category: "操作" },
      { name: "close", role: "关闭", category: "操作" },
      { name: "check", role: "确认", category: "操作" },
      { name: "more_horiz", role: "更多", category: "操作" },
      { name: "upload", role: "上传", category: "操作" },
      { name: "download", role: "下载", category: "操作" },
      { name: "refresh", role: "刷新", category: "操作" },
      { name: "visibility", role: "查看", category: "操作" },
      { name: "settings", role: "设置", category: "对象" },
      { name: "tune", role: "配置", category: "对象" },
      { name: "person", role: "用户", category: "对象" },
      { name: "group", role: "成员", category: "对象" },
      { name: "calendar_month", role: "日期", category: "对象" },
      { name: "schedule", role: "时间", category: "对象" },
      { name: "table_rows", role: "表格", category: "对象" },
      { name: "description", role: "文档", category: "对象" },
      { name: "lock", role: "权限", category: "对象" },
      { name: "notifications", role: "通知", category: "对象" },
      { name: "info", role: "信息", category: "状态" },
      { name: "warning", role: "警告", category: "状态" },
      { name: "error", role: "错误", category: "状态" },
      { name: "check_circle", role: "成功", category: "状态" }
    ],
    rules: [
      "默认使用 Outlined，不与 Rounded、Sharp、Lucide、Ant Design Icons 或 Emoji 混用。",
      "操作图标使用 20px，导航和独立对象图标可使用 24px。",
      "只有选中态或业务强调状态使用 FILL 1，不将填充作为装饰。",
      "图标按钮必须提供 aria-label；含义不明确时同时提供 Tooltip。",
      "不使用文本符号代替箭头、更多、搜索、删除等功能图标。"
    ]
  };


  D.rules = {
    antiAI: [
      "先判断页面原型，再选择布局；禁止把所有页面生成成 Dashboard。",
      "没有 PRD 数据来源时，不生成 KPI、增长率、收入、转化率或业务排名。",
      "表格型记录保持表格结构，不转换成卡片墙。",
      "卡片只承载独立对象、摘要或入口，不作为默认容器。",
      "禁止默认 Bento Grid、嵌套卡片、装饰性 Badge、玻璃效果、发光和无意义渐变。",
      "每个可见控件必须有定义行为；关键动作不能只在 Hover 时出现。",
      "营销 Hero 只用于能力介绍和首次引导，不进入高频操作页。"
    ],
    componentUsage: [
      "同一区域只保留一个主按钮；危险操作与主操作分组。",
      "优先复用产品组件与既有契约；禁止页面层随意覆盖 Token 或重造近似组件。",
      "状态标签必须表达真实业务状态，不把普通分类文本装饰成标签。",
      "Dialog 用于短任务，Drawer 用于上下文查看，长流程使用独立页面。",
      "图标按钮必须具备可访问名称和 Tooltip。"
    ],
    accessibility: [
      "所有控件具备可访问名称，Focus-visible 清晰可见。",
      "状态不能仅依赖颜色；错误与警告同时使用文字。",
      "Dialog、Drawer 具备标题并正确管理焦点。",
      "表单错误与对应字段关联；主要流程支持键盘操作。",
      "尊重 prefers-reduced-motion。"
    ],
    responsive: [
      "桌面规则来源于截图并标记 verified；移动规则统一标记 provisional。",
      "复杂表格默认保留水平滚动和优先列，不强制转换为卡片。",
      "关键业务字段不得因窄屏静默隐藏。",
      "移动端触控热区目标不小于 44×44px，视觉图标可保持 20—24px。",
      "侧栏在窄屏转换为抽屉；固定操作区不得遮挡最后一项内容。"
    ],
    content: [
      "使用具体、可执行、与业务任务直接相关的文案。",
      "不复制参考页面中的品牌、权限、业务数据和营销声明。",
      "不使用 Lorem ipsum、空泛 AI 文案或技术实现术语作为界面文案。",
      "空状态说明原因和下一步；无可执行动作时不强行增加按钮。"
    ]
  };

  D.ruleAudits = [];
  Object.keys(D.rules).forEach(function (category) {
    D.rules[category].forEach(function (rule, index) {
      var prefixes = { antiAI: "AA", componentUsage: "CU", accessibility: "AX", responsive: "RS", content: "CT" };
      D.ruleAudits.push({
        id: (prefixes[category] || "RL") + "-" + String(index + 1).padStart(2, "0"),
        category: category,
        rule: rule,
        auditStatus: "reviewed",
        enforcement: category === "antiAI" ? "template-and-review" : category === "accessibility" ? "semantic-html-and-keyboard" : category === "responsive" ? "breakpoint-review" : "contract-and-review",
        confidence: category === "responsive" ? "provisional" : "observed"
      });
    });
  });

  D.evidence = [];
  D.components = [];
  D.layouts = [];
  D.templates = [];
  D.validation = { errors: [], warnings: [], passed: false };
})();
