(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var dialogSpec = H.dialogSpec;
    var notificationSpec = H.notificationSpec;
        return row("使用规则 · 反馈组件优先级", [
          cell("全局提示 Toast · 轻量", '<div class="toast-spec is-info">' + icon("info") + '<span>短暂反馈操作结果</span></div>'),
          cell("常驻提示 Notice · 中等", '<div class="alert-spec is-warning">' + icon("warning") + '<div><p>靠近上下文持续展示。</p></div></div>'),
          cell("通知 Notification · 中等", notificationSpec({ title: "System notification", text: "系统推送或复杂信息，通常位于右上角。" })),
          cell("弹窗 Dialog · 最高", dialogSpec({ title: "Decision required", body: "提供重要信息或决策。" }))
        ], "根据消息量、停留时间、用户操作和动作目标选择组件，不以视觉偏好替代语义") + row("组成要素 · 基础样式", [
          cell("1 · 图标", notificationSpec({ title: "Message", text: "帮助快速识别属性类别。" })),
          cell("2 · 内容", notificationSpec({ title: "Message", text: "简洁、清晰、直观的文本或图片内容。", icon: false })),
          cell("3 · 标签", notificationSpec({ title: "Message", text: "标签颜色强化类别。", tag: "category" })),
          cell("4 · 标题（可选）", notificationSpec({ title: "Message", text: "消息类型的概括总结。" })),
          cell("5 · 按钮（可选）", notificationSpec({ title: "Message", text: "建议 1–2 个表意明确的按钮。", primary: "Main button", secondary: "Secondary" })),
          cell("6 · 关闭（可选）", notificationSpec({ title: "Message", text: "关闭通知。" }))
        ]) + row("组成要素 · 自定义类通知", [
          cell("标签 + 关闭 + 容器 + 内容/操作区", notificationSpec({ custom: true, title: false, text: "", tag: "category" }))
        ], "自定义内容仍限制在通知容器内，保留明确关闭方式") + row("控件类型 · 基础样式", [
          cell("基础文字通知", notificationSpec({ title: "Message" })),
          cell("基础文字通知（带操作）", notificationSpec({ title: "Message", primary: "Main button" })),
          cell("双操作", notificationSpec({ title: "Message", primary: "Main button", secondary: "Secondary button" }))
        ]) + row("控件类型 · 自定义类通知", [
          cell("自定义内容区域", notificationSpec({ custom: true, title: "Custom notification", text: "根据场景填充内容或操作组件。", primary: "Action" })),
          cell("通话质量反馈", '<article class="notification-spec source-notification is-custom"><div><strong>How about the call quality?</strong><p>This is a message.</p><div class="notification-rating">' + button("差", "") + button("一般", "") + button("好", "is-primary") + "</div></div></article>")
        ]) + row("位置说明与交互", [
          cell("页面右上角 · 顶部/右侧 16px", '<div class="notification-position-demo">' + notificationSpec({ title: "Message" }) + "</div>"),
          cell("右侧滑出", '<div class="notification-motion-demo is-enter">' + notificationSpec({ title: "Slide from right" }) + "</div>"),
          cell("默认 4 秒自动消失", '<div class="notification-auto-demo"><button class="b2b-button is-primary" type="button" data-notification-launch>显示通知</button><span data-notification-host></span></div>'),
          cell("需要交互 · 手动关闭", notificationSpec({ title: "Action required", text: "此通知不会自动关闭。", primary: "Main button" }))
        ], "支持自定义不显示图标、不自动关闭；进入和退出仅改变透明度与水平位移") + row("使用场景", [
          cell("系统推送", notificationSpec({ title: "System message", text: "A complex event needs your attention." })),
          cell("明确告知用户", notificationSpec({ title: "Task result", text: "The async task has completed.", primary: "View result" })),
          cell("图标 + 描述 + 确认操作", notificationSpec({ kind: "warning", title: "Please confirm", text: "Review this message before continuing.", primary: "Confirm" }))
        ], "标题和正文简洁明了，表达状态或内容概括") + row("通用样式规则", [
          cell("图标 · 24 × 24px", notificationSpec({ title: "Message", text: "Icon size 24px" })),
          cell("上下 / 左右间距 · 24px", notificationSpec({ title: "Message", text: "Content spacing 24px" })),
          cell("标题 · 16/24 Medium", notificationSpec({ title: "One-line title", text: "Body 14/22 Regular, recommended 1–2 lines." })),
          cell("主次按钮间距 · 12px", notificationSpec({ title: "Message", primary: "Main button", secondary: "Secondary button" }))
        ], "标题建议 1 行；正文支持多行且高度自适应") + row("颜色说明 · 默认配置 Icon", [
          cell("Info · B500", notificationSpec({ kind: "info", title: "Message" })),
          cell("Success · G500", notificationSpec({ kind: "success", title: "Success" })),
          cell("Warning · O500", notificationSpec({ kind: "warning", title: "Warning" })),
          cell("Error · R500", notificationSpec({ kind: "error", title: "Error" }))
        ], "基础场景使用蓝色；成功使用绿色；重要提醒使用橙色；加急或紧急且通常需操作时使用红色") + row("无图标与自定义样式", [
          cell("无图标 · 标签使用基本配色", notificationSpec({ icon: false, tag: "Message", title: "Message" })),
          cell("关闭按钮 · 16 × 16px", notificationSpec({ title: "Message", text: "Close control" })),
          cell("自定义区域 · 四周 24px", notificationSpec({ custom: true, title: "Custom", text: "", tag: "category" }))
        ]);
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variants = [
    { value: "information", label: "Information", category: "常规状态" },
    { value: "success", label: "Success", category: "常规状态" },
    { value: "warning", label: "Warning", category: "需要注意" },
    { value: "error", label: "Error", category: "需要注意" },
    { value: "without-icon", label: "Without icon", category: "结构变体" },
    { value: "custom", label: "Custom", category: "结构变体" }
  ];
  var variantDescriptions = {
    information: "蓝色状态边与信息图标，用于系统推送或中性异步结果。",
    success: "绿色状态边与成功图标，用于发布、同步或任务完成。",
    warning: "橙色状态边与警告图标，用于需要用户关注的未完成项。",
    error: "红色状态边与错误图标，用于紧急且通常需要后续操作的失败。",
    "without-icon": "保留通知容器与状态边，不显示状态图标。",
    custom: "使用源码固定的自定义占位区域；当前 factory 没有可安全公开的 HTML 或 Node 内容参数。"
  };
  var contentByVariant = {
    information: { title: "项目更新完成", text: "已同步 24 个组件及其最新交互规范。" },
    success: { title: "发布成功", text: "Universe Design System 已发布。" },
    warning: { title: "存在未完成项", text: "还有 3 个组件未完成交互验收。" },
    error: { title: "同步失败", text: "无法读取部分组件源码，请检查文件状态。" },
    "without-icon": { title: "系统消息", text: "组件库将在今晚进行维护。" },
    custom: { title: "自定义通知", text: "" }
  };

  function variantMeta(value) {
    return variants.find(function (item) { return item.value === value; });
  }

  function resolveSelection(selection) {
    var meta = variantMeta(selection.variant);
    var base = contentByVariant[selection.variant];
    var title = selection.title === "hidden" ? false : base.title;
    var text = selection.message === "empty" ? "" : selection.message === "long"
      ? "这是一条用于验证多行高度自适应与长文本换行的通知消息，内容仍保持在 420px 容器内。"
      : base.text;
    var primary = selection.actions === "none" ? "" : selection.variant === "error" ? "重试" : "查看详情";
    var secondary = selection.actions === "dual" ? "稍后处理" : "";
    var props = {
      variant: selection.variant,
      title: title,
      text: text,
      tag: selection.tag === "shown" ? "系统" : "",
      primary: primary,
      secondary: secondary,
      closable: selection.closable === "yes"
    };
    var titleLabel = title === false ? "无标题" : "有标题";
    var messageLabel = { standard: "标准正文", long: "多行正文", empty: "无正文" }[selection.message];
    var actionLabel = { none: "无操作", primary: "单操作", dual: "双操作" }[selection.actions];
    return {
      category: meta.category,
      label: meta.label + " · " + titleLabel + " · " + messageLabel + " · " + actionLabel,
      description: variantDescriptions[selection.variant] + " Hover / Focus 通过真实指针与键盘操作到达；关闭和操作只通过公开 b2b:* 事件上报。",
      interaction: props.closable
        ? "点击或用 Enter / Space 激活关闭按钮，触发一次 b2b:notification-close 并执行源退场动效；操作按钮触发 b2b:notification-action。"
        : "持续通知不渲染关闭按钮；可见操作按钮仍通过 Enter / Space 触发 b2b:notification-action。",
      props: props,
      parameterKeys: ["variant", "title", "text", "tag", "primary", "secondary", "closable"]
    };
  }

  var docsConfig = {
    id: "C-48",
    title: "Notification 通知提醒框",
    introduction: "用于系统推送、复杂信息与跨区域异步结果。Renderer 复用 H.notificationSpec 的真实 DOM、C-48 样式与共享关闭交互；页面只提供业务文案并监听公开事件。",
    categories: [
      { name: "常规状态", description: "Information 与 Success 表达中性推送和成功结果。" },
      { name: "需要注意", description: "Warning 与 Error 表达需关注、需处理或失败结果。" },
      { name: "结构变体", description: "Without icon 与 Custom 仅公开 canonical factory 已有的结构。" }
    ],
    variants: variants.map(function (item) { return { key: item.value, label: item.label, category: item.category }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Notification",
    controlGroups: [
      { key: "variant", label: "类型", options: variants },
      { key: "title", label: "标题", options: [{ value: "shown", label: "显示" }, { value: "hidden", label: "隐藏" }] },
      { key: "message", label: "正文", options: [{ value: "standard", label: "标准" }, { value: "long", label: "多行" }, { value: "empty", label: "无正文" }] },
      { key: "tag", label: "标签", options: [{ value: "none", label: "无标签" }, { value: "shown", label: "显示标签" }] },
      { key: "actions", label: "操作", options: [{ value: "none", label: "无操作" }, { value: "primary", label: "单操作" }, { value: "dual", label: "双操作" }] },
      { key: "closable", label: "关闭", note: "Hover / Focus 请直接操作组件", options: [{ value: "yes", label: "Closable" }, { value: "no", label: "Persistent" }] }
    ],
    initialSelection: { variant: "information", title: "shown", message: "standard", tag: "none", actions: "none", closable: "yes" },
    variantCoverage: variants.map(function (item) { return item.value; }),
    resolveSelection: resolveSelection,
    events: ["b2b:notification-close", "b2b:notification-action"],
    slotSelector: "#notification-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (!docsApi) return Promise.resolve([]);
    if (root.closest && root.closest('[data-component-api-docs-id="C-48"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-48"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-48"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-48"]');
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
  D.registerComponent("C-48", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
