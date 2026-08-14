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
    var componentReference = H.componentReference;
    var inputSpec = H.inputSpec;
    var checkboxOption = H.checkboxOption;
    var radioOption = H.radioOption;
    var sourceSwitch = H.sourceSwitch;
    var sourceSelect = H.sourceSelect;
    var tabsSpec = H.tabsSpec;
    var avatarSpec = H.avatarSpec;
    var specialStateButton = H.specialStateButton;
    var dialogStatusIcon = H.dialogStatusIcon;

    function reference(id, markup) {
      return componentReference(id, markup);
    }

    function actionButton(label, variant, attrs, glyph) {
      return button(label, variant || "", 'type="button" data-component-reference="C-02"' + (attrs ? " " + attrs : ""), glyph);
    }

    function closeButton(attrs) {
      return button("", "is-icon is-subtle is-h28 dialog-close-button", 'type="button" aria-label="关闭" data-component-reference="C-04"' + (attrs ? " " + attrs : ""), "close");
    }

    function radioGroup(name, labels, selectedIndex, className) {
      return '<div class="dialog-radio-group ' + (className || "") + '" role="radiogroup">' + labels.map(function (label, index) {
        return reference("C-22", radioOption(label, index === selectedIndex ? "selected" : "not-selected", {
          name: name,
          value: String(index)
        }));
      }).join("") + "</div>";
    }

    function settingsBody() {
      return '<div class="dialog-settings-content">' +
        reference("C-41", tabsSpec({
          labels: ["Comment Settings", "Sharing Settings", "Security settings"],
          selected: 0,
          size: "small",
          panel: false
        })) +
        '<section class="dialog-settings-panel"><strong>Who can comment on the documentation</strong>' +
          radioGroup("dialog-comment-permission", [
            "Users who can read this document",
            "Users who can edit this document"
          ], 0) +
        "</section>" +
      "</div>";
    }

    function translationPreferencesBody() {
      var permission = "Accessible to any user who gets a link in ByteDance";
      return '<div class="dialog-translation-content">' +
        '<section class="dialog-preference-section"><strong>Translation display effect</strong>' +
          radioGroup("dialog-translation-effect", ["Translation only", "Original and translation"], 0, "is-horizontal") +
          '<div class="dialog-translation-preview" aria-label="翻译效果预览"><span><small>Original</small><b>Good morning</b></span><span><small>Translation</small><b>早上好</b></span></div>' +
        "</section>" +
        '<section class="dialog-preference-section"><strong>Translation permissions</strong>' +
          reference("C-23", sourceSelect({
            items: [permission, "Only collaborators can access", "Only me"],
            selected: [permission],
            size: "small",
            open: false,
            clearable: false
          })) +
        "</section>" +
        '<section class="dialog-switch-list">' +
          '<div class="dialog-switch-row"><span><strong>Auto-capitalize sentences</strong><small>Capitalize the first letter after translation</small></span>' +
            reference("C-27", sourceSwitch({ state: "on-normal", size: "small", label: "自动首字母大写" })) +
          "</div>" +
          '<div class="dialog-switch-row"><span><strong>Syntax correction</strong><small>Automatically correct common grammar issues</small></span>' +
            reference("C-27", sourceSwitch({ state: "off-normal", size: "small", label: "语法纠错" })) +
          "</div>" +
        "</section>" +
      "</div>";
    }

    function subscriptionBody() {
      var calendars = [
        { initial: "D", name: "Design Team Calendar", detail: "Lark Design · Product Design", color: "var(--b2b-color-action-primary)", selected: false },
        { initial: "M", name: "Marketing Events", detail: "Brand Center · 328 subscribers", color: "var(--b2b-color-success)", selected: true },
        { initial: "P", name: "Product Release Plan", detail: "Product Team · Public calendar", color: "var(--b2b-color-warning)", selected: false },
        { initial: "H", name: "Holidays & Anniversaries", detail: "People Operations · Company wide", color: "var(--b2b-color-danger)", selected: false }
      ];
      return '<div class="dialog-subscription-content">' +
        reference("C-21", inputSpec({
          type: "search",
          prefix: "search",
          placeholder: "Search calendar",
          size: "medium",
          clear: true,
          attrs: ' data-dialog-list-search aria-label="Search calendar"'
        })) +
        '<div class="dialog-subscription-list">' + calendars.map(function (calendar) {
          return '<div class="dialog-subscription-row" data-dialog-search-item>' +
            avatarSpec({ text: calendar.initial, size: 32, label: calendar.name, color: calendar.color, as: "span" }) +
            '<span class="dialog-subscription-copy"><strong>' + calendar.name + '</strong><small>' + calendar.detail + "</small></span>" +
            specialStateButton("Subscribe", "Subscribed", calendar.selected, "neutral", "", "check", "is-secondary-blue dialog-subscribe-button") +
          "</div>";
        }).join("") + "</div>" +
      "</div>";
    }

    function filePickerBody(count) {
      var files = [
        ["Project files", "folder", "Updated just now"],
        ["Design resources.zip", "folder_zip", "12.8 MB"],
        ["Dialog specification.pdf", "picture_as_pdf", "3.2 MB"],
        ["Research notes.docx", "description", "824 KB"],
        ["Interface preview.png", "image", "1.6 MB"],
        ["Release checklist.xlsx", "table_view", "96 KB"],
        ["Archive 2025", "folder", "18 items"],
        ["Component inventory.csv", "table_chart", "42 KB"]
      ].slice(0, count || 6);
      return '<div class="dialog-file-picker-content">' +
        reference("C-21", inputSpec({
          type: "search",
          prefix: "search",
          placeholder: "Search files",
          size: "medium",
          clear: true,
          attrs: ' data-dialog-list-search aria-label="Search files"'
        })) +
        '<div class="dialog-file-list">' + files.map(function (file, index) {
          return reference("C-11", checkboxOption(file[0], index === 1 ? "checked" : "unchecked", {
            dynamic: true,
            className: "dialog-file-option",
            description: file[2],
            leading: '<span class="dialog-file-icon">' + icon(file[1]) + "</span>",
            rootAttrs: 'data-dialog-file-choice="' + (index + 1) + '" data-dialog-search-item'
          }));
        }).join("") + "</div>" +
      "</div>";
    }

    function selectionFooter(confirmLabel) {
      return '<span class="dialog-selection-count"><b>1</b> item selected</span><span class="dialog-footer-actions">' +
        actionButton("Cancel", "", 'data-source-dialog-action="cancel"') +
        actionButton(confirmLabel || "Sure", "is-primary", 'data-source-dialog-action="confirm"') +
      "</span>";
    }

    function interactiveDialog() {
      return '<div class="dialog-interaction-demo">' +
        actionButton("打开对话框", "is-primary", 'data-demo-dialog-open aria-haspopup="dialog" aria-controls="c45InteractiveDialog" aria-expanded="false"') +
        '<span class="dialog-interaction-status" data-demo-dialog-status aria-live="polite">点击按钮体验完整交互</span>' +
        '<dialog id="c45InteractiveDialog" class="demo-native-dialog source-native-dialog" data-demo-dialog aria-labelledby="c45InteractiveDialogTitle" aria-describedby="c45InteractiveDialogDescription">' +
          '<section><header><span>' + dialogStatusIcon("info") + '<strong id="c45InteractiveDialogTitle">确认操作</strong></span>' +
            closeButton('data-demo-dialog-close data-dialog-action="close"') +
          '</header><p id="c45InteractiveDialogDescription">使用关闭按钮、取消、确认、ESC 或点击遮罩退出。</p><footer>' +
            actionButton("取消", "", 'data-demo-dialog-close data-dialog-action="cancel"') +
            actionButton("确认", "is-primary", 'data-demo-dialog-close data-dialog-action="confirm"') +
          "</footer></section>" +
        "</dialog>" +
      "</div>";
    }

    return row("使用规则", [
      cell("最高优先级 · 强制交互", dialogSpec({ title: "确认操作", body: "完成或退出对话框后，才能继续操作页面。", kind: "info", closable: false })),
      cell("保持当前任务上下文", dialogSpec({ title: "任务设置", bodyHtml: settingsBody(), size: "medium", confirm: "Save" }))
    ], "承载信息而不离开当前页面；对话框出现时阻断页面其他操作") +
    row("组成要素", [
      cell("1 · 标题区", dialogSpec({ title: "I am the title", description: "This is the title description information", footer: false })),
      cell("2 · 内容区", dialogSpec({ title: "内容区域", body: "内容区通过已有表单、选择和展示组件组合，不在对话框内重新绘制控件。", footer: false })),
      cell("3 · 操作区", dialogSpec({ title: "操作按钮", body: "一个对话框仅有一个主操作。" })),
      cell("4 · 遮罩", dialogSpec({ title: "Modal layer", body: "遮罩表达最高层级并减少页面干扰。" }))
    ]) +
    row("组件类型 · 基础对话框", [
      cell("Confirm dialog box", dialogSpec({ title: "I'm the title", body: "简单消息或不可返回操作的确认。", kind: "info", closable: false })),
      cell("Notification · Info", dialogSpec({ title: "I'm the title", body: "普通提示信息", kind: "info", confirm: "Got it", cancel: "", closable: false })),
      cell("Success", dialogSpec({ title: "Operation succeeded", body: "The result has been saved.", kind: "success", cancel: "", confirm: "Got it", closable: false })),
      cell("Warning", dialogSpec({ title: "Please confirm", body: "This operation may affect existing data.", kind: "warning", closable: false })),
      cell("Error", dialogSpec({ title: "Operation failed", body: "Check the information and try again.", kind: "error", cancel: "", confirm: "Got it", closable: false })),
      cell("Destructive", dialogSpec({ title: "删除对象", body: "删除后无法恢复，请谨慎操作。", kind: "warning", confirm: "删除", danger: true, closable: false }))
    ], "基础对话框用于警示、紧急提示或简单二次确认") +
    row("组件类型 · 自定义对话框", [
      cell("Radio box", dialogSpec({
        title: "Radio box",
        bodyHtml: '<div class="dialog-choice-content"><strong>Select an option</strong>' + radioGroup("dialog-radio-example", ["Option 1", "Option 2", "Option 3"], 0) + "</div>",
        confirm: "Confirm"
      })),
      cell("Settings", dialogSpec({ title: "Settings", bodyHtml: settingsBody(), size: "medium", confirm: "Save" })),
      cell("Translation Preferences", dialogSpec({ title: "Translation Preferences", bodyHtml: translationPreferencesBody(), footer: false, size: "medium" })),
      cell("Subscribe to the calendar", dialogSpec({ title: "Subscribe to the calendar", bodyHtml: subscriptionBody(), footer: false, size: "medium" }))
    ], "自定义内容必须直接组合已完成组件；对话框只负责标题、内容容器与操作区") +
    row("位置说明", [
      cell("页面上下左右居中", '<div class="dialog-position-demo">' + dialogSpec({ title: "Centered", body: "默认居中对齐。" }) + "</div>"),
      cell("距顶部固定间距", '<div class="dialog-position-demo is-top">' + dialogSpec({ title: "Top offset", body: "特定任务可配置顶部间距。" }) + "</div>")
    ]) +
    row("对话框嵌套层级", [
      cell("一级 / 二级同宽", '<div class="dialog-level-demo">' + dialogSpec({ title: "Translation Preferences", bodyHtml: translationPreferencesBody(), footer: false, size: "medium" }) + '<section class="dialog-level-secondary"><header>' + icon("arrow_back") + '<strong>Permissions</strong></header><p>二级页面顶部标题基线保持一致，高度继承一级。</p></section></div>', "is-wide")
    ], "最多同时出现两个；不建议由小尺寸对话框打开更大尺寸对话框") +
    row("文本信息", [
      cell("中文 · 标题 1 行 / 内容 0–3 行", dialogSpec({ title: "发送日程删除通知给参与者？", body: "删除后，所有参与者将收到通知。", kind: "warning", closable: false })),
      cell("英文 · 标题 2 行 / 内容 0–4 行", dialogSpec({ title: "Send schedule deletion notifications to participants?", body: "Participants will be informed after the schedule is deleted.", kind: "warning", closable: false })),
      cell("最多三个操作按钮", dialogSpec({ title: "Send notification?", body: "Choose how to continue.", cancel: "Do not delete", confirm: "Send", third: "Don't send", kind: "warning", closable: false })),
      cell("长按钮文案 · 纵向排列", dialogSpec({ title: "I am the title", body: "Button text stays on one line.", cancel: "I am the second line of secondary operations", confirm: "I am a super long boot operation", stack: true, kind: "success", closable: false }))
    ], "按钮文本不折行；过长时操作区由横排切换为纵排") +
    row("组件尺寸", [
      cell("Small · 420px", dialogSpec({ size: "small", title: "Small", body: "420px" })),
      cell("Medium · 600px", dialogSpec({ size: "medium", title: "Medium", body: "600px" })),
      cell("Large · 840px", dialogSpec({ size: "large", title: "Large", body: "840px" })),
      cell("Extra-large · 1080px", dialogSpec({ size: "extra-large", title: "Extra-large", body: "1080px" }))
    ], "支持自定义最大/最小宽高；页面左右与上下安全间距均为 32px") +
    row("自适应规则 · 宽度与高度", [
      cell("左右自适应间距 · 默认 180px", '<div class="dialog-responsive-ruler">180px' + dialogSpec({ title: "弹窗标题", body: "宽度随可用空间变化。" }) + "180px</div>"),
      cell("内容高度 + 标题栏 + 操作栏", dialogSpec({ title: "Adaptive height", body: "内容少时保持自然高度；可设置最小高度和最大高度。" })),
      cell("内容超长 · Body 独立滚动", dialogSpec({ title: "File selection", bodyHtml: filePickerBody(8), scroll: true, size: "medium", className: "has-footer-meta", footerHtml: selectionFooter("Sure") })),
      cell("Picker · 内容填满并随弹窗变化", dialogSpec({ title: "Filter", bodyHtml: filePickerBody(8), scroll: true, size: "large", className: "has-footer-meta", footerHtml: selectionFooter("Apply") }))
    ], "通知对话框不建议滚动；功能及选项对话框内容可滚动，标题区和操作区固定") +
    row("滚动与分割线", [
      cell("未滚动 · 无多余分割线", dialogSpec({ title: "File selection", bodyHtml: filePickerBody(4), size: "medium", className: "has-footer-meta", footerHtml: selectionFooter("Sure") })),
      cell("内容溢出 · Header / Footer 1px 分割线", dialogSpec({ title: "File selection", bodyHtml: filePickerBody(8), scroll: true, size: "medium", className: "has-footer-meta", footerHtml: selectionFooter("Sure") }))
    ]) +
    row("交互说明", [
      cell("打开 / 关闭 / ESC / 遮罩", interactiveDialog()),
      cell("一个主操作，其余为次要", dialogSpec({ title: "Confirm task", body: "Primary action is visually unique.", kind: "info", closable: false })),
      cell("多个对话框 · 分层遮罩", '<div class="dialog-stack-demo">' + dialogSpec({ title: "First dialog", body: "First level" }) + dialogSpec({ title: "Second dialog", body: "Second level" }) + "</div>")
    ], "弹出后禁用页面其他功能，并持续到确认、关闭或完成必要措施");
  }

  D.registerComponent("C-45", { renderSpecimen: renderSpecimen });
})();
