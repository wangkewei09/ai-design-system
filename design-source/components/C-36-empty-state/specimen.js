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
          cell("页面类 · 350×350 / 1200×700", '<div class="initialization-layout is-page"><div class="initialization-art">' + icon("mail") + '</div><div><h3>Open mailbox</h3><p>Integrate with System.</p></div></div>'),
          cell("登录注册类 · 250×250", '<div class="initialization-layout is-login"><div class="initialization-art">' + icon("login") + '</div><div><h3>Welcome</h3><p>Sign in to continue.</p></div></div>')
        ], "移动端均转为上下布局，插画 250×250");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [{"value": "no-result", "label": "搜索结果为空"}, {"value": "permission", "label": "暂无权限"}, {"value": "no-data", "label": "暂无数据"}, {"value": "deleted", "label": "文件已被作废/删除"}, {"value": "not-found", "label": "404 NOT FOUND"}];
  var scenarioProps = {"no-result": {"description": "搜索结果为空", "primary": "清除筛选", "secondary": "返回"}, "permission": {"description": "暂无权限", "primary": "申请权限", "secondary": "返回"}, "no-data": {"description": "暂无数据", "primary": "新建", "secondary": "返回"}, "deleted": {"description": "文件已被作废/删除", "primary": "返回列表", "secondary": "返回"}, "not-found": {"description": "404 NOT FOUND", "primary": "返回首页", "secondary": "返回"}};
  var parameterKeys = ["variant", "surface", "size", "title", "description", "primary", "secondary"];
  function resolveSelection(selection) {
    var base = scenarioProps[selection.variant];
    var primary = selection.actions === "both" || selection.actions === "primary" ? base.primary : "";
    var secondary = selection.actions === "both" || selection.actions === "secondary" ? base.secondary : "";
    return {
      category: "空状态", label: base.description,
      description: "根据所在区域选择白底或灰底、页面大图或模块小图。",
      interaction: primary || secondary ? "点击或按 Enter / Space 激活操作。" : "当前组合仅展示图片和状态说明。",
      props: {variant:selection.variant, surface:selection.surface, size:selection.size,
        title:selection.title === "shown" ? "当前状态" : false,
        description:base.description + (selection.content === "long" ? "。请确认当前内容及访问条件，或者联系管理员获取进一步帮助。" : ""),
        primary:primary, secondary:secondary}, parameterKeys:parameterKeys.slice()
    };
  }
  var docsConfig = {
    id:"C-36", title:"Empty State 空状态",
    introduction:"空状态用于在内容缺失或无法访问时说明当前情况。支持搜索无结果、暂无权限、暂无数据、文件作废或删除、404 页面五种状态。",
    categories:[{name:"空状态",description:"插图与说明对应当前状态，必要时提供后续操作。"}],
    variants:variantOptions.map(function(item){return {key:item.value,label:item.label,category:"空状态"};}),
    controlsEyebrow:"全部变体与真实交互", controlsHeading:"按维度选择空状态",
    controlGroups:[
      {key:"variant",label:"场景",options:variantOptions},
      {key:"surface",label:"背景",options:[{value:"white",label:"白底"},{value:"gray",label:"灰底"}]},
      {key:"size",label:"图片尺寸",options:[{value:"standard",label:"大图 · 页面"},{value:"compact",label:"小图 · 模块"}]},
      {key:"title",label:"标题",options:[{value:"hidden",label:"不显示"},{value:"shown",label:"显示"}]},
      {key:"actions",label:"操作",options:[{value:"none",label:"无操作"},{value:"both",label:"主 + 次"},{value:"primary",label:"仅主操作"},{value:"secondary",label:"仅次操作"}]},
      {key:"content",label:"说明",options:[{value:"standard",label:"标准文案"},{value:"long",label:"长文本"}]}
    ],
    initialSelection:{variant:"no-data",surface:"white",size:"standard",title:"hidden",actions:"none",content:"standard"},
    isSelectionAllowed:function(selection){return !(selection.variant === "not-found" && selection.size === "compact");},
    invalidSelectionReason:function(){return "404 仅提供页面大图，请先选择大图。";},
    variantCoverage:variantOptions.map(function(item){return item.value;}),
    resolveSelection:resolveSelection,events:["b2b:empty-state-action"],slotSelector:"#empty-state-slot"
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
