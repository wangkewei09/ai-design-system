(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var specimenScriptUrl = document.currentScript && document.currentScript.src ? document.currentScript.src : document.baseURI;
  var runtimeLoaderUrl = new URL("../runtime/loader.js?v=20260821-c12-hover-gap-v3", specimenScriptUrl).href;
  var runtimeLoaderPromise = null;
  var mountedInstances = [];
  var mountRevision = 0;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function codeBlock(source) {
    return '<pre style="box-sizing:border-box;width:100%;max-width:100%;margin:0;overflow:auto;padding:var(--b2b-space-4);border:1px solid var(--b2b-color-border-surface);border-radius:var(--b2b-radius-sm);background:var(--b2b-color-bg-section);color:var(--b2b-color-text-secondary);font-family:var(--b2b-font-mono);font-size:var(--b2b-font-size-12);line-height:var(--b2b-line-height-20);text-align:left"><code>' + escapeHtml(source) + "</code></pre>";
  }
  function mountPoint(name) { return '<div data-c12-production-mount="' + escapeHtml(name) + '" aria-busy="true"></div>'; }

  var topActions = [
    { id: "create", kind: "button", label: "新建", icon: "add" },
    { id: "preview", kind: "icon-button", label: "预览", icon: "visibility" },
    { id: "download", kind: "icon-button", label: "下载", icon: "download", badge: "4" },
    { id: "delete", kind: "icon-button", label: "删除", icon: "delete" },
    { id: "account", kind: "avatar", label: "账户", text: "林", fallback: "林" }
  ];
  function topItems(long) {
    return (long ? ["Enterprise Financial Management System", "Tab", "Tab", "Tab"] : ["Tab", "Tab", "Tab", "Tab", "Tab", "Tab"]).map(function (label, index) { return { id: "top-" + (index + 1), label: label }; });
  }
  function topProps(options) {
    var opts = options || {};
    var items = topItems(Boolean(opts.long));
    if (opts.more) items = items.concat(["资产中心", "数据治理", "开放平台", "审计日志", "系统监控", "服务配置"].map(function (label, index) { return { id: "extra-" + (index + 1), label: label }; }));
    return { variant: "top-horizontal-web", items: items, activeId: opts.moreActive ? "extra-2" : items[Math.min(opts.activeIndex || 0, items.length - 1)].id, brand: { label: "项目中心", icon: "deployed_code" }, actions: topActions, ariaLabel: "顶部水平导航", moreOpen: Boolean(opts.moreOpen) };
  }
  function webItems(long) {
    function children(prefix, selected) {
      return [
        { id: prefix + "-1", label: "Secondary navigation" },
        { id: prefix + "-2", label: "Secondary navigation", children: [{ id: prefix + "-2-1", label: "Three-level navigation" }, { id: prefix + "-2-2", label: "Three-level navigation" }, { id: prefix + "-2-3", label: "Three-level navigation" }] },
        { id: prefix + "-3", label: "Secondary navigation" + (selected ? "" : "") },
        { id: prefix + "-4", label: "Secondary navigation" }
      ];
    }
    return [
      { id: "web-1", label: long ? "Enterprise Financial Management System" : "Items", icon: "desktop_windows" },
      { id: "web-2", label: "Items", icon: "code", badge: "99", children: children("web-2", true) },
      { id: "web-3", label: "Items", icon: "near_me" },
      { id: "web-4", label: "Items", icon: "crop", children: children("web-4") },
      { id: "web-5", label: "Items", icon: "article", children: children("web-5") },
      { id: "web-6", label: "Items", icon: "share" }, { id: "web-7", label: "Items", icon: "visibility" }, { id: "web-8", label: "Items", icon: "person_add" }
    ];
  }
  function webProps(collapsed, long) {
    return { variant: collapsed ? "side-web-collapsed" : "side-web-expanded", items: webItems(long), activeId: "web-2-1", expandedIds: ["web-2"], brand: { label: "项目中心", icon: "deployed_code" }, ariaLabel: "Web 侧边导航" };
  }
  function desktopItems(tree, long, prefix) {
    prefix = prefix || (tree ? "tree" : "desktop");
    if (tree) return [
      { id: prefix + "-1", label: "First-level navigation", icon: "view_sidebar" },
      { id: prefix + "-2", label: "First-level navigation", icon: "view_sidebar", children: [
        { id: prefix + "-2-1", label: "Secondary navigation", children: [
          { id: prefix + "-2-1-1", label: "Three-level navigation", children: [{ id: prefix + "-2-1-1-1", label: "Four-level navigation" }] },
          { id: prefix + "-2-1-2", label: "Three-level navigation" }
        ] },
        { id: prefix + "-2-2", label: "Secondary navigation" }
      ] },
      { id: prefix + "-3", label: "First-level navigation", icon: "view_sidebar" },
      { id: prefix + "-4", label: "First-level navigation", icon: "view_sidebar" }
    ];
    return [
      { id: prefix + "-1", label: "Items", icon: "desktop_windows" },
      { id: prefix + "-2", label: long ? "Enterprise Financial Management System" : "Items", icon: "code" },
      { id: prefix + "-3", label: "Items", icon: "near_me", children: [{ id: prefix + "-3-1", label: "Items" }, { id: prefix + "-3-2", label: "Items" }] },
      { id: prefix + "-4", label: "Items", icon: "crop", children: [{ id: prefix + "-4-1", label: "Items" }] },
      { id: prefix + "-5", label: "Items", icon: "article", children: [{ id: prefix + "-5-1", label: "Items" }] },
      { id: prefix + "-6", label: "Items", icon: "share", badge: "99", actionItems: [{ id: "rename", label: "重命名", icon: "edit" }, { id: "share", label: "分享", icon: "share", children: [{ id: "team", label: "团队", icon: "groups" }, { id: "copy", label: "复制链接", icon: "link" }] }] },
      { id: prefix + "-7", label: "Items", icon: "visibility" }, { id: prefix + "-8", label: "Items", icon: "person_add" }
    ];
  }
  function desktopProps(tree, width, long, noBackground) {
    var prefix = noBackground ? "transparent" : (tree ? "tree" : "desktop");
    return { variant: noBackground ? "no-background" : (tree ? "side-desktop-tree" : "side-desktop"), width: width || 220, items: desktopItems(tree || noBackground, long, prefix), activeId: tree || noBackground ? prefix + "-2-1-1-1" : prefix + "-2", expandedIds: tree || noBackground ? [prefix + "-2", prefix + "-2-1", prefix + "-2-1-1"] : [], brand: { label: "项目中心", icon: "deployed_code" }, ariaLabel: "Desktop 侧边导航" };
  }

  var scenarios = {
    top: function () { return topProps(); }, topMore: function () { return topProps({ more: true }); }, topMoreActive: function () { return topProps({ more: true, moreActive: true }); }, topMoreActiveOpen: function () { return topProps({ more: true, moreActive: true, moreOpen: true }); }, topActive2: function () { return topProps({ activeIndex: 2 }); }, topDisabled: function () { var props = topProps(); props.items[1].disabled = true; return props; }, topLong: function () { return topProps({ long: true, more: true }); },
    webExpanded: function () { return webProps(false, false); }, webCollapsed: function () { return webProps(true, false); }, webLong: function () { return webProps(false, true); },
    desktop220: function () { return desktopProps(false, 220, false); }, desktop260Tree: function () { return desktopProps(true, 260, false); }, desktop320Long: function () { return desktopProps(false, 320, true); }, desktop440Long: function () { return desktopProps(false, 440, true); }, desktopTree: function () { return desktopProps(true, 220, false); }, noBackground: function () { return desktopProps(true, 260, false, true); }
  };

  function studio(name, initialScenario, controls, facts) {
    return '<div class="c12-docs-studio" data-c12-studio="' + escapeHtml(name) + '">' +
      '<div class="c12-docs-toolbar" role="group" aria-label="切换演示状态">' + controls.map(function (control, index) {
        return '<button type="button" class="c12-docs-switch' + (index === 0 ? ' is-active' : '') + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '" data-c12-studio-value="' + escapeHtml(control.value) + '">' + escapeHtml(control.label) + '</button>';
      }).join("") + '</div><div class="c12-docs-preview">' + mountPoint(initialScenario) + '</div>' +
      '<p class="c12-docs-facts">' + escapeHtml(facts) + '</p></div>';
  }

  function usageGuide() {
    return '<div class="c12-docs-usage">' +
      '<article><span>Web · 顶部</span><strong>产品全局分类</strong><p>常驻顶部；空间不足时按真实宽度把尾部分类收纳到 More，宽度恢复后按原顺序回填。</p></article>' +
      '<article><span>Web · 侧边</span><strong>页面与功能导航</strong><p>展开态 240px、收起态 64px；最多三级，收起后通过级联菜单访问子级。</p></article>' +
      '<article><span>Desktop · 侧边</span><strong>客户端内部功能</strong><p>平铺或树结构；宽度 220—440px 可调，Tree 最多四级，可使用无背景差异化样式。</p></article>' +
      '<div class="c12-docs-rule"><strong>共同规则</strong><p>导航标签始终单行；完整显示优先，超出可用宽度后才省略或进入 More。组件内部尺寸、颜色、指示器和交互均由生产 Renderer 控制。</p></div>' +
    '</div>';
  }

  function parameterList() {
    var rows = [
      ["variant", "全部", "top-horizontal-web（默认）", "top-horizontal-web / side-web-expanded / side-web-collapsed / side-desktop / side-desktop-tree / no-background"],
      ["items", "全部", "[]", "{ id, label, icon?, badge?, disabled?, children?, actionItems? }[]；导航 Web ≤ 3 级、Desktop Tree ≤ 4 级；行 More 菜单 ≤ 3 级"],
      ["activeId", "全部", "首个可用叶子项", "当前选中项 ID；切换时同步 aria-current / 状态类"],
      ["expandedIds", "侧边导航", "[]", "初始展开的父节点 ID 数组"],
      ["brand", "全部", "项目中心", "{ label, icon?, logoSrc?, logoAlt?, href?, ariaLabel? }；icon 与 logoSrc 二选一"],
      ["actions", "顶部", "[]", "{ id, kind, label, icon?, text?, image?, fallback?, badge?, disabled? }[]；内容由 caller 提供，视觉顺序固定为基础按钮 → 图标按钮 → 头像"],
      ["moreOpen", "顶部", "false", "More 菜单初始是否展开"],
      ["width", "Desktop", "220", "220—440px；支持拖拽及方向键调整"],
      ["ariaLabel", "全部", "导航菜单", "nav 与弹出菜单的可访问名称"]
    ];
    return '<div class="c12-docs-table-wrap"><table class="c12-docs-table"><thead><tr><th>参数</th><th>适用变体</th><th>默认值</th><th>说明 / 约束</th></tr></thead><tbody>' + rows.map(function (row) {
      return '<tr><th><code>' + escapeHtml(row[0]) + '</code></th><td>' + escapeHtml(row[1]) + '</td><td><code>' + escapeHtml(row[2]) + '</code></td><td>' + escapeHtml(row[3]) + '</td></tr>';
    }).join("") + '</tbody></table></div>';
  }

  function interactionGuide() {
    return '<div class="c12-docs-interactions"><div><strong>鼠标</strong><p>点击切换选中项；点击 More 展开/关闭；父节点展开收起；外部点击关闭浮层；Desktop 拖拽调整宽度。</p></div><div><strong>键盘与焦点</strong><p>方向键移动，Home/End 跳转，Enter/Space 激活，Escape 关闭菜单；焦点与 aria-expanded、aria-current 同步。</p></div><div><strong>生产事件</strong><p><code>b2b:navigation-change</code>、<code>expand</code>、<code>collapse</code>、<code>resize</code>、<code>more-open</code>、<code>action</code>。</p></div></div>';
  }

  var aiExamples = {
    top: 'const definition = await B2B.describeComponent("C-12");\nif (!definition.conformance.valid) throw new Error(definition.conformance.errors.join("; "));\nconst result = await B2B.renderComponent({ component: "C-12", props: {\n  variant: "top-horizontal-web",\n  activeId: "overview",\n  brand: { label: "项目中心", icon: "deployed_code" },\n  items: [{ id: "overview", label: "概览" }, { id: "process", label: "流程查看" }],\n  actions: [{ id: "account", kind: "avatar", label: "账户", text: "林", fallback: "林" }]\n}}, document.querySelector("#navigation-slot"));\nif (!result.audit.valid) throw new Error(result.audit.errors.join("; "));',
    web: 'await B2B.loadComponents("C-12");\nconst navigation = B2B.components.navigationMenu.create({\n  variant: "side-web-expanded",\n  ariaLabel: "功能导航",\n  activeId: "task-list",\n  expandedIds: ["task"],\n  items: [{ id: "task", label: "任务", icon: "article", children: [\n    { id: "task-list", label: "任务列表" }\n  ] }]\n}).mount(document.querySelector("#navigation-slot"));\nawait navigation.ready;\nnavigation.validate();',
    desktop: 'await B2B.loadComponents("C-12");\nconst navigation = B2B.components.navigationMenu.create({\n  variant: "side-desktop-tree",\n  ariaLabel: "项目导航",\n  width: 260,\n  activeId: "member-list",\n  expandedIds: ["organization"],\n  items: [{ id: "organization", label: "组织", icon: "account_tree", children: [\n    { id: "member-list", label: "成员列表" }\n  ] }]\n}).mount(document.querySelector("#navigation-slot"));\nawait navigation.ready;\nif (!navigation.validate().valid) throw new Error("C-12 validation failed");'
  };

  function aiWorkspace() {
    return '<div class="c12-docs-ai" data-c12-code-switch><div class="c12-docs-toolbar" role="tablist" aria-label="切换 AI 调用示例">' +
      '<button type="button" role="tab" class="c12-docs-switch is-active" aria-selected="true" data-c12-code-value="top">顶部导航</button>' +
      '<button type="button" role="tab" class="c12-docs-switch" aria-selected="false" data-c12-code-value="web">Web 侧边</button>' +
      '<button type="button" role="tab" class="c12-docs-switch" aria-selected="false" data-c12-code-value="desktop">Desktop Tree</button></div>' +
      Object.keys(aiExamples).map(function (name) { return '<div data-c12-code-panel="' + name + '"' + (name === "top" ? "" : " hidden") + '>' + codeBlock(aiExamples[name]) + '</div>'; }).join("") +
      '<p>AI 调用顺序：<code>describe()</code> 读取权威参数 → <code>create(props)</code> → <code>mount(target)</code> → 等待 <code>ready</code> → <code>validate()</code>。禁止复制展示页 DOM 或手写内部交互。</p></div>';
  }

  function renderSpecimen() {
    var cell = H.cell, row = H.row;
    return row("使用规则与场景", [cell("", usageGuide(), "is-wide c12-docs-cell")], "先按运行环境选择导航类型，再配置层级与收纳策略") +
      row("顶部水平导航 · 交互工作台", [cell("", studio("top", "top", [
        { label: "默认", value: "top" }, { label: "切换选中", value: "topActive2" }, { label: "禁用项", value: "topDisabled" },
        { label: "More", value: "topMore" }, { label: "More 选中并展开", value: "topMoreActiveOpen" }, { label: "长文本", value: "topLong" }
      ], "56px 高；仅底部分割线；3px 上侧圆角指示器位于分割线上；Tooltip 向下；头像使用主题色。"), "is-wide c12-docs-cell")], "点击按钮切换同类型状态；导航本身仍可真实操作") +
      row("Web 侧边导航 · 交互工作台", [cell("", studio("web", "webExpanded", [
        { label: "240px 展开", value: "webExpanded" }, { label: "64px 收起", value: "webCollapsed" }, { label: "长文本省略", value: "webLong" }
      ], "仅保留右侧 1px 分割线；菜单项高 40px、同级间距 4px；展开/收起使用生产动效；收起态 Hover 或聚焦父项后显示 200px 级联菜单。"), "is-wide c12-docs-cell")], "展开态、收起态及多语言适配集中在一个实例中验证") +
      row("Desktop 侧边导航 · 交互工作台", [cell("", studio("desktop", "desktop220", [
        { label: "平铺 220px", value: "desktop220" }, { label: "长文本 320px", value: "desktop320Long" }, { label: "长文本 440px", value: "desktop440Long" },
        { label: "Tree", value: "desktop260Tree" }, { label: "无背景 Tree", value: "noBackground" }
      ], "仅保留右侧 1px 分割线；菜单项高 40px；宽度 220—440px；Tree 最多四级；所有标签禁止换行。"), "is-wide c12-docs-cell")], "平铺、Tree、无背景差异化与宽度变体集中切换") +
      row("全部参数", [cell("", parameterList(), "is-wide c12-docs-cell")], "参数直接来自 navigationMenu.describe().api.props") +
      row("交互、键盘与事件", [cell("", interactionGuide(), "is-wide c12-docs-cell")], "所有状态同步 DOM、焦点与 ARIA，不以静态示意替代") +
      row("AI 调用与渲染", [cell("", aiWorkspace(), "is-wide c12-docs-cell")], "按环境切换可直接使用的生产 API 示例");
  }

  function ensureNavigationApi() {
    if (window.B2B && typeof window.B2B.loadComponents === "function") return Promise.resolve(window.B2B.loadComponents("C-12"));
    if (runtimeLoaderPromise) return runtimeLoaderPromise;
    runtimeLoaderPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = runtimeLoaderUrl;
      script.setAttribute("data-c12-production-loader", "");
      script.addEventListener("load", function () { if (!window.B2B || typeof window.B2B.loadComponents !== "function") reject(new Error("C-12 production loader did not expose B2B.loadComponents")); else window.B2B.loadComponents("C-12").then(resolve, reject); }, { once: true });
      script.addEventListener("error", function () { reject(new Error("Failed to load the C-12 production runtime")); }, { once: true });
      document.head.appendChild(script);
    });
    return runtimeLoaderPromise;
  }
  function destroyMountedInstances() { mountedInstances.splice(0).forEach(function (instance) { if (instance && !instance.destroyed) instance.destroy(); }); }
  function recordValidation(placeholder, validation) {
    placeholder.dataset.c12Validation = validation.valid ? "valid" : "invalid";
    if (validation.errors && validation.errors.length) placeholder.dataset.c12ValidationErrors = validation.errors.join(" | ");
    else delete placeholder.dataset.c12ValidationErrors;
    return validation;
  }
  function createAt(placeholder, name, propsOverride) {
    var props = propsOverride || scenarios[name]();
    var instance = window.B2B.components.navigationMenu.create(props).mount(placeholder);
    mountedInstances.push(instance);
    placeholder._c12Instance = instance;
    placeholder.dataset.c12Scenario = name;
    return instance;
  }
  function wireSwitches(root) {
    root.querySelectorAll("[data-c12-studio]").forEach(function (switchRoot) {
      switchRoot.addEventListener("click", function (event) {
        var control = event.target.closest("[data-c12-studio-value]");
        if (!control) return;
        var placeholder = switchRoot.querySelector("[data-c12-production-mount]");
        var instance = placeholder && placeholder._c12Instance;
        if (!instance) return;
        var value = control.dataset.c12StudioValue;
        if (!scenarios[value]) return;
        switchRoot.querySelectorAll("[data-c12-studio-value]").forEach(function (button) { var active = button === control; button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", active ? "true" : "false"); });
        if (value === placeholder.dataset.c12Scenario) return;
        instance.destroy();
        mountedInstances = mountedInstances.filter(function (candidate) { return candidate !== instance; });
        placeholder.replaceChildren();
        placeholder.setAttribute("aria-busy", "true");
        var next = createAt(placeholder, value);
        next.ready.then(function () { placeholder.setAttribute("aria-busy", "false"); recordValidation(placeholder, next.validate()); });
      });
    });
    root.querySelectorAll("[data-c12-code-switch]").forEach(function (switchRoot) {
      switchRoot.addEventListener("click", function (event) {
        var control = event.target.closest("[data-c12-code-value]");
        if (!control) return;
        var value = control.dataset.c12CodeValue;
        switchRoot.querySelectorAll("[data-c12-code-value]").forEach(function (button) { var active = button === control; button.classList.toggle("is-active", active); button.setAttribute("aria-selected", active ? "true" : "false"); });
        switchRoot.querySelectorAll("[data-c12-code-panel]").forEach(function (panel) { panel.hidden = panel.dataset.c12CodePanel !== value; });
      });
    });
  }
  function mountSpecimen(scope) {
    if (D.finalEightApiDocs) return Promise.resolve([]);
    var root = scope || document;
    var placeholders = Array.from(root.querySelectorAll("[data-c12-production-mount]"));
    var ownsBoard = Boolean(root.matches && root.matches('[data-component-card="C-12"], .component-spec-board[data-component-id="C-12"]')) || Boolean(root.querySelector && root.querySelector('[data-component-card="C-12"], .component-spec-board[data-component-id="C-12"]'));
    if (!placeholders.length && !ownsBoard && root.id !== "componentGrid") return Promise.resolve([]);
    mountRevision += 1;
    var revision = mountRevision;
    destroyMountedInstances();
    if (!placeholders.length) return Promise.resolve([]);
    return ensureNavigationApi().then(function () {
      if (revision !== mountRevision) return [];
      var instances = placeholders.map(function (placeholder) { var name = placeholder.getAttribute("data-c12-production-mount"); if (!scenarios[name]) throw new Error("Unknown C-12 specimen scenario: " + name); return createAt(placeholder, name); });
      wireSwitches(root);
      return Promise.all(instances.map(function (instance) { return instance.ready.then(function () { var validation = instance.validate(); instance.element.parentElement.setAttribute("aria-busy", "false"); return recordValidation(instance.element.parentElement, validation); }); })).then(function (validations) { document.dispatchEvent(new CustomEvent("b2b:c12-production-mounted", { detail: { root: root, instances: instances, validations: validations } })); return instances; });
    }).catch(function (error) { placeholders.forEach(function (placeholder) { placeholder.setAttribute("aria-busy", "false"); placeholder.dataset.c12Validation = "error"; placeholder.dataset.c12Error = error.message; }); return []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-12", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
