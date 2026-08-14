(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var checkboxOption = H.checkboxOption;
    var componentReference = H.componentReference;
    var fileTypeIcon = H.fileTypeIcon;
    var formField = H.formField;
    var iconTooltipButton = H.iconTooltipButton;
    var inputSpec = H.inputSpec;
    var popoverSpec = H.popoverSpec;
    var radioGroupSpec = H.radioGroupSpec;
    var sourceSelect = H.sourceSelect;
    var sourcePopover = H.sourcePopover;

    function clickDemo(id, options) {
      var opts = options || {};
      var open = opts.open !== false;
      return sourcePopover({ id: id, variant: opts.actions ? "interactive" : "information", title: opts.title || "Title", content: opts.content || "Here is the description content.", icon: opts.icon, state: opts.state, open: open, position: opts.position || "bottom", triggerLabel: opts.trigger || "Click trigger" });
    }

    function positionDemo(id, position, options) {
      var opts = options || {};
      var open = opts.open !== false;
      return sourcePopover({ id: id, variant: opts.actions ? "interactive" : "information", title: opts.title || "Title", content: opts.content || "Here is the description content.", open: open, position: position, triggerLabel: opts.trigger || "Trigger" }).replace('class="popover-demo is-click', 'class="popover-position-demo' + (opts.className ? " " + opts.className : ""));
    }

    function fieldContent(mode) {
      if (mode === "input") {
        return [
          '<div class="popover-field-stack" data-component-reference="C-20">',
          formField("Title", {
            required: true,
            control: componentReference("C-21", inputSpec({ placeholder: "输入框文本", clear: true, attrs: ' aria-label="Title"' }))
          }),
          formField("Title", {
            required: true,
            control: '<small class="popover-static-description">Here is the description content.</small>'
          }),
          "</div>"
        ].join("");
      }
      return [
        '<div class="popover-field-stack" data-component-reference="C-20">',
        formField("Title", {
          required: true,
          control: '<div class="popover-radio-field-body"><small class="popover-static-description">Here is the description content.</small>' + componentReference("C-22", radioGroupSpec({ labels: ["Option", "Option", "Option", "Option"], selected: 1 })) + "</div>"
        }),
        "</div>"
      ].join("");
    }

    var permissionContent = [
      '<div class="popover-permission-form">',
      sourceSelect({ items: ["Anyone", "Hosts", "Invited members"], selected: ["Anyone"], clearable: false, open: false, attrs: 'data-component-reference="C-23"' }),
      checkboxOption("Place people without joining permissions in lobby on entry", "checked", { alignTop: true, className: "popover-permission-choice", dataAttrs: 'data-component-reference="C-11"' }),
      '<div class="popover-form-section"><strong>Sharing permissions</strong>',
      checkboxOption("Only the host can share content", "unchecked", { alignTop: true, className: "popover-permission-choice", dataAttrs: 'data-component-reference="C-11"' }),
      checkboxOption("Only the host can start sharing when someone else is sharing", "unchecked", { alignTop: true, className: "popover-permission-choice", dataAttrs: 'data-component-reference="C-11"' }),
      "</div>",
      '<div class="popover-form-section"><strong>Participants microphone settings</strong>',
      checkboxOption("Mute on entry", "unchecked", { alignTop: true, className: "popover-permission-choice", dataAttrs: 'data-component-reference="C-11"' }),
      checkboxOption("Allow participants to unmute themselves", "checked", { alignTop: true, className: "popover-permission-choice", dataAttrs: 'data-component-reference="C-11"' }),
      "</div>",
      '<div class="popover-inline-actions">', button("Mute all", "", 'type="button" data-component-reference="C-02"'), button("Unmute all", "", 'type="button" data-component-reference="C-02"'), "</div>",
      "</div>"
    ].join("");

    function accessoryFile(name) {
      return '<li><span>' + fileTypeIcon(name) + '<span>' + name + "</span></span>" + iconTooltipButton("download", "下载 " + name, "is-subtle", 'type="button" data-upload-download data-component-reference="C-04"') + "</li>";
    }

    var accessoriesContent = [
      '<div class="popover-accessories-head"><span>Accessories (3)</span>', button("Download all", "is-text", 'type="button" data-upload-download data-component-reference="C-03"'), "</div>",
      '<ul class="popover-file-list">',
      accessoryFile("Picture.png"),
      accessoryFile("Text.doc"),
      accessoryFile("Excel.xlsx"),
      "</ul>"
    ].join("");

    var titleGallery = [
      '<div class="popover-title-gallery">',
      '<div class="popover-title-gallery-plain">', popoverSpec({ title: "Title" }), "</div>",
      popoverSpec({ title: "Title", icon: "info" }),
      popoverSpec({ title: "Title", icon: "check_circle", state: "success" }),
      popoverSpec({ title: "Title", icon: "warning", state: "warning" }),
      popoverSpec({ title: "Title", icon: "error", state: "error" }),
      "</div>"
    ].join("");

    var actionGallery = [
      '<div class="popover-action-gallery">',
      popoverSpec({ title: "Title", content: "Here is the description content.", icon: "info", actions: true }),
      popoverSpec({ title: "Title", content: fieldContent("input"), icon: "info", actions: true, className: "has-tall-content" }),
      popoverSpec({ title: false, content: fieldContent("radio"), actions: true, className: "has-form-content" }),
      "</div>"
    ].join("");

    var anatomyGallery = [
      '<div class="popover-anatomy-reference">',
      '<div class="popover-anatomy-cards">',
      popoverSpec({ title: "Title" }),
      popoverSpec({ title: "Title", icon: "info", actions: true }),
      popoverSpec({ title: false, content: fieldContent("radio"), actions: true, className: "has-form-content" }),
      "</div>",
      '<ol class="popover-anatomy-key">',
      "<li><b>1</b><span><strong>标题（可选）</strong>气泡卡片的标题文本</span></li>",
      "<li><b>2</b><span><strong>正文文本</strong>解释信息并引导下一步操作</span></li>",
      "<li><b>3</b><span><strong>语义图标（可选）</strong>信息、成功、警告与错误</span></li>",
      "<li><b>4</b><span><strong>操作按钮（可选）</strong>主操作位于最右侧</span></li>",
      "<li><b>5</b><span><strong>内容区（可选）</strong>输入、选择与复杂内容</span></li>",
      "<li><b>6</b><span><strong>容器背景</strong>承载卡片内容</span></li>",
      "<li><b>7</b><span><strong>描边、投影</strong>建立浮层关系</span></li>",
      "<li><b>8</b><span><strong>触发区域</strong>按钮、图标或文字链接</span></li>",
      "</ol>",
      "</div>"
    ].join("");

    return row("使用规则", [
      cell("点击查看说明 · 再次点击或点击外部关闭", clickDemo("popover-guidance", { trigger: "查看说明", textTrigger: true, open: true, position: "bottom" }), "is-popover-interactive")
    ], "气泡卡片用于进一步操作或了解更多信息，可包含标题、操作、复杂文本、图片和表单") +
      row("组成要素", [
        cell("标题 / 正文 / 图标 / 操作 / 内容区 / 背景 / 描边投影 / 触发区", anatomyGallery, "is-wide")
      ]) +
      row("控件类型 · 包含标题", [
        cell("普通 / Info / Success / Warning / Error", titleGallery, "is-wide")
      ], "标题简短清晰，展示不全时最多换行两行") +
      row("控件类型 · 包含操作区", [
        cell("二次确认 / 输入框 / 选择项", actionGallery, "is-wide")
      ], "提示强度低于 Dialog；按钮最多 3 个，主操作最右；必要时操作区用通栏分割线") +
      row("控件类型 · 包含复杂内容区", [
        cell("权限表单 / 附件列表", '<div class="popover-complex-gallery">' + popoverSpec({ size: "large", title: "Join permission", content: permissionContent, className: "popover-permission-card" }) + popoverSpec({ size: "large", title: false, content: accessoriesContent, className: "popover-accessories-card" }) + "</div>", "is-wide")
      ], "复杂内容上下 padding 20px、左右 24px，按 4N 调整") +
      row("通用样式规则 · 尺寸说明", [
        cell("正文 14 Regular / 标题 14 Medium", popoverSpec({ title: "Title" })),
        cell("复杂标题 16 Medium", popoverSpec({ size: "large", title: "Complex content title", content: "Here is the description content." })),
        cell("箭头 12×6 / 触发间距 4px", '<div class="popover-measure">' + button("Trigger", "", 'type="button" data-component-reference="C-02"') + popoverSpec({}) + '<span>4px / 12×6</span></div>')
      ]) +
      row("通用样式规则 · 小尺寸", [
        cell("推荐宽 280 / 最大宽 420 / 最大高 480", popoverSpec({ size: "small", actions: true })),
        cell("内边距 12px 16px / 标题正文间距 4px", popoverSpec({ size: "small", title: "Title", content: "Here is the description content.", actions: true }))
      ]) +
      row("通用样式规则 · 大尺寸", [
        cell("内边距 20px 24px", popoverSpec({ size: "large", title: "Title", content: "Here is the description content. Here is the description content.", actions: true })),
        cell("内容超高滚动 / 操作区固定", '<div class="source-popover is-large is-top"><i class="popover-arrow"></i><header><strong>Long content</strong></header><div class="popover-content is-scroll">' + Array(12).fill("Content line").join("<br>") + '</div><footer>' + button("Cancel", "", 'type="button" data-component-reference="C-02"') + button("Confirm", "is-primary", 'type="button" data-component-reference="C-02"') + "</footer></div>")
      ]) +
      row("通用样式规则 · 颜色", [
        cell("bg/float + border-card + shadow/S4/down", popoverSpec({ title: "Title", content: "token/text/title" }))
      ]) +
      row("位置说明 · 空间充裕", [
        cell("上方居中", positionDemo("popover-position-top", "top", { actions: true })),
        cell("下方居中", positionDemo("popover-position-bottom", "bottom", { actions: true })),
        cell("左侧居中", positionDemo("popover-position-left", "left", { actions: true })),
        cell("右侧居中", positionDemo("popover-position-right", "right", { actions: true }))
      ], "遵循上、下、左、右的出现顺序，不遮挡重要操作") +
      row("位置说明 · 页面角落与安全边距", [
        cell("靠近角落时边缘对齐", positionDemo("popover-position-corner", "top", { actions: true, trigger: "Corner trigger", className: "is-edge" })),
        cell("页面安全边距 16px", '<div class="popover-safe-demo">' + popoverSpec({ position: "right", actions: true }) + '<span>16px</span></div>'),
        cell("箭头始终对齐触发区域中心", positionDemo("popover-arrow-alignment", "bottom"))
      ]) +
      row("交互说明", [
        cell("Hover · 100ms 展开/收起", '<div class="popover-hover-demo">' + button("Hover trigger", "", 'type="button" data-component-reference="C-02"') + popoverSpec({ position: "bottom" }) + "</div>"),
        cell("Click · 确认、取消、外部点击与 Esc 收起", clickDemo("popover-confirm-demo", { icon: "info", actions: true, open: false })),
        cell("Loading · 宽度保持一致", popoverSpec({ title: "Title", content: '<div class="popover-loading"><span class="b2b-icon button-spinner" aria-hidden="true">progress_activity</span></div>', state: "loading" }))
      ], "卡片自身也属于 Hover 触发区域；完成操作后收起");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var popoverVariants = ["information", "interactive", "confirmation"];
  var popoverLabels = { information: "信息说明", interactive: "轻量操作", confirmation: "二次确认" };
  function normalizeSelection(selection, changedKey) {
    if (changedKey === "variant") {
      if (selection.variant === "confirmation") selection.icon = "warning";
      else if (selection.icon === "warning" || selection.icon === "error") selection.icon = selection.variant === "information" ? "info" : "check_circle";
    }
    return selection;
  }
  function isSelectionAllowed(selection) { return selection.variant !== "confirmation" || selection.icon === "warning" || selection.icon === "error"; }
  function resolveSelection(selection) {
    var information = selection.variant === "information";
    return {
      category: information ? "上下文说明" : "轻量操作",
      label: popoverLabels[selection.variant] + " · " + selection.size + " · " + selection.position,
      description: "H.sourcePopover() 输出触发器、箭头、标题、内容与合法操作区，并由共享 interaction 完成避让。",
      interaction: information ? "点击、Enter 或 Space 开合；点击外部或 Escape 收起并恢复焦点。" : "除开合外，取消与确认各触发一次公开事件并收起。",
      props: { variant: selection.variant, size: selection.size, position: selection.position, open: selection.open === "true", title: information ? "About this metric" : selection.variant === "confirmation" ? "Confirm action?" : "Update settings", content: information ? "Shows the calculation scope and update time." : "Review the current context before continuing.", icon: selection.icon, triggerLabel: "Open " + popoverLabels[selection.variant], confirmText: "Confirm", cancelText: "Cancel" },
      parameterKeys: ["variant", "size", "position", "open", "title", "content", "icon", "triggerLabel", "confirmText", "cancelText"]
    };
  }
  var docsConfig = {
    id: "C-39", title: "Popover 气泡卡片",
    introduction: "展示上下文详情或轻量操作。生产 Renderer 复用 H.sourcePopover()、C-39 定位交互与 C-02 按钮样式，并保留 16px 页面安全边距。",
    categories: [{ name: "上下文说明", description: "information 只承载说明，不出现操作按钮。" }, { name: "轻量操作", description: "interactive 与 confirmation 提供取消、确认操作。" }],
    variants: popoverVariants.map(function (variant) { return { key: variant, label: popoverLabels[variant], category: variant === "information" ? "上下文说明" : "轻量操作" }; }),
    controlsEyebrow: "全部合法变体与交互", controlsHeading: "组合内容类型、尺寸、位置、开合与语义图标",
    controlGroups: [
      { key: "variant", label: "类型", options: popoverVariants.map(function (value) { return { value: value, label: popoverLabels[value] }; }) },
      { key: "size", label: "尺寸", options: [{ value: "small", label: "Small" }, { value: "large", label: "Large" }] },
      { key: "position", label: "位置", options: ["top", "bottom", "left", "right"].map(function (value) { return { value: value, label: value }; }) },
      { key: "open", label: "开合", options: [{ value: "false", label: "Closed" }, { value: "true", label: "Open" }] },
      { key: "icon", label: "图标", options: [{ value: "", label: "None" }, { value: "info", label: "Info" }, { value: "check_circle", label: "Success" }, { value: "warning", label: "Warning" }, { value: "error", label: "Error" }] }
    ],
    initialSelection: { variant: "confirmation", size: "small", position: "top", open: "true", icon: "warning" },
    variantCoverage: popoverVariants.slice(), normalizeSelection: normalizeSelection, isSelectionAllowed: isSelectionAllowed,
    invalidSelectionReason: function () { return "confirmation 仅接受 warning 或 error 图标"; }, resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection, context) {
      if (name === "b2b:popover-visible-change" && !context.preserveControlledOpen) selection.open = event.detail && event.detail.visible ? "true" : "false";
      return selection;
    },
    events: ["b2b:popover-visible-change", "b2b:popover-cancel", "b2b:popover-confirm"], slotSelector: "#popover-slot"
  };
  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]); var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-39"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-39"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-39"]');
    if (!card) return Promise.resolve([]); var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision; var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-39"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig)); var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-39", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
