(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var stepsSpec = H.stepsSpec;
    var verticalLabels = ["Basic information", "Link setting", "Start and end time", "Assessed person", "Evaluation Template"];
    var typeOverview = '<div class="steps-type-overview">' +
      stepsSpec({}) +
      stepsSpec({ simple: true }) +
      '<div class="steps-vertical-pair">' + stepsSpec({ vertical: true }) + stepsSpec({ vertical: true, simple: true }) + "</div>" +
      "</div>";
    var basicOverview = '<div class="steps-basic-overview">' +
      stepsSpec({ labels: ["Step 1", "Step 2", "Step 3", "Step 4"], current: 1 }) +
      stepsSpec({ labels: ["Basic information", "Link setting", "Start and end time"], current: 1 }) +
      stepsSpec({ vertical: true, labels: verticalLabels, current: 1 }) +
      "</div>";
    var simpleOverview = '<div class="steps-simple-overview">' +
      stepsSpec({ simple: true }) +
      stepsSpec({ vertical: true, simple: true }) +
      "</div>";
    var horizontalResponsive = '<div class="steps-horizontal-responsive">' +
      stepsSpec({ long: true }) +
      stepsSpec({ simple: true, long: true }) +
      "</div>";
    var verticalResponsive = '<div class="steps-vertical-responsive">' +
      stepsSpec({ vertical: true, long: true }) +
      stepsSpec({ vertical: true, compact: true, labels: ["Title", "Title", "Title", "Title"] }) +
      stepsSpec({ vertical: true, simple: true, compact: true, labels: ["1. Completed", "2. In progress", "3. Title", "4. Title"] }) +
      "</div>";
    var stateOverview = '<div class="steps-state-overview">' +
      '<div class="steps-state-case">' + stepsSpec({ current: 1 }) + '<span>Finished</span><span>In Progress</span><span>Waiting</span><span></span></div>' +
      '<div class="steps-state-case">' + stepsSpec({ current: 1, error: true }) + '<span></span><span>Error</span><span></span><span></span></div>' +
      '<div class="steps-state-case">' + stepsSpec({ simple: true, current: 1 }) + '<span>Finished</span><span>In Progress</span><span>Waiting</span><span></span></div>' +
      '<div class="steps-state-case">' + stepsSpec({ simple: true, current: 1, error: true }) + '<span></span><span>Error</span><span></span><span></span></div>' +
      '<div class="steps-state-vertical">' +
        '<div><span>Finished</span><span>In Progress</span><span>Waiting</span>' + stepsSpec({ vertical: true, simple: true, current: 1 }) + "</div>" +
        '<div><span></span><span>Error</span><span></span>' + stepsSpec({ vertical: true, simple: true, current: 1, error: true }) + "</div>" +
      "</div></div>";

    return row("使用规则", [
      cell("适用", '<ul class="steps-rule-list"><li>展现线性任务的当前进度</li><li>帮助用户理解前后步骤</li><li>推荐 3～7 个节点</li></ul>'),
      cell("不适用", '<ul class="steps-rule-list is-avoid"><li>不代替同级内容 Tabs</li><li>不表达无顺序的并列状态</li><li>超过 7 步先优化任务流程</li></ul>')
    ], "步骤条用于有明确先后关系的复杂任务") + row("组成要素", [
      cell("节点 / 标题 / 辅助说明 / 连接线", '<div class="steps-anatomy">' + stepsSpec({}) + '<ol><li>步骤节点</li><li>标题</li><li>辅助说明</li><li>连接线</li></ol></div>')
    ], "源图红色编号只用于解释，不进入组件内容") + row("控件类型 · 类型总览", [
      cell("横向基础 / 横向简单 / 纵向基础 / 纵向简单", typeOverview)
    ], "横向与纵向的基本构成一致") + row("基础步骤条", [
      cell("3～7 个节点 · 支持自定义节点文案", basicOverview)
    ], "横向与纵向基础步骤条使用相同节点语义") + row("简单步骤条", [
      cell("页面空间受限 · 无需强调节点", simpleOverview)
    ], "推荐在标题文本中使用数字作为前缀") + row("通用样式规则 · 尺寸说明", [
      cell("节点 28px · 文本间距 4px", '<div class="steps-measure"><span>28px / 4px</span>' + stepsSpec({}) + "</div>"),
      cell("标题最多两行 · 说明最多两行", stepsSpec({ vertical: true, long: true }))
    ], "节点文字区域同宽；纵向标题与基础节点中心对齐") + row("横向步骤条自适应", [
      cell("等宽自适应 · 推荐间距 24px", horizontalResponsive)
    ], "容器继续变窄时内部滚动，不压缩到不可读") + row("纵向步骤条自适应", [
      cell("随内容高度伸展 · 间距使用 4 的倍数", verticalResponsive)
    ], "整体宽度根据内容和场景判断") + row("交互说明 · 状态总览", [
      cell("基础 / 简单 / 纵向 · 完成 / 进行中 / 等待 / 错误", stateOverview)
    ], "点击可交互节点后，前序完成、当前进行中、后续未开始") + row("特殊交互", [
      cell("步骤状态不变，只切换当前操作项", stepsSpec({ tabs: true, labels: ["Title  12:00:08", "Title", "Title"], current: 1 }))
    ], "选中项仅显示底部蓝线，不改变步骤进度状态") + row("步骤条 Steps 与时间轴 Timeline 对比", [
      cell("Steps · 完成复杂任务", '<div class="steps-compare"><strong>步骤条</strong><span>3～7 个有序节点</span><span>标题与描述简短</span></div>'),
      cell("Timeline · 追溯事件", '<div class="steps-compare"><strong>时间轴</strong><span>以时间点为核心</span><span>事件描述可更详细</span></div>')
    ], "步骤条面向任务完成；时间轴面向历史追溯");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var labels = ["基本信息", "权限配置", "确认提交", "完成"];
  var descriptions = ["填写项目基本信息", "设置成员与角色", "检查配置并提交", "流程处理完成"];
  var parameterKeys = ["variant", "current", "labels", "descriptions", "clickable", "error"];
  var variantMeta = {
    "basic-horizontal": ["Basic steps 基础步骤", "Basic horizontal 基础横向", "水平节点、标题、说明与连接线完整呈现。"],
    "basic-vertical": ["Basic steps 基础步骤", "Basic vertical 基础纵向", "纵向展开内容，连接线随步骤内容高度延伸。"],
    "simple-horizontal": ["Simple steps 简单步骤", "Simple horizontal 简单横向", "弱化节点，用文字和箭头表达线性关系。"],
    "simple-vertical": ["Simple steps 简单步骤", "Simple vertical 简单纵向", "窄宽容器中使用轻量纵向节点与连接线。"],
    "tab-step": ["Tab step 标签步骤", "Tab step 标签步骤", "只切换当前操作项，不改写完成/等待进度语义。"]
  };

  function invalidSelectionReason(selection) {
    if (selection.variant === "tab-step" && selection.clickable === "false") return "Tab step 只有可交互源形态";
    if (selection.variant === "tab-step" && selection.state === "error") return "Tab step 无源证据支持 Error";
    return "";
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var meta = variantMeta[selection.variant];
    var descriptionLabel = selection.description === "with" ? "With description 带说明" : "Without description 不带说明";
    var interactionLabel = selection.clickable === "false" ? "Static 静态" : "Clickable 可点击";
    var stateLabel = selection.state === "error" ? "Error 错误" : "Normal 正常";
    return {
      category: meta[0],
      label: meta[1] + " · Step " + (Number(selection.current) + 1) + " 步骤 " + (Number(selection.current) + 1) + " · " + descriptionLabel + " · " + interactionLabel + " · " + stateLabel,
      description: meta[2],
      interaction: selection.clickable === "false" ? "静态展示不提交事件。" : (selection.variant === "tab-step" ? "点击或 Enter/Space 提交当前 Tab；方向键/Home/End 移动焦点，再提交时只触发一次 b2b:steps-tab-change。" : "点击或 Enter/Space 提交当前步骤；方向键/Home/End 移动焦点，每次提交只触发一次 b2b:steps-change。"),
      props: {
        variant: selection.variant,
        current: Number(selection.current),
        labels: labels.slice(),
        descriptions: selection.description === "with" ? descriptions.slice() : [],
        clickable: selection.clickable === "true",
        error: selection.state === "error"
      },
      parameterKeys: parameterKeys.slice()
    };
  }

  var docsConfig = {
    id: "C-14",
    title: "Steps 步骤条",
    introduction: "展示有明确先后关系的任务进度。Renderer 只校验数据并将 variant 映射到 H.stepsSpec；DOM、样式、点击、键盘、焦点、ARIA 和两类公开事件均由 canonical source 所有。",
    categories: [
      { name: "Basic steps 基础步骤", description: "完整节点与连接线，可水平或纵向排列。" },
      { name: "Simple steps 简单步骤", description: "空间受限时弱化节点，保留有序任务语义。" },
      { name: "Tab step 标签步骤", description: "Tab step 标签步骤只表达当前操作项，不改变步骤进度。" }
    ],
    variants: Object.keys(variantMeta).map(function (key) { return { key: key, label: variantMeta[key][1], category: variantMeta[key][0] }; }),
    controlsEyebrow: "五种 contract 变体与真实状态",
    controlsHeading: "选择合法组合，操作真实 Steps",
    controlGroups: [
      { key: "variant", label: "变体", options: Object.keys(variantMeta).map(function (value) { return { value: value, label: variantMeta[value][1] }; }) },
      { key: "current", label: "当前步骤", options: [0, 1, 2, 3].map(function (value) { return { value: String(value), label: "Step " + (value + 1) + " 步骤 " + (value + 1) }; }) },
      { key: "description", label: "说明", options: [{ value: "with", label: "With description 带说明" }, { value: "without", label: "Without description 不带说明" }] },
      { key: "clickable", label: "交互", options: [{ value: "true", label: "Clickable 可点击" }, { value: "false", label: "Static 静态" }] },
      { key: "state", label: "状态", note: "Hover 悬停 / Focus 焦点请直接操作组件；非法组合会禁用", options: [{ value: "normal", label: "Normal 正常" }, { value: "error", label: "Error 错误" }] }
    ],
    initialSelection: { variant: "basic-horizontal", current: "1", description: "with", clickable: "true", state: "normal" },
    variantCoverage: Object.keys(variantMeta),
    normalizeSelection: function (selection, changedKey) {
      if (changedKey === "variant" && selection.variant === "tab-step") { selection.clickable = "true"; selection.state = "normal"; }
      return selection;
    },
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection) {
      if (name === "b2b:steps-change" || name === "b2b:steps-tab-change") selection.current = String(event.detail.index);
      return selection;
    },
    events: ["b2b:steps-change", "b2b:steps-tab-change"],
    slotSelector: "#steps-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-14"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-14"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-14"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-14"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-14", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
