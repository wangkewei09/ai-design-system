(function registerPageTemplates() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  D.templates = (D.templateContractConfigs || []).slice();

  function source(id, content, className) {
    return '<div class="tpl-component-source ' + (className || "") + '" data-component-source="' + id + '">' + content + "</div>";
  }

  function icon(name) {
    return H.icon(name);
  }

  function button(label, variant, attrs, glyph) {
    var attributes = (attrs || 'type="button"') + ' data-component-reference="' + (variant && variant.indexOf("is-text") >= 0 ? "C-03" : glyph && !label ? "C-04" : "C-02") + '"';
    return H.button(label, variant || "", attributes, glyph || "");
  }

  function tag(text, color, glyph) {
    return H.tagSpec({ type: "status", text: text, color: color || "neutral", icon: glyph || "" });
  }

  function field(label, options) {
    return source("C-20", H.formField(label, options || {}), "is-field");
  }

  function appShell(content, compact, options) {
    var opts = options || {};
    var top = source("C-12", H.topNavigation({ more: true }), "is-top-navigation");
    var side = source("C-12", H.sideWebNavigation({ expanded: !compact, noBackground: false }), "is-side-navigation");
    return '<div class="tpl-app-shell ' + (compact ? "is-compact" : "") + (opts.fixed ? " is-fixed-content" : "") + '"><header>' + top + '</header><div class="tpl-app-body"><aside>' + side + '</aside><main class="tpl-workspace template-workspace">' + content + "</main></div></div>";
  }

  function pageHeader(title, description, action) {
    return '<header class="tpl-page-head"><div><h2>' + title + '</h2><p>' + description + '</p></div>' + (action ? button(action, "is-primary", 'type="button"', "add") : "") + "</header>";
  }

  function viewportMap(items) {
    return '<div class="tpl-viewport-map" aria-label="响应式映射">' + items.map(function (item, index) {
      return (index ? '<b aria-hidden="true">→</b>' : "") + '<span><strong>' + item[0] + '</strong><small>' + item[1] + "</small></span>";
    }).join("") + "</div>";
  }

  function portal(compact) {
    var quick = '<section class="tpl-open-section"><div class="tpl-section-head"><h3>快捷入口</h3>' + button("管理入口", "is-text", 'type="button"', "arrow_forward") + '</div><div class="tpl-quick-grid">' +
      button("创建申请", "is-secondary", 'type="button"', "add") +
      button("导入数据", "is-secondary", 'type="button"', "upload") +
      button("查看任务", "is-secondary", 'type="button"', "assignment") +
      button("打开报表", "is-secondary", 'type="button"', "analytics") +
      "</div></section>";
    var modules = '<div class="tpl-portal-modules"><section class="tpl-open-section is-main"><div class="tpl-section-head"><h3>重点任务</h3><span>按优先级排序</span></div><div class="tpl-task-list"><button type="button"><span>' + tag("待处理", "orange", "schedule") + '</span><strong>完成本周审批</strong><small>3 个对象等待处理</small></button><button type="button"><span>' + tag("进行中", "blue", "progress_activity") + '</span><strong>补充企业资料</strong><small>预计 5 分钟</small></button></div></section><section class="tpl-open-section is-context"><div class="tpl-section-head"><h3>最近访问</h3></div><div class="tpl-recent-list"><button type="button">' + icon("description") + '<span><strong>服务合同</strong><small>今天 10:24</small></span>' + icon("chevron_right") + '</button><button type="button">' + icon("table_chart") + '<span><strong>成员列表</strong><small>昨天 16:40</small></span>' + icon("chevron_right") + "</button></div></section></div>";
    var content = pageHeader("工作台", "进入重点任务并继续最近对象。", "新建对象") + quick + modules + (compact ? "" : viewportMap([["M / L", "全屏或 1136 固定宽"], ["S", "A/B 两栏重排"], ["XS", "隐藏低优先级行"]]));
    return appShell(content, compact, { fixed: true });
  }

  function dataRows() {
    return [
      { label: "晨光计划", cells: ["晨光计划", "项目", tag("进行中", "blue", "progress_activity"), "林知夏", "2026-07-28", button("查看", "is-text", 'type="button"')] },
      { label: "客户门户", cells: ["客户门户", "应用", tag("正常", "green", "check"), "顾言川", "2026-07-27", button("查看", "is-text", 'type="button"')] },
      { label: "资料归档", cells: ["资料归档", "流程", tag("待处理", "orange", "schedule"), "许清和", "2026-07-25", button("查看", "is-text", 'type="button"')] }
    ];
  }

  function list(compact) {
    var actions = button("筛选", "", 'type="button"', "filter_alt") + button("导入", "", 'type="button"', "upload") + button("新建对象", "is-primary", 'type="button"', "add");
    var table = source("C-40", H.tableDemo({
      searchFirst: true,
      searchLabel: "搜索对象",
      searchPlaceholder: "搜索名称、负责人或状态",
      actionsHtml: actions,
      headings: ["名称", "类型", "状态", "负责人", "更新时间", "操作"],
      rows: dataRows(),
      rightColumns: [4, 5],
      totalText: "共 128 条结果",
      paginationHtml: H.paginationSpec({ current: 1, totalPages: 13, pages: [1, 2, 3], small: true, endEllipsis: true })
    }), "is-data-table");
    var directory = '<aside class="tpl-table-directory"><header><strong>目录</strong>' + button("", "is-icon is-subtle", 'type="button" aria-label="收起目录"', "menu_open") + '</header><button class="is-active">全部对象 <span>128</span></button><button>我负责的 <span>24</span></button><button>进行中 <span>18</span></button><button>已归档 <span>86</span></button></aside>';
    var content = pageHeader("对象管理", "查找并操作结构化记录。") + '<div class="tpl-table-layout">' + directory + '<section class="tpl-table-region">' + source("C-41", H.tabsSpec({ labels: ["全部", "最近", "已关注"], panel: false }), "is-tabs") + table + '</section></div>' + (compact ? "" : viewportMap([["M / L", "完整列 · 12px 行距"], ["S", "目录折叠 · 内部滚动"], ["XS", "关键列 · 16px 行距 · ActionSheet"]]));
    return appShell(content, compact);
  }

  function masterDetail(compact) {
    var names = ["服务合同", "岗位调整", "采购申请"];
    var listItems = names.map(function (name, index) {
      return button('<span><strong>' + name + '</strong><small>' + (index + 1) + ' 小时前更新</small></span>' + tag(index ? "待处理" : "审批中", index ? "orange" : "blue"), "is-text tpl-master-row" + (index === 0 ? " is-active" : ""), 'type="button" data-template-master="' + name + '"');
    }).join("");
    var master = '<aside class="tpl-master-pane"><header><strong>待处理对象</strong>' + button("", "is-icon is-subtle", 'type="button" aria-label="筛选对象"', "filter_alt") + '</header>' + source("C-21", H.inputSpec({ prefix: "search", clear: true, placeholder: "搜索待处理对象" }), "is-master-search") + '<div>' + listItems + "</div></aside>";
    var records = source("C-40", H.tableDemo({ toolbar: false, footer: false, selectable: false, headings: ["节点", "处理人", "结果", "时间"], rows: [
      { label: "提交", cells: ["提交", "许清和", tag("已提交", "green"), "今天 09:30"] },
      { label: "审批", cells: ["审批", "沈星澜", tag("审批中", "blue"), "等待处理"] }
    ] }), "is-detail-table");
    var detail = '<section class="tpl-detail-pane"><div class="tpl-detail-scroll">' + button("返回列表", "is-text tpl-mobile-back", 'type="button" data-template-master-back', "arrow_back") + pageHeader('<span data-template-detail-title>服务合同</span> ' + tag("审批中", "blue"), "查看上下文并完成处理。") + source("C-41", H.tabsSpec({ labels: ["审批详情", "审批记录", "全文评论"], panel: false }), "is-tabs") + '<dl class="tpl-description-grid"><div><dt>合同编号</dt><dd>AP-20260728001</dd></div><div><dt>合同金额</dt><dd>¥ 68,000.00</dd></div><div><dt>合作方</dt><dd>辰屿科技</dd></div><div><dt>负责人</dt><dd>林知夏</dd></div></dl>' + records + '</div><footer class="tpl-action-bar">' + button("退回", "", 'type="button"') + button("完成处理", "is-primary", 'type="button"', "check") + "</footer></section>";
    return '<div class="tpl-master-detail template-master-detail ' + (compact ? "is-compact" : "") + '" data-template-master-detail>' + master + detail + (compact ? "" : viewportMap([["M / L", "3 + 9 或 3 + 6 + 3"], ["S", "列表转覆盖层"], ["XS", "列表页 → 详情页"]])) + "</div>";
  }

  function settings(compact) {
    var toggle = H.sourceSwitch({ state: "on-normal", label: "自动同步成员" }).replace("<button", '<button data-template-setting');
    var groups = '<section class="tpl-setting-group"><header><div><h3>基础设置</h3><p>开放表面按语义分组，不把每一项套进卡片。</p></div>' + button("编辑", "is-text", 'type="button"', "edit") + '</header><dl class="tpl-setting-properties"><div><dt>企业名称</dt><dd>零度科技</dd></div><div><dt>企业编号</dt><dd>F533172077</dd></div><div><dt>行业</dt><dd>专业服务</dd></div><div><dt>规模</dt><dd>100–299 人</dd></div></dl></section><section class="tpl-setting-group"><header><div><h3>成员同步</h3><p>开关只用于切换后立即生效的布尔设置。</p></div>' + source("C-27", toggle, "is-switch") + '</header><div class="tpl-setting-row"><div><strong>同步范围</strong><p>当前配置：全部在职成员</p></div>' + button("更改", "", 'type="button"') + '</div></section><footer class="tpl-save-bar" data-template-savebar hidden><span>存在未保存更改</span>' + button("取消", "", 'type="button" data-template-reset') + button("保存", "is-primary", 'type="button" data-template-save') + "</footer>";
    return appShell(pageHeader("系统设置", "查看并修改稳定配置。") + groups + (compact ? "" : viewportMap([["M / L", "锚点 + 两列属性"], ["S", "侧栏收起"], ["XS", "单列开放设置组"]])), compact, { fixed: true });
  }

  function dashboard(compact) {
    var chart = source("C-51", H.visualizationSpec("bar", { title: "任务完成趋势" }), "is-chart");
    var metrics = '<div class="tpl-metric-row"><article><span>待处理</span><strong>18</strong><small>当前筛选范围</small></article><article><span>本周完成</span><strong>126</strong><small>来源：任务记录</small></article><article><span>异常任务</span><strong>4</strong><small>需要关注</small></article></div>';
    var toolbar = '<div class="tpl-dashboard-toolbar">' + source("C-23", H.sourceSelect({ selected: ["全部空间"], items: ["全部空间", "研发空间", "客户空间"], open: false, clearable: false }), "is-select") + source("C-23", H.sourceSelect({ selected: ["最近 30 天"], items: ["最近 7 天", "最近 30 天", "本季度"], open: false, clearable: false }), "is-select") + "</div>";
    var content = pageHeader("分析概览", "监控、比较并定位异常。") + toolbar + metrics + '<div class="tpl-dashboard-grid"><section class="tpl-open-section is-chart">' + chart + '</section><section class="tpl-open-section"><h3>异常任务</h3><div class="tpl-rank-list"><span><b>01</b><strong>审批超时</strong><em>4</em></span><span><b>02</b><strong>资料缺失</strong><em>3</em></span><span><b>03</b><strong>负责人待确认</strong><em>2</em></span></div></section></div>' + (compact ? "" : viewportMap([["M / L", "指标 + 8/4 分析区"], ["S", "图表纵向重排"], ["XS", "单列并保留筛选"]]));
    return appShell(content, compact);
  }

  function intro(compact) {
    var content = '<div class="tpl-intro-page"><header><strong>能力中心</strong>' + button("返回", "", 'type="button"', "arrow_back") + '</header><section class="tpl-intro-hero template-hero"><div><h1>自动化能力</h1><p>说明该能力解决的真实任务、适用条件以及进入配置后的下一步。</p><div>' + button("开始配置", "is-primary", 'type="button" data-template-start', "arrow_forward") + button("查看适用条件", "", 'type="button"') + '</div><p class="tpl-inline-status" data-template-start-status hidden role="status">已进入配置准备状态</p></div><div class="tpl-intro-visual"><span></span><span></span><span></span></div></section><section class="tpl-intro-points"><article><span>01</span><div><h3>连接真实任务</h3><p>入口直接进入配置或开通，不停留在装饰性宣传页面。</p></div></article><article><span>02</span><div><h3>说明输入与权限</h3><p>使用开放章节表达使用条件、输入、输出与权限边界。</p></div></article></section></div>';
    return '<div class="tpl-focus-surface ' + (compact ? "is-compact" : "") + '">' + content + "</div>";
  }

  function documentTemplate(compact) {
    var tree = '<aside class="tpl-doc-tree"><strong>规范文档</strong>' + button("概述", "is-text is-active", 'type="button" data-template-doc="概述"') + button("结构规范", "is-text", 'type="button" data-template-doc="结构规范"') + button("使用边界", "is-text", 'type="button" data-template-doc="使用边界"') + "</aside>";
    var article = '<article class="tpl-article"><p class="tpl-breadcrumb">规范文档 / 响应式</p><h1 data-template-doc-title>概述</h1><p>正文保持受控宽度、稳定行高和明确标题层级，长内容不在超宽屏横向铺满。</p><h2 id="tpl-doc-structure">结构规范</h2><p>使用标题、段落、列表和嵌入内容组织信息。嵌入表格仍服从正文阅读节奏。</p><ul><li>阅读任务优先</li><li>辅助导航不抢占正文</li><li>焦点与当前章节清晰</li></ul><h2 id="tpl-doc-boundary">使用边界</h2><p>移动端收起文档树和页内目录，但保留进入路径。</p></article>';
    var anchor = '<aside class="tpl-doc-anchor">' + source("C-16", H.anchorSpec({ labels: ["概述", "结构规范", "使用边界"], selected: 0 }), "is-anchor") + "</aside>";
    return '<div class="tpl-doc template-doc ' + (compact ? "is-compact" : "") + '">' + tree + article + anchor + "</div>";
  }

  function modal(compact) {
    var choices = '<div class="tpl-template-choices"><button type="button" data-template-choice data-category="common"><strong>审批模板</strong><span>标准流程</span></button><button type="button" data-template-choice data-category="common"><strong>收集模板</strong><span>表单流程</span></button><button type="button" data-template-choice data-category="other"><strong>自定义</strong><span>从空白开始</span></button></div>';
    var body = '<div class="template-modal"><div class="tpl-modal-toolbar">' + source("C-21", H.inputSpec({ prefix: "search", clear: true, placeholder: "搜索模板", attrs: "data-template-modal-search" }), "is-search") + '<nav>' + button("全部", "is-text is-active", 'type="button" data-template-category="all"') + button("常用", "is-text", 'type="button" data-template-category="common"') + button("其他", "is-text", 'type="button" data-template-category="other"') + "</nav></div>" + choices + "</div>";
    var footer = button("取消", "", 'type="button" data-source-dialog-action="cancel"') + button("确认", "is-primary", 'type="button" data-template-modal-confirm disabled');
    var dialog = source("C-45", H.dialogSpec({ title: "选择任务模板", bodyHtml: body, footerHtml: footer, size: "large", className: "tpl-dialog-task" }), "is-dialog");
    var sheet = source("C-46", H.drawerSpec({ title: "选择任务模板", body: "移动端使用全屏任务层或 ActionSheet，保持搜索、选择和确认能力。", size: "small", mode: "overlay" }), "is-sheet");
    return '<div class="tpl-modal-mapping ' + (compact ? "is-compact" : "") + '"><article><small>Desktop · centered</small>' + dialog + '</article><b>→</b><article><small>XS · fullscreen / sheet</small>' + sheet + "</article>" + (compact ? "" : viewportMap([["宽屏", "居中 Dialog"], ["收缩", "保持 32px 安全边距"], ["XS", "全屏 Dialog / ActionSheet"]])) + "</div>";
  }

  function formTemplate(compact) {
    var formFields =
      field("申请名称", { required: true, control: H.inputSpec({ placeholder: "请输入申请名称" }) }) +
      field("所属部门", { required: true, control: H.sourceSelect({ selected: ["产品设计"], items: ["产品设计", "平台研发", "客户成功"], open: false }) }) +
      field("申请类型", { control: H.radioGroupSpec({ labels: ["标准申请", "加急申请"], selected: 0, horizontal: true }) }) +
      field("生效日期", { control: H.datePickerSpec({ value: "2026-08-01", open: false }) }) +
      '<div class="tpl-form-wide">' + field("申请说明", { required: true, control: H.textareaSpec({ value: "", counter: true }) }) + "</div>";
    var content = pageHeader("提交申请", "按步骤填写信息并完成提交。") +
      source("C-14", H.stepsSpec({ labels: ["选择对象", "填写信息", "确认提交"], descriptions: ["选择关联对象", "补充申请字段", "确认并提交"], current: 1, clickable: false }), "is-steps") +
      source("C-49", H.alertSpec({ text: "带 * 的字段为必填项，提交后将进入审批流程。", closable: false }), "is-alert") +
      '<form class="tpl-form-workflow"><section><h3>基本信息</h3><div class="tpl-form-grid">' + formFields + '</div></section><footer>' + source("C-11", H.checkboxOption("我已确认以上信息真实有效", "unchecked"), "is-agreement") + '<span>' + button("保存草稿", "", 'type="button"') + button("提交申请", "is-primary", 'type="button"', "check") + "</span></footer></form>" +
      (compact ? "" : viewportMap([["XL / L", "全屏 4 / 3 列"], ["M / S", "固定双列"], ["XS", "单列 + 安全区操作"]]));
    return appShell(content, compact, { fixed: true });
  }

  function auth(compact) {
    var form = '<section class="tpl-auth-card"><header><span class="tpl-auth-mark">B</span><div><h1>登录工作空间</h1><p>使用组织账号继续</p></div></header><form>' +
      field("邮箱或手机号", { required: true, control: H.inputSpec({ prefix: "person", placeholder: "请输入邮箱或手机号" }) }) +
      field("密码", { required: true, control: H.inputSpec({ prefix: "lock", placeholder: "请输入密码", type: "password" }) }) +
      '<div class="tpl-auth-options">' + source("C-11", H.checkboxOption("保持登录", "unchecked")) + button("忘记密码", "is-text", 'type="button"') + '</div>' +
      button("登录", "is-primary tpl-auth-submit", 'type="button"', "arrow_forward") +
      '<p class="tpl-auth-secondary">还没有账号？ ' + button("创建账号", "is-text", 'type="button"') + "</p></form></section>";
    return '<div class="tpl-auth ' + (compact ? "is-compact" : "") + '"><aside class="tpl-auth-visual"><div><span></span><span></span><span></span></div><h2>让团队工作更清晰</h2><p>装饰区不承载完成登录所必需的信息。</p></aside><main>' + form + '</main>' + (compact ? "" : viewportMap([["M / L", "装饰图 + 固定卡片"], ["S", "隐藏装饰图"], ["XS", "移除卡片边框与阴影"]])) + "</div>";
  }

  function compositionHeader(title, description, actions) {
    return '<header class="tpl-composition-head"><div><span>页面编排模板</span><h2>' + title + '</h2><p>' + description + '</p></div><div class="tpl-composition-actions">' + (actions || "") + "</div></header>";
  }

  function fluidGrid(compact) {
    var top = source("C-12", '<nav class="tpl-admin-topbar" aria-label="企业管理后台导航"><a class="tpl-admin-brand" href="#"><span class="tpl-feishu-mark" aria-hidden="true"></span><strong>企业管理后台</strong></a><div class="tpl-admin-tools">' +
      button("", "is-icon is-subtle", 'type="button" aria-label="帮助"', "help_outline") +
      '<span class="tpl-admin-divider" aria-hidden="true"></span>' +
      button("", "is-icon is-subtle", 'type="button" aria-label="退出"', "logout") +
      button("", "is-icon is-subtle", 'type="button" aria-label="应用"', "apps") +
      source("C-32", H.avatarSpec({ text: "李", size: 32, label: "李健" }), "is-avatar") +
      '<span class="tpl-admin-user"><strong>李健</strong><small>超级管理员</small></span>' +
      button("", "is-icon is-subtle", 'type="button" aria-label="展开用户菜单"', "expand_more") +
      "</div></nav>", "is-navigation");
    var summaryActions = button("添加成员", "tpl-admin-action", 'type="button"', "person_add") +
      button("邀请加入", "tpl-admin-action", 'type="button"', "mail") +
      button("管理员权限", "tpl-admin-action", 'type="button"', "lock");
    var summary = '<section class="tpl-admin-card tpl-admin-summary"><div class="tpl-admin-company"><span class="tpl-admin-company-logo">企</span><div><strong>北京xxxx有限公司 <i>' + icon("verified") + "企业认证</i></strong><small>企业编号： Fxxxxxxxxxx</small></div></div>" +
      '<div class="tpl-admin-summary-stats"><article><span>组织总人数</span><strong>1002</strong></article><article><span>未激活人数</span><strong class="is-blue">13 <small>发送提醒</small></strong></article><article><span>部门数</span><strong>18</strong></article><article><span>组织总人数</span><strong>1002</strong></article><article><span>部门数</span><strong>18</strong></article></div>' +
      '<div class="tpl-admin-summary-actions">' + summaryActions + "</div></section>";
    var benefits = '<section class="tpl-admin-card tpl-admin-benefits"><div class="tpl-admin-section-head"><h3>权益数据</h3>' + button("更多" + icon("chevron_right"), "is-text tpl-more-button", 'type="button"') + '</div><div class="tpl-admin-benefit-grid"><article><span>云文档空间</span><strong class="is-red">9.37<small>TB</small></strong><em>总量：10TB</em></article><article><span>短信、电话加急</span><strong>5226<small>条</small></strong><em>总量：10000条</em></article><article><span>邮箱空间</span><strong>5.22<small>TB</small></strong><em>总量：不限</em></article></div>' +
      source("C-49", '<div class="tpl-admin-upgrade"><span><b>企业版 E4</b>升级到旗舰版可尊享专属服务~</span><a href="#">联系专属客服 ' + icon("chevron_right") + "</a></div>", "is-alert") + "</section>";
    var chartSvg = '<div class="tpl-admin-chart-legend"><b>使用人数趋势</b><span><i class="c1"></i>总体</span><span><i class="c2"></i>消息</span><span><i class="c3"></i>云文档</span><span><i class="c4"></i>日历</span><span><i class="c5"></i>视频会议</span></div>' +
      '<div class="tpl-admin-chart-canvas"><svg viewBox="0 0 920 300" role="img" aria-label="使用人数趋势折线图"><g class="grid"><line x1="56" y1="26" x2="900" y2="26"/><line x1="56" y1="78" x2="900" y2="78"/><line x1="56" y1="130" x2="900" y2="130"/><line x1="56" y1="182" x2="900" y2="182"/><line x1="56" y1="234" x2="900" y2="234"/></g><g class="axis"><text x="8" y="30">10000</text><text x="17" y="82">8000</text><text x="17" y="134">6000</text><text x="17" y="186">4000</text><text x="17" y="238">2000</text><text x="38" y="286">0</text><text x="86" y="282">01/21</text><text x="235" y="282">01/28</text><text x="384" y="282">02/04</text><text x="535" y="282">02/11</text><text x="684" y="282">02/18</text><text x="836" y="282">02/25</text></g>' +
      '<polyline class="line c1" points="56,240 94,210 132,220 170,185 208,192 246,162 284,171 322,146 360,155 398,126 436,148 474,137 512,102 550,108 588,85 626,96 664,72 702,84 740,60 778,67 816,41 854,29 882,48 900,43"/>' +
      '<polyline class="line c2" points="56,250 94,230 132,241 170,214 208,223 246,198 284,207 322,185 360,201 398,175 436,190 474,167 512,186 550,155 588,168 626,145 664,160 702,134 740,151 778,118 816,132 854,103 882,126 900,119"/>' +
      '<polyline class="line c3" points="56,252 94,238 132,230 170,220 208,207 246,216 284,197 322,210 360,187 398,208 436,185 474,202 512,178 550,202 588,173 626,190 664,165 702,183 740,154 778,173 816,145 854,158 882,138 900,143"/>' +
      '<polyline class="line c4" points="56,251 94,242 132,235 170,225 208,213 246,203 284,218 322,196 360,214 398,192 436,209 474,184 512,205 550,178 588,199 626,171 664,193 702,164 740,181 778,148 816,167 854,139 882,160 900,151"/>' +
      '<polyline class="line c5" points="56,254 94,247 132,239 170,231 208,219 246,225 284,210 322,221 360,204 398,218 436,199 474,216 512,193 550,220 588,189 626,207 664,184 702,202 740,176 778,194 816,165 854,181 882,170 900,175"/><line class="hover-line" x1="550" y1="26" x2="550" y2="258"/><circle class="dot c1" cx="550" cy="108" r="5"/><circle class="dot c2" cx="550" cy="155" r="4"/><circle class="dot c3" cx="550" cy="202" r="4"/><circle class="dot c4" cx="550" cy="178" r="4"/><circle class="dot c5" cx="550" cy="220" r="4"/></svg>' +
      '<div class="tpl-admin-chart-tooltip"><header><b>2021/02/11</b><strong>使用人数</strong></header><span><i class="c1"></i>总体 <b>52228</b></span><span><i class="c2"></i>消息 <b>32878</b></span><span><i class="c3"></i>云文档 <b>2324</b></span><span><i class="c4"></i>日历 <b>1234</b></span><span><i class="c5"></i>视频会议 <b>587</b></span></div></div>';
    var chart = '<section class="tpl-admin-card tpl-admin-usage"><div class="tpl-admin-section-head"><h3>功能使用情况</h3>' + button("更多" + icon("chevron_right"), "is-text tpl-more-button", 'type="button"') + '</div><div class="tpl-admin-usage-stats"><article><span>昨日活跃人数</span><strong>356</strong></article><article><span>昨日活跃率</span><strong>18%</strong></article></div>' + source("C-18", chartSvg, "is-chart") + "</section>";
    var appData = [
      ["approval", "orange", "审批", "简单、高效、开放的审批工具", "进入后台", "配置"],
      ["payments", "blue", "工资单", "便捷、安全的工资单管理，一键完成工资发布", "进入后台", "配置"],
      ["schedule", "blue", "打卡", "专业智能打卡工具，实现高效考勤管理", "进入后台", "配置"],
      ["analytics", "orange", "Google Analytics", "日常数据报告", "更新", "配置"],
      ["flag", "blue", "OKR", "简单实用的团队目标管理工具", "进入后台", "配置"],
      ["quiz", "blue", "问卷", "极简又专业的「问卷调查、签到考勤、登记领用...", "", "配置"],
      ["alarm", "cyan", "提醒", "有事我就会提醒你", "", "配置"],
      ["", "empty", "自研应用", "企业自行研发的应用", "", "配置"]
    ];
    var apps = appData.map(function (item) {
      return '<li><span class="tpl-admin-app-icon is-' + item[1] + '">' + (item[0] ? icon(item[0]) : "") + '</span><span class="tpl-admin-app-copy"><strong>' + item[2] + '</strong><small>' + item[3] + '</small></span><span class="tpl-admin-app-actions">' + (item[4] ? button(item[4], "is-text", 'type="button"') : "") + button(item[5], "is-text", 'type="button"') + "</span></li>";
    }).join("");
    var appList = '<section class="tpl-admin-card tpl-admin-apps"><div class="tpl-admin-section-head"><h3>应用管理</h3>' + button("更多" + icon("chevron_right"), "is-text tpl-more-button", 'type="button"') + '</div><ul>' + apps + '</ul>' + source("C-15", H.paginationSpec({ current: 1, totalPages: 10, pages: [1, 2, 3, 4], small: true, endEllipsis: true }), "is-pagination") + "</section>";
    return '<div class="tpl-admin-page ' + (compact ? "is-compact" : "") + '">' + top + '<main class="tpl-admin-grid"><div class="tpl-admin-column is-left">' + summary + chart + '</div><div class="tpl-admin-column is-right">' + benefits + appList + "</div></main></div>";
  }

  function boundedPortal(compact) {
    var quickItems = [
      ["badge", "green", "自助服务", "各类申请和申报"],
      ["track_changes", "blue", "OKR", "随时记录进展，保持沟通"],
      ["person_search", "blue", "招聘", "搜寻、追踪和管理候选人"],
      ["calendar_month", "blue", "我的休假", '<b>6</b> 条待处理'],
      ["payments", "orange", "我的工资单", "查看工资单"],
      ["event_available", "cyan", "休假管理", "查看和审批员工休假"],
      ["groups", "blue", "绩效", "让绩效评估更有效、更轻松"]
    ];
    var quick = '<section class="tpl-people-card tpl-people-quick"><h3>快捷入口</h3><div class="tpl-people-quick-grid">' + quickItems.map(function (item) {
      return button('<span class="tpl-people-entry-icon is-' + item[1] + '">' + icon(item[0]) + '</span><span><strong>' + item[2] + '</strong><small>' + item[3] + "</small></span>", "is-secondary tpl-people-entry", 'type="button"');
    }).join("") + button('<span class="tpl-people-entry-icon is-add">' + icon("add") + '</span><span><strong>添加常用</strong><small>选择新的快捷入口</small></span>', "is-secondary tpl-people-entry is-add", 'type="button"') + "</div></section>";
    var todoNames = [["休假", "6 份待评估"], ["审批", "6 份待评估"], ["工作流", "6 份待评估"], ["电子签", "6 份待评估"]];
    var todos = '<section class="tpl-people-card tpl-people-todo"><h3>待办</h3><div>' + todoNames.map(function (item, index) {
      return button('<span class="tpl-people-todo-icon">' + icon(["calendar_month", "approval", "progress_activity", "draw"][index]) + '</span><strong>' + item[0] + '</strong><small><b>6</b> 份待评估</small>' + icon("chevron_right"), "is-text tpl-people-todo-row", 'type="button"');
    }).join("") + "</div></section>";
    var groups = [
      { title: "自助服务", icon: "badge", tone: "green", links: "自助服务　　我的试用期<br>我的休假　　我的电子签<br>我的工资单" },
      { title: "招聘", icon: "person_search", links: "招聘　　　　内推<br>简历评估　　我的面试<br>人才库" },
      { title: "人才发展", icon: "menu_book", tone: "cyan", links: "OKR　　　　 字节学习<br>随时反馈　　绩效" }
    ].map(function (item) {
      return source("C-34", '<article class="tpl-people-app-card"><header><span class="tpl-people-app-icon is-' + (item.tone || "blue") + '">' + icon(item.icon) + '</span><strong>' + item.title + '</strong></header><div>' + item.links + "</div></article>", "is-card");
    }).join("");
    var banner = source("C-49", '<a class="tpl-people-banner" href="#"><span><strong>春季招聘正式启动</strong><small>加入我们，打造高效愉悦的办公平台</small></span><span class="tpl-people-space-art" aria-hidden="true">✦</span></a>', "is-alert");
    var notices = '<section class="tpl-people-announcements"><h3>公告</h3><a class="is-blue" href="#"><span><strong>直播风控质检专员</strong><small>北京 直播-社区安全风控</small></span><i>◎</i></a><a class="is-red" href="#"><span><strong>直播审核专员</strong><small>北京 直播-社区安全风控</small></span><i>◆</i></a><a class="is-purple" href="#"><span><strong>抖音电商直播审核专员</strong><small>北京 直播-社区安全风控</small></span><i>♪</i></a></section>';
    var top = source("C-12", '<nav class="tpl-people-topbar" aria-label="员工工作台导航"><div class="tpl-people-brand"><button type="button" aria-label="应用">' + icon("apps") + '</button><span class="tpl-people-logo" aria-hidden="true">●</span><i></i><strong>员工工作台</strong></div><div class="tpl-people-tools"><label>' + icon("search") + '<input aria-label="搜索" placeholder="搜索应用、员工等内容"></label><button type="button" aria-label="帮助">' + icon("headset_mic") + '</button>' + source("C-32", H.avatarSpec({ text: "林", size: 28, label: "当前用户" }), "is-avatar") + "</div></nav>", "is-navigation");
    return '<div class="tpl-people-page ' + (compact ? "is-compact" : "") + '"><header class="tpl-people-hero">' + top + '<div class="tpl-people-context"><span>加急用在刀刃上，不要上来就「加急」</span><strong>2020-02-06 星期三</strong></div></header><main class="tpl-people-layout"><div class="tpl-people-main">' + quick + banner + '<section class="tpl-people-apps"><h3>全部应用</h3><div>' + groups + "</div></section></div><aside class=\"tpl-people-rail\">" + todos + notices + "</aside></main></div>";
  }

  function typographyTemplate(compact) {
    var tabs = source("C-41", H.tabsSpec({ labels: ["概述", "活动记录", "关联对象"], panel: false }), "is-tabs");
    var notice = source("C-49", H.alertSpec({ kind: "info", title: "信息已同步", text: "以下内容更新于今天 10:24，辅助说明使用次要文字层级。", closable: false }), "is-alert");
    var facts = '<aside class="tpl-type-facts"><h3>关键信息</h3><dl><div><dt>负责人</dt><dd>' + source("C-32", H.avatarSpec({ text: "林", size: 24, label: "林知夏" }), "is-avatar") + "林知夏</dd></div><div><dt>当前状态</dt><dd>" + tag("进行中", "blue", "progress_activity") + '</dd></div><div><dt>更新时间</dt><dd>2026-07-31 10:24</dd></div><div><dt>所属空间</dt><dd>企业服务 / 运营平台</dd></div></dl>' + button("编辑信息", "", 'type="button"', "edit") + "</aside>";
    var article = '<article class="tpl-type-article"><p class="tpl-type-lead">这是一段用于概括页面任务的引导文字。它比正文更醒目，但不会替代页面标题，也不会与状态标签争抢注意力。</p><h3>信息结构</h3><p>正文使用既有 Body 字阶和稳定行高。标题、段落、列表与辅助说明形成可预测的阅读节奏，单行长度控制在易读范围内。</p><ul><li>标题负责定位当前对象，不承载全部说明。</li><li>摘要回答“这是什么”，正文回答“如何理解和处理”。</li><li>辅助信息放入事实栏，避免打断主阅读路径。</li></ul><h3>间距节奏</h3><p>同一语义组内部使用较小间距；不同区块之间使用更大的区分间距。所有数值来自现有 spacing token，不使用临时像素修补。</p>' + notice + "</article>";
    var actions = button("返回列表", "", 'type="button"', "arrow_back") + button("更多操作", "", 'type="button"', "more_horiz") + button("完成", "is-primary", 'type="button"', "check");
    var content = compositionHeader("排版层级 / 信息详情", "以标题、摘要、正文、说明四层字阶组织内容，并控制正文行长。", actions) + tabs + '<div class="tpl-type-layout">' + article + facts + "</div>" + (compact ? "" : viewportMap([["L / M", "8 + 4 · 正文限宽"], ["S", "事实栏前置"], ["XS", "单列 · 字阶按 Token 缩放"]]));
    return appShell(content, compact, { fixed: true });
  }

  function alignmentTemplate(compact) {
    var search = source("C-21", H.inputSpec({ prefix: "search", clear: true, placeholder: "搜索名称或负责人" }), "is-search");
    var status = source("C-23", H.sourceSelect({ selected: ["全部状态"], items: ["全部状态", "进行中", "已完成"], open: false, clearable: false }), "is-select");
    var owner = source("C-23", H.sourceSelect({ selected: ["全部负责人"], items: ["全部负责人", "林知夏", "顾言川"], open: false, clearable: false }), "is-select");
    var filters = '<section class="tpl-align-filters" data-align-guide><div class="tpl-align-field"><label>关键词</label>' + search + '</div><div class="tpl-align-field"><label>状态</label>' + status + '</div><div class="tpl-align-field"><label>负责人</label>' + owner + '</div><div class="tpl-align-filter-actions">' + button("重置", "", 'type="button"') + button("查询", "is-primary", 'type="button"', "search") + "</div></section>";
    var table = source("C-40", H.tableDemo({
      toolbar: false,
      headings: ["名称", "状态", "负责人", "更新时间", "操作"],
      rows: [
        { label: "客户门户改版", cells: ["客户门户改版", tag("进行中", "blue"), "林知夏", "今天 10:24", button("查看", "is-text", 'type="button"')] },
        { label: "数据归档规则", cells: ["数据归档规则", tag("待处理", "orange"), "顾言川", "昨天 16:40", button("查看", "is-text", 'type="button"')] },
        { label: "服务权限梳理", cells: ["服务权限梳理", tag("已完成", "green"), "许清和", "07-28 09:12", button("查看", "is-text", 'type="button"')] }
      ],
      rightColumns: [3, 4],
      totalText: "共 36 条结果",
      paginationHtml: H.paginationSpec({ current: 1, totalPages: 4, pages: [1, 2, 3, 4], small: true })
    }), "is-data-table");
    var actions = button("导出", "", 'type="button"', "download") + button("新建对象", "is-primary", 'type="button"', "add");
    var content = compositionHeader("对齐操作区 / 筛选结果", "标题、字段标签、控件、表格和分页共享左右边界与操作基线。", actions) + filters + '<section class="tpl-align-results"><div class="tpl-section-head"><div><h3>查询结果</h3><small>筛选区与表格使用同一内容边界</small></div>' + tag("36 条", "neutral") + "</div>" + table + "</section>" + (compact ? "" : viewportMap([["L / M", "控件底边对齐"], ["S", "两行仍同边界"], ["XS", "单列 + 表格内部滚动"]]));
    return appShell(content, compact, { fixed: true });
  }

  D.pageTemplateSpecimens = {
    render: function render(template, compact) {
      var type = typeof template === "string" ? template : template.preview;
      if (type === "list") return list(compact);
      if (type === "master-detail") return masterDetail(compact);
      if (type === "settings") return settings(compact);
      if (type === "dashboard") return dashboard(compact);
      if (type === "intro") return intro(compact);
      if (type === "document") return documentTemplate(compact);
      if (type === "modal") return modal(compact);
      if (type === "form") return formTemplate(compact);
      if (type === "auth") return auth(compact);
      if (type === "fluid-grid") return fluidGrid(compact);
      if (type === "bounded-portal") return boundedPortal(compact);
      if (type === "typography") return typographyTemplate(compact);
      if (type === "alignment") return alignmentTemplate(compact);
      return portal(compact);
    }
  };

  D.templates.forEach(function registerTemplateContract(template) {
    D.registerTemplate(template.id, {
      contract: template,
      renderSpecimen: function renderSpecimen(compact) {
        return D.pageTemplateSpecimens.render(template, compact);
      }
    });
  });
})();
