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
    var emptyStateSpec = H.emptyStateSpec;
        return row("使用规则", [
          cell("初始 / 空数据 / 无结果 / 错误 / 完成反馈", emptyStateSpec({ title: "No Permission", description: "The current identity has no permission to view.", primary: "Request permission", icon: "lock" }))
        ], "任何空状态都需要相关描述；如有解决方案或引导方法，在明显位置提供") + row("组成要素", [
          cell("插画 / 标题 / 描述 / 按钮", '<div class="empty-anatomy">' + emptyStateSpec({ title: "No content", primary: "Main action", secondary: "Secondary" }) + '<ol><li>插画</li><li>标题（可选）</li><li>描述</li><li>按钮（可选）</li></ol></div>')
        ], "同时存在主次按钮时，主要行动优先；空状态插画不可抢占 CTA 视觉焦点") + row("空状态反馈组件 · 插画类型", [
          cell("负反馈 · 错误/故障", emptyStateSpec({ tone: "negative", title: "File loading failed", description: "Please check your network connection.", primary: "Retry", icon: "error" })),
          cell("中性反馈 · 无结果/权限", emptyStateSpec({ tone: "neutral", title: "No search results", description: "Try another keyword or filter.", secondary: "Clear filters", icon: "search_off" })),
          cell("正反馈 · 首次体验/完成", emptyStateSpec({ tone: "positive", title: "Invitation complete", description: "You have completed the invitation.", primary: "Continue", icon: "celebration" }))
        ]) + row("空状态反馈组件 · 负反馈使用场景", [
          cell("页面加载失败", emptyStateSpec({ tone: "negative", title: "文件加载失败", description: "请检查你的网络连接", primary: "重新加载", icon: "cloud_off" })),
          cell("404 / 500 / 链接失效", emptyStateSpec({ tone: "negative", title: "Page unavailable", description: "The link may have expired.", primary: "Back to home", icon: "error" }))
        ]) + row("空状态反馈组件 · 中性反馈使用场景", [
          cell("搜索 / 筛选无结果", emptyStateSpec({ title: "输入关键词或使用过滤器查找", description: "No matching message records.", secondary: "Clear filters", icon: "search" })),
          cell("无权限", emptyStateSpec({ title: "No permission", description: "Request access from the owner.", primary: "Request permission", icon: "lock" })),
          cell("未选中 / 无预览", emptyStateSpec({ title: "Select an item", description: "Choose a record from the list to preview.", icon: "preview" }))
        ]) + row("空状态反馈组件 · 正反馈使用场景", [
          cell("首次启用功能", emptyStateSpec({ tone: "positive", title: "Create auto filters", description: "Automatically manage incoming mail.", primary: "Create auto filters", icon: "auto_awesome" })),
          cell("目标任务完成", emptyStateSpec({ tone: "positive", title: "All done", description: "Your invitation has been sent.", primary: "Continue", icon: "task_alt" })),
          cell("加载状态", emptyStateSpec({ tone: "neutral", title: "Loading", description: "Your request is being processed.", icon: "progress_activity" }))
        ]) + row("设计元素 · 标题与描述", [
          cell("标题 16px Medium / N900", emptyStateSpec({ title: "No content", description: "Negative feedback is empty, mostly used for data or content." })),
          cell("无标题，仅描述", emptyStateSpec({ title: false, description: "There is no content displayed under the current list." })),
          cell("推荐最大文字宽 230px", '<div class="empty-copy-width">' + emptyStateSpec({ title: "No content", description: "A concise sentence explains why the area is empty and what the user can do next." }) + "</div>")
        ]) + row("设计元素 · 按钮排列", [
          cell("左右排列 · 主要行动优先", emptyStateSpec({ title: "No content", primary: "Main action", secondary: "Secondary" })),
          cell("上下堆叠 · 8px", '<div class="empty-actions-stack">' + emptyStateSpec({ title: "No content", primary: "Main action", secondary: "Secondary" }) + "</div>")
        ]) + row("插画三端尺寸适配", [
          cell("PC · 120×120", '<div class="empty-size-demo is-pc">' + emptyStateSpec({ title: "No content" }) + "</div>"),
          cell("Web · 100×100", '<div class="empty-size-demo is-web">' + emptyStateSpec({ title: "No content" }) + "</div>"),
          cell("Mobile · 80×80", '<div class="empty-size-demo is-mobile">' + emptyStateSpec({ title: "No content" }) + "</div>"),
          cell("极小卡片 · 60px", '<div class="empty-size-demo is-compact">' + emptyStateSpec({ title: false, compact: true }) + "</div>")
        ], "所有间距满足 4N 原则") + row("位置说明", [
          cell("客户端卡片内居中", '<div class="empty-position-stage is-card">' + emptyStateSpec({ title: "No mail yet" }) + "</div>"),
          cell("客户端全页面总高居中", '<div class="empty-position-stage is-page">' + emptyStateSpec({ title: "No content", page: true }) + "</div>"),
          cell("复合场景 · 插画顶部对齐", '<div class="empty-composite">' + emptyStateSpec({ title: "No mail yet" }) + emptyStateSpec({ title: "No search results", secondary: "Clear" }) + "</div>")
        ]) + row("网页端内", [
          cell("固定模块范围上下居中", '<div class="empty-position-stage is-web-stage">' + emptyStateSpec({ title: "No content" }) + "</div>"),
          cell("多个空状态按最复杂构成顶部对齐", '<div class="empty-composite">' + emptyStateSpec({ title: "No content" }) + emptyStateSpec({ title: "No permission", primary: "Request" }) + "</div>")
        ]) + row("初始化组件 · 说明引导类", [
          cell("插画 + 主副标题 + 说明 + 最多 2 个按钮", '<div class="source-initialization"><div class="initialization-art">' + icon("domain") + '</div><div><h3>Unit management</h3><strong>What is a unit</strong><p>A unit is a concept for large enterprises. Create units and related departments according to the business scenario.</p><div>' + button("Main boot button", "is-primary") + button("Secondary boot button") + "</div></div></div>")
        ], "插画 350×350；主标题 24px Semibold；按钮高 40px，最多 2 个") + row("初始化组件 · 行为引导类", [
          cell("卡片式入口", '<div class="source-initialization is-action"><div class="initialization-art">' + icon("groups") + '</div><div class="initialization-cards"><button>Join a team</button><button>Create a team</button></div></div>'),
          cell("表单填写", '<div class="source-initialization is-action"><div class="initialization-art">' + icon("mail") + '</div><form><h3>Open mailbox</h3><input class="b2b-input" placeholder="Enterprise email"><input class="b2b-input" placeholder="Password">' + button("Continue", "is-primary") + "</form></div>")
        ], "页面插画 350px；自定义模块最大 350×350；整体上下居中，可左右更替") + row("初始化组件 · 场景适配", [
          cell("弹窗类 · 250×250 / 840×560", '<div class="initialization-layout is-dialog"><div class="initialization-art">' + icon("groups") + '</div><div><h3>Join or create a team</h3><p>Communicate and collaborate with teammates.</p></div></div>'),
          cell("页面类 · 350×350 / 1200×700", '<div class="initialization-layout is-page"><div class="initialization-art">' + icon("mail") + '</div><div><h3>Open mailbox</h3><p>Integrate with Lark.</p></div></div>'),
          cell("登录注册类 · 250×250", '<div class="initialization-layout is-login"><div class="initialization-art">' + icon("login") + '</div><div><h3>Welcome</h3><p>Sign in to continue.</p></div></div>')
        ], "移动端均转为上下布局，插画 250×250");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "initial", label: "Initial 初始空" },
    { value: "no-result", label: "No result 无结果" },
    { value: "error", label: "Error 异常" },
    { value: "permission", label: "Permission 无权限" },
    { value: "guide", label: "Guide 引导" }
  ];
  var variantCategories = {
    "initial": "创建与引导",
    "no-result": "中性阻断",
    "error": "异常恢复",
    "permission": "中性阻断",
    "guide": "创建与引导"
  };
  var scenarioProps = {
    "initial": { tone: "positive", title: "创建第一个项目", description: "从模板开始，或者创建一个空白项目。", primary: "从模板创建", secondary: "创建空白项目", icon: "auto_awesome" },
    "no-result": { tone: "neutral", title: "没有找到匹配结果", description: "请调整关键词或清除筛选条件。", primary: "清除筛选", secondary: "", icon: "search_off" },
    "error": { tone: "negative", title: "内容加载失败", description: "请检查网络连接后重试。", primary: "重新加载", secondary: "返回", icon: "cloud_off" },
    "permission": { tone: "neutral", title: "暂无访问权限", description: "请向项目管理员申请访问权限。", primary: "申请权限", secondary: "", icon: "lock" },
    "guide": { tone: "positive", title: "开始使用自动化", description: "创建规则后，系统会自动处理符合条件的任务。", primary: "创建自动化", secondary: "查看帮助", icon: "auto_awesome" }
  };
  var parameterKeys = ["variant", "tone", "size", "title", "description", "primary", "secondary", "icon"];

  function resolveSelection(selection) {
    var base = Object.assign({}, scenarioProps[selection.variant]);
    var tone = selection.tone === "scenario" ? base.tone : selection.tone;
    var title = selection.title === "hidden" ? false : base.title;
    var description = base.description;
    if (selection.content === "long") {
      if (title !== false) title += "·用更清晰的下一步引导用户完成当前任务";
      description += " 这段补充说明用于验证长文本在推荐最大宽度下保持居中、可读且不造成页面溢出。";
    }
    var primary = base.primary;
    var secondary = base.secondary;
    if (selection.actions === "both") {
      primary = primary || "继续";
      secondary = secondary || "暂不处理";
    } else if (selection.actions === "primary") {
      primary = primary || "继续";
      secondary = "";
    } else if (selection.actions === "secondary") {
      primary = "";
      secondary = secondary || "返回";
    } else if (selection.actions === "none") {
      primary = "";
      secondary = "";
    }
    var props = {
      variant: selection.variant,
      tone: tone,
      size: selection.size,
      title: title,
      description: description,
      primary: primary,
      secondary: secondary,
      icon: base.icon
    };
    return {
      category: variantCategories[selection.variant],
      label: variantOptions.find(function (item) { return item.value === selection.variant; }).label + " · " + (selection.size === "compact" ? "Compact 60px" : "Standard 120px"),
      description: "Renderer 直接调用 H.emptyStateSpec()；语气、标题、说明、图标和最多两个操作都来自当前公开 props。",
      interaction: primary || secondary ? "鼠标点击或键盘 Enter / Space 激活操作，每次只派发一次 b2b:empty-state-action。" : "当前组合没有操作按钮，仅传达状态原因与说明。",
      props: props,
      parameterKeys: parameterKeys.slice()
    };
  }

  var docsConfig = {
    id: "C-36",
    title: "Empty State 空状态",
    introduction: "用于解释初始空、无搜索结果、异常或权限阻断，并在有明确解决路径时提供主次操作。页面负责外部居中和容器尺寸，Renderer 负责 canonical anatomy、tone、compact 几何、原生按钮语义与公开事件。",
    categories: [
      { name: "创建与引导", description: "在初次使用或开始新能力时说明价值，并给出开始路径。" },
      { name: "中性阻断", description: "无结果或无权限时解释原因，优先提供清除筛选或申请权限。" },
      { name: "异常恢复", description: "加载失败或资源不可用时使用负向 tone，并给出可重试的下一步。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: variantCategories[item.value] };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Empty State",
    controlGroups: [
      { key: "variant", label: "场景", options: variantOptions },
      { key: "tone", label: "语气", options: [{ value: "scenario", label: "随场景" }, { value: "neutral", label: "Neutral" }, { value: "positive", label: "Positive" }, { value: "negative", label: "Negative" }] },
      { key: "size", label: "尺寸", options: [{ value: "standard", label: "Standard · 120px" }, { value: "compact", label: "Compact · 60px" }] },
      { key: "title", label: "标题", options: [{ value: "shown", label: "显示" }, { value: "hidden", label: "不显示" }] },
      { key: "actions", label: "操作", options: [{ value: "scenario", label: "随场景" }, { value: "both", label: "主 + 次" }, { value: "primary", label: "仅主操作" }, { value: "secondary", label: "仅次操作" }, { value: "none", label: "无操作" }] },
      { key: "content", label: "内容", options: [{ value: "standard", label: "标准文案" }, { value: "long", label: "长文本" }] }
    ],
    initialSelection: { variant: "guide", tone: "scenario", size: "standard", title: "shown", actions: "scenario", content: "standard" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    resolveSelection: resolveSelection,
    events: ["b2b:empty-state-action"],
    slotSelector: "#empty-state-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-36"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-36"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-36"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-36"]');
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
  D.registerComponent("C-36", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
