(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var dialogSpec = H.dialogSpec;
    var notificationSpec = H.notificationSpec;
    var alertSpec = H.alertSpec;
    var toastSpec = H.toastSpec;
        return row("使用规则", [
          cell("操作后轻量反馈", toastSpec({ kind: "success", text: "Saved successfully" })),
          cell("全局一致 · 文案一致", '<div class="toast-consistency-demo">' + button("入口 A") + button("入口 B") + toastSpec({ text: "Same operation feedback" }) + "</div>"),
          cell("不承载关键操作", toastSpec({ kind: "warning", text: "Use Notice or Dialog for severe consequences" }))
        ], "操作简单、可逆、已有其他及时反馈时可以不使用 Toast；克制使用并避免遮挡重要内容") + row("相似组件对比", [
          cell("Toast · 轻量 / 自动消失", toastSpec({ text: "Operation feedback" })),
          cell("Notice · 中等 / 持续", alertSpec({ text: "Persistent contextual information" })),
          cell("Notification · 中等 / 复杂", notificationSpec({ title: "System message", text: "Complex pushed information" })),
          cell("Dialog · 高优 / 阻断", dialogSpec({ title: "Confirm", body: "Decision required" }))
        ]) + row("组成要素", [
          cell("1 · 图标（可选）", toastSpec({ text: "Recognize semantic type" })),
          cell("2 · 文本 + 文字链", toastSpec({ text: "Short and clear information", link: true })),
          cell("3 · 关闭（可选）", toastSpec({ text: "Long-lived or over 20 Chinese characters", closable: true })),
          cell("4 · 文字按钮（≤ 2）", toastSpec({ text: "Tell the next action", action: "Undo", secondAction: "View" }))
        ]) + row("组件类型 · 五种语义", [
          cell("Info", toastSpec({ kind: "info", text: "Background condition or task progress", action: "Text Button", closable: true })),
          cell("Success", toastSpec({ kind: "success", text: "Operation completed", action: "Text Button", closable: true })),
          cell("Error", toastSpec({ kind: "error", text: "Operation failed", action: "Retry", closable: true })),
          cell("Warning", toastSpec({ kind: "warning", text: "This may have consequences", action: "Review", closable: true })),
          cell("Loading", toastSpec({ kind: "loading", text: "Loading…", action: "Cancel" }))
        ], "不支持扩展语义类型或自定义颜色") + row("交互说明", [
          cell("非模态 · 不打断操作", '<div class="toast-context-demo"><button class="b2b-button">继续操作页面</button>' + toastSpec({ text: "Feedback stays non-blocking" }) + "</div>"),
          cell("可撤销 / 回退", toastSpec({ kind: "success", text: "Item deleted", action: "Undo" })),
          cell("即时出现 / 自动消失 / Hover 暂停", '<div class="toast-auto-demo"><button class="b2b-button is-primary" type="button" data-toast-launch>显示 4 秒 Toast</button><span data-toast-host></span></div>')
        ]) + row("显示规则 · 自动消失时长", [
          cell("无操作 · 至少 4s", toastSpec({ text: "0–40 中文字符：3–5s" })),
          cell("无操作长文案 · 6–8s", toastSpec({ multiline: true, text: "40–80 个中文字符时，建议显示 6–8 秒，字符越多时间越长。" })),
          cell("有操作 · 至少 6s", toastSpec({ text: "0–40 中文字符：4–6s", action: "Undo" })),
          cell("有操作长文案 · 6–10s", toastSpec({ multiline: true, text: "40–80 个中文字符且包含操作时，建议显示 6–10 秒。", action: "Action" })),
          cell("加载事件 · 不自动消失", toastSpec({ kind: "loading", text: "持续到事件完成或用户关闭", closable: true }))
        ], "总体最短 3s、最长 10s；Hover 取消计时，离开后重新计时") + row("多条显示", [
          cell("默认最多 2 条 · 最新在下", '<div class="toast-stack-demo">' + toastSpec({ text: "Earlier feedback" }) + toastSpec({ kind: "success", text: "Latest feedback" }) + "</div>"),
          cell("相同反馈合并", toastSpec({ text: "Saved successfully × 3" })),
          cell("超过 Max count · 挤掉最早消息", '<div class="toast-stack-demo">' + toastSpec({ text: "Message 2" }) + toastSpec({ text: "Message 3" }) + "</div>")
        ]) + row("位置说明", [
          cell("桌面模块 / 页面 / 系统 · 横向居中", '<div class="toast-position-demo">' + toastSpec({ text: "Centered horizontally" }) + "</div>"),
          cell("Web · 距顶部 32px", '<div class="toast-position-demo is-web">' + toastSpec({ text: "Web: 32px" }) + "</div>"),
          cell("PC · 距顶部 72px", '<div class="toast-position-demo is-pc">' + toastSpec({ text: "PC: 72px" }) + "</div>"),
          cell("父级框架高于子级", '<div class="toast-layer-demo"><span>Parent framework</span>' + toastSpec({ text: "Parent-level Toast" }) + '<section>Child framework' + toastSpec({ text: "Child-level Toast" }) + "</section></div>")
        ]) + row("展示说明 · 触发上下文", [
          cell("Dialog 中触发 · 页面顶部", '<div class="toast-dialog-demo">' + dialogSpec({ title: "Title content", body: "Dialog body" }) + toastSpec({ text: "Info from dialog", action: "Text Button" }) + "</div>"),
          cell("独立窗口 · 当前窗口显示", '<div class="toast-window-demo"><header>Independent window</header>' + toastSpec({ kind: "success", text: "Saved successfully" }) + "</div>"),
          cell("小程序 / 网页应用 · 应用内", '<div class="toast-miniapp-demo"><header>Mini app</header>' + toastSpec({ text: "Mini app feedback" }) + "</div>"),
          cell("Web 多 Tab · 留在原任务窗口", '<div class="toast-tabs-demo"><nav>Page A　 Page B</nav><main>' + toastSpec({ text: "Belongs to Page A" }) + "</main></div>"),
          cell("原窗口关闭 · App 或 OS 全局", '<div class="toast-os-demo"><span>App global</span>' + toastSpec({ kind: "success", text: "Global operation completed" }) + "</div>")
        ]) + row("自适应 · 组件宽度", [
          cell("随文字自适应 · 最大 600px", toastSpec({ text: "The width follows the text adaptively and never exceeds 600px." })),
          cell("页面变化 · 两侧安全边距", '<div class="toast-safe-demo">' + toastSpec({ text: "Responsive width" }) + "</div>"),
          cell("多行最多 2 行 · 超出省略", toastSpec({ multiline: true, text: "Support newline display when text is too long or in multiple languages; the visible copy is limited to two lines and additional content is represented by dots." }))
        ]) + row("按钮与关闭布局", [
          cell("单行 · 按钮右对齐", toastSpec({ text: "Short prompt", action: "Text Button" })),
          cell("空间不足 / 多行 · 按钮下一行", toastSpec({ multiline: true, text: "Support multiline content when the message cannot fit.", action: "Text Button", secondAction: "Text Button" })),
          cell("关闭与第一行 / Icon 对齐", toastSpec({ multiline: true, text: "Main types of operations included: text link, text button and close button.", action: "Action", closable: true }))
        ]) + row("使用建议", [
          cell("正确 · 匹配消息比重", '<div class="toast-practice">' + toastSpec({ kind: "success", text: "The host has turned on automatic mute" }) + "</div>"),
          cell("避免 · 冗余反馈 / 信息过剩", '<div class="toast-practice is-avoid">' + toastSpec({ text: "Repeated feedback" }) + toastSpec({ text: "Repeated feedback" }) + notificationSpec({ title: "Repeated feedback", text: "Same event" }) + "</div>")
        ]);
  }

  var variantOptions = [
    { value: "information", label: "Information", category: "即时结果" },
    { value: "success", label: "Success", category: "即时结果" },
    { value: "warning", label: "Warning", category: "需要关注" },
    { value: "error", label: "Error", category: "需要关注" },
    { value: "loading", label: "Loading", category: "处理中" }
  ];

  function invalidSelectionReason(selection) {
    if (selection.variant === "loading" && selection.dismiss !== "persistent") return "Loading 源码规则为持续到事件完成或用户关闭，不自动消失";
    if (selection.actions === "two" && selection.dismiss === "timer-short") return "两个操作按钮的 Toast 至少展示 6 秒";
    if (selection.dismiss === "persistent" && selection.close === "no" && selection.variant !== "loading") return "非 Loading 的持久 Toast 必须提供关闭路径";
    return "";
  }

  function isSelectionAllowed(selection) {
    return !invalidSelectionReason(selection);
  }

  function normalizeSelection(selection, changedKey) {
    if (selection.variant === "loading") {
      selection.dismiss = "persistent";
    }
    if (selection.actions !== "none" && selection.dismiss === "timer-short") selection.dismiss = "timer-long";
    if (changedKey === "dismiss" && selection.dismiss === "persistent" && selection.variant !== "loading") selection.close = "yes";
    return selection;
  }

  function resolveSelection(selection) {
    var reason = invalidSelectionReason(selection);
    if (reason) throw new Error(reason);
    var variant = variantOptions.find(function (item) { return item.value === selection.variant; });
    var actionable = selection.actions !== "none";
    var duration = selection.dismiss === "persistent" ? 0 : selection.dismiss === "timer-long" || actionable ? 6000 : 4000;
    var text = selection.content === "long"
      ? "当前操作已经完成，相关记录正在同步到协作成员与历史日志。你可以查看处理详情，或在同步结束前撤销本次操作。"
      : selection.variant === "loading" ? "正在同步组件源码…" : "组件参数已更新";
    return {
      category: variant.category,
      label: variant.label + " · " + (selection.actions === "none" ? "无操作" : selection.actions === "one" ? "单操作" : "双操作"),
      description: "单行高 40px，两行模式高 60px；图标、文字、操作和关闭对齐首行。提示在页面所选位置出现，鼠标悬停或键盘焦点进入时暂停倒计时。",
      interaction: actionable
        ? "点击文字按钮验证 b2b:toast-action 恰好一次；Hover 暂停自动消失，离开后继续计时。"
        : selection.close === "yes" ? "点击关闭验证离场动效与 b2b:toast-close 恰好一次。" : "等待计时完成并验证 b2b:toast-dismiss 恰好一次。",
      props: {
        variant: selection.variant,
        text: text,
        action: selection.actions === "none" ? null : selection.variant === "error" ? "重试" : "查看",
        secondAction: selection.actions === "two" ? "撤销" : null,
        closable: selection.close === "yes",
        multiline: selection.content === "long",
        showIcon: selection.icon === "yes",
        duration: duration,
        placement: selection.placement
      },
      parameterKeys: ["variant", "text", "action", "secondAction", "closable", "multiline", "showIcon", "duration", "placement"]
    };
  }

  var docsConfig = {
    id: "C-50",
    title: "Toast 临时提示",
    introduction: "用于短暂反馈即时操作结果，可选择页面顶部居中、右上、底部居中或右下。信息轻量，不打断当前任务；提供操作时留出足够处理时间。",
    categories: [
      { name: "即时结果", description: "Information 与 Success 用于轻量、可逆或已经完成的操作反馈。" },
      { name: "需要关注", description: "Warning 与 Error 提示后果或失败，并可提供最多两个文字操作。" },
      { name: "处理中", description: "Loading 持续到任务完成或用户关闭，不使用自动消失计时。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: item.category }; }),
    controlsEyebrow: "全部合法变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Toast",
    controlGroups: [
      { key: "variant", label: "语义", options: variantOptions },
      { key: "placement", label: "出现位置", options: [{ value: "top-center", label: "顶部居中" }, { value: "top-right", label: "右上" }, { value: "bottom-center", label: "底部居中" }, { value: "bottom-right", label: "右下" }] },
      { key: "content", label: "内容", options: [{ value: "short", label: "单行短文本" }, { value: "long", label: "两行长文本" }] },
      { key: "actions", label: "操作", options: [{ value: "none", label: "无操作" }, { value: "one", label: "一个操作" }, { value: "two", label: "两个操作" }] },
      { key: "dismiss", label: "消失规则", note: "Hover 请直接停留在真实 Toast 上", options: [{ value: "timer-short", label: "4 秒" }, { value: "timer-long", label: "6 秒" }, { value: "persistent", label: "持续显示" }] },
      { key: "close", label: "关闭", options: [{ value: "yes", label: "可关闭" }, { value: "no", label: "无关闭" }] },
      { key: "icon", label: "图标", options: [{ value: "yes", label: "显示" }, { value: "no", label: "隐藏" }] }
    ],
    initialSelection: { variant: "information", content: "short", actions: "none", dismiss: "persistent", close: "yes", icon: "yes", placement: "top-center" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    normalizeSelection: normalizeSelection,
    isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    events: ["b2b:toast-action", "b2b:toast-close", "b2b:toast-dismiss"],
    slotSelector: "#toast-slot"
  };

  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]);
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-50"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-50"]')
      ? root
      : root.closest && root.closest('article[data-component-card="C-50"]') || root.querySelector && root.querySelector('article[data-component-card="C-50"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-50"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) {
      if (current !== docsRevision || !docs.isConnected) {
        if (result && result.instance) result.instance.destroy();
        docsApi.destroy(docs);
        return [];
      }
      return result;
    });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });

  D.registerComponent("C-50", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
