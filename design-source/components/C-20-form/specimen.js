(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var ref = H.componentReference;
    var formField = H.formField;
    var basicForm = H.basicForm;
    var combinationForm = H.combinationForm;
    var groupedForm = H.groupedForm;

    function formButton(label, variant, attrs, glyph, sourceId) {
      return button(label, variant || "", (attrs || 'type="button"') + ' data-component-reference="' + (sourceId || "C-02") + '"', glyph);
    }

    function dateControl(value, range) {
      return ref("C-19", H.datePickerSpec({ value: value == null ? "" : value, range: Boolean(range), open: false }));
    }

    function selectControl(options) {
      var opts = options || {};
      opts.open = false;
      return ref("C-23", H.sourceSelect(opts));
    }

    function formTypeIntro(kind, description) {
      return '<div class="form-type-intro"><span>' + kind + '</span><p>' + description + "</p></div>";
    }

    function repeatForm() {
      var input = ref("C-21", H.inputSpec({ placeholder: "输入一个简洁的名字" }));
      var remove = formButton("", "is-icon is-text is-neutral", 'type="button" data-form-remove aria-label="删除"', "delete", "C-04");
      return '<div class="source-form is-linked"><div class="form-repeat" data-form-repeat><span class="form-field-label">名称</span><div data-repeat-list><div class="form-repeat-item">' + input + '<span class="b2b-tag">中文</span>' + remove + '</div></div>' + formButton("Add a language", "is-text form-add", 'type="button" data-form-add', "add", "C-03") + "</div></div>";
    }

    function elementOverview() {
      return '<form class="source-form form-element-overview">' +
        formField("Input", { horizontal: true, placeholder: "Please input" }) +
        formField("Radio", { horizontal: true, control: ref("C-22", H.radioGroupSpec({ labels: ["option", "option", "option"], horizontal: true })) }) +
        formField("Checkbox", { horizontal: true, control: ref("C-11", '<span class="form-choice-row">' + H.checkboxOption("option", "checked") + H.checkboxOption("option", "unchecked") + H.checkboxOption("option", "unchecked") + "</span>") }) +
        formField("Select", { horizontal: true, control: selectControl({ placeholder: "option", selected: ["option"], clearable: false }) }) +
        formField("Datepicker", { horizontal: true, control: dateControl("2026-07-13") }) +
        formField("InputNumber", { horizontal: true, control: ref("C-25", H.stepperSpec({ value: 5, min: 1, max: 20, width: "medium" })) }) +
        formField("Slider", { horizontal: true, control: ref("C-26", H.sourceSlider({ value: 40, tooltip: true })) }) +
        formField("Rate", { horizontal: true, control: ref("C-24", H.ratingSpec({ value: 4, prompt: "Satisfied" })) }) +
        formField("Switch", { horizontal: true, control: ref("C-27", H.sourceSwitch({ state: "on-normal", label: "Switch" })) }) +
        formField("Button", { horizontal: true, control: '<span class="form-button-row">' + formButton("Primary", "is-primary") + formButton("Secondary", "") + formButton("Text", "is-text", 'type="button"', "", "C-03") + "</span>" }) +
      "</form>";
    }

    function doDont(correct) {
      var first = formField("生效周期", { control: dateControl("2026-03-16 — 2026-04-13", true) });
      var second = correct
        ? formField("通知周期", { control: dateControl("2026-03-16 — 2026-04-13", true) })
        : formField("通知周期", { control: '<span class="form-choice-row">' + ref("C-21", H.inputSpec({ value: "2026-03-16" })) + ref("C-21", H.inputSpec({ value: "2026-04-13" })) + "</span>" });
      return '<div class="form-do-dont">' + first + second + "</div>";
    }

    function guidelineExample(correct, title, content) {
      var status = correct ? "正确" : "避免";
      var glyph = correct ? "check_circle" : "cancel";
      return '<article class="form-guideline-example ' + (correct ? "is-correct" : "is-avoid") + '" data-guideline-status="' + (correct ? "correct" : "avoid") + '"><header><span>' + icon(glyph) + "<b>" + status + "</b></span><strong>" + title + '</strong></header><div class="form-guideline-body">' + content + "</div></article>";
    }

    var anatomy = basicForm({
      title: "Form",
      fields: [
        formField("邮箱", { required: true, value: "name@example.com", info: "用于接收通知", help: "Helper or Validation text" }),
        formField("姓名", { placeholder: "Please input" }),
        formField("ID number", { value: "123450195509128811", disabled: true }),
        formField("User name", { value: "Ming", error: "Already exist" })
      ]
    });

    var immediateValidation = '<form class="source-form" data-source-form data-form-validation="immediate">' +
      formField("User name", { value: "Hanna", dataAttrs: 'data-validate-name aria-describedby="instant-error"' }) +
      '<small class="form-error" id="instant-error" data-validation-message hidden>This user name has been used</small></form>';
    var blurValidation = '<form class="source-form" data-source-form data-form-validation="blur">' +
      formField("Email", { value: "12345", dataAttrs: "data-validate-email" }) +
      '<small class="form-error" data-validation-message hidden>The email format is incorrect</small></form>';
    var submitValidation = basicForm({
      title: "Form title",
      summary: true,
      validate: "submit",
      fields: [
        formField("名称", { required: true, placeholder: "" }),
        formField("部门", { control: selectControl({ placeholder: "请选择" }) })
      ]
    });
    var groupValidation = '<form class="source-form" data-source-form data-form-validation="group"><div class="form-error-summary" role="alert" hidden>' + icon("error") + '<span>职位与级别不匹配</span></div>' +
      formField("Job title", { value: "Senior architect", dataAttrs: "data-group-title" }) +
      formField("Department", { control: selectControl({ selected: ["Engineer"], items: ["Engineer", "Design"], clearable: false, attrs: "data-group-department" }) }) +
      formField("Level", { control: selectControl({ selected: ["1-1"], items: ["1-1", "5-1"], clearable: false, attrs: "data-group-level" }) }) +
      '<footer class="source-form-actions">' + formButton("确认", "is-primary", 'type="submit"') + formButton("取消") + "</footer></form>";

    return row("使用规则", [
      cell("清晰", '<ol class="form-rule-list"><li>明确告知需要输入的信息</li><li>上下文和帮助准确</li><li>标签简洁、精确</li><li>必填项明确标识</li></ol>'),
      cell("高效", '<ol class="form-rule-list" start="5"><li>为不同校验规则提供反馈</li><li>精简不必要的输入项</li><li>合理分步骤和分组</li><li>局部按钮与全局按钮组合</li></ol>')
    ], "围绕用户任务组织填写顺序，不按数据库字段机械排列") +
    row("组成要素", [
      cell("标题 / 已填 / 未填 / 禁用 / 帮助 / 报错 / 必填 / 提示 / 按钮", '<div class="form-anatomy">' + anatomy + '<ol><li>字段标题</li><li>已填写字段</li><li>未填写字段</li><li>禁用字段</li><li>帮助文本</li><li>报错文本</li><li>必填标识</li><li>提示标识</li><li>操作按钮</li></ol></div>')
    ], "源图红色编号仅用于解释，不进入真实表单") +
    row("表单类型 · 基础表单", [
      cell("基础表单", '<div class="form-type-showcase">' + formTypeIntro("基础表单", "适用于字段数量较少、填写路径线性的任务。") + basicForm({ title: "Form title" }) + "</div>")
    ], "说明与操作紧跟字段，保持单一阅读流") +
    row("表单类型 · 组合表单", [
      cell("组合表单", '<div class="form-type-showcase">' + formTypeIntro("组合表单", "将关联的多个字段组成一个语义区块，避免碎片化录入。") + combinationForm() + "</div>")
    ], "组合区块仍沿用相同的输入与选择组件") +
    row("表单类型 · 分组表单", [
      cell("分组表单", '<div class="form-type-showcase">' + formTypeIntro("分组表单", "字段较多时按任务分组，组标题帮助快速定位。") + groupedForm("small") + "</div>")
    ], "组间关系通过标题和间距表达，不额外叠加卡片") +
    row("表单类型 · 分步表单", [
      cell("分步表单", '<div class="form-type-showcase">' + formTypeIntro("分步表单", "对较长或有明确先后顺序的任务分步完成。") + H.stepForm() + "</div>")
    ], "步骤条、字段和操作按钮都使用已生成组件") +
    row("联动表单", [
      cell("条件联动", H.linkedForm()),
      cell("同字段多输入", repeatForm()),
      cell("动态组合项", groupedForm("small"))
    ], "选项间距建议 8px；复杂联动垂直间距 24px；新增与删除必须可操作") +
    row("表单元素", [
      cell("输入、选择、日期、步进、滑块、评分、开关与按钮", elementOverview())
    ], "所有控件直接引用 C-02 / C-03 / C-11 / C-19 / C-21—C-27 的样式与交互") +
    row("样式规则 · 表单标题布局", [
      cell("标题在上", basicForm({ title: "Form title", fields: [formField("字段标题", { placeholder: "请输入" }), formField("最多两行的较长字段标题，超过后需要截断处理", { placeholder: "请输入" })] })),
      cell("标题在左", basicForm({ title: "Form title", horizontal: true, fields: [formField("字段标题", { horizontal: true, placeholder: "请输入" }), formField("最多两行字段标题", { horizontal: true, placeholder: "请输入" })] }))
    ], "上置标题与输入框同宽，最多两行；左置标题区不超过表单宽度 20%") +
    row("表单样式布局", [
      cell("单列表单", basicForm({ title: "Form title" })),
      cell("双列表单", basicForm({ title: "Form title", columns: 2, fields: [formField("字段一", { placeholder: "请输入" }), formField("字段二", { placeholder: "请输入" }), formField("字段三", { placeholder: "请输入" }), formField("字段四", { placeholder: "请输入" })] }))
    ], "单列强调阅读流；双列一屏展示更多字段，但一行最多两个表单元素") +
    row("表单信息展示规则", [
      cell("同类控件保持一致", guidelineExample(true, "同类信息使用同类控件", doDont(true)), "form-guideline-cell"),
      cell("同类内容不要混用控件", guidelineExample(false, "同类信息不要混用控件", doDont(false)), "form-guideline-cell"),
      cell("无关提示不展示", guidelineExample(true, "没有必要时不展示提示", formField("名称", { placeholder: "" })), "form-guideline-cell"),
      cell("占位符不要重复标签", guidelineExample(false, "占位符不要重复字段标签", formField("名称", { placeholder: "请输入名称" })), "form-guideline-cell")
    ], "组织表单项时保持简洁、准确，避免增加录入成本") +
    row("表单样式布局说明", [
      cell("小间距 · 16 / 20px", '<div class="form-padding-variant"><span>Small padding</span>' + groupedForm("small") + "</div>"),
      cell("大间距 · 24 / 28px", '<div class="form-padding-variant"><span>Large padding</span>' + groupedForm("large") + "</div>")
    ], "表单标题至分组标题分别 16/24px；字段间距分别 20/28px；联动子项保持 8px") +
    row("表单尺寸", [
      cell("小尺寸 · 28px", basicForm({ size: "small", title: "Small size" })),
      cell("中等尺寸 · 32px", basicForm({ size: "medium", title: "Medium size" })),
      cell("大尺寸 · 40px", basicForm({ size: "large", title: "Large size" }))
    ], "只有输入、下拉、级联、步进随尺寸变化，其他组件保持自身规范") +
    row("栅格规范", [
      cell("1 列", '<div class="form-grid-demo is-1"><i></i></div>'),
      cell("2 列", '<div class="form-grid-demo is-2"><i></i><i></i></div>'),
      cell("3 列", '<div class="form-grid-demo is-3"><i></i><i></i><i></i></div>'),
      cell("4 列", '<div class="form-grid-demo is-4"><i></i><i></i><i></i><i></i></div>')
    ], "页面安全边距 24px，列宽自适应，Gutter 通常为 24px") +
    row("交互规则 · 校验与报错", [
      cell("即时校验", immediateValidation),
      cell("失焦校验", blurValidation),
      cell("提交后校验 · 原位/顶部汇总", submitValidation)
    ], "即时校验在停止输入约 500ms 后执行；失焦校验仅在离开输入框后执行") +
    row("单值与组合校验", [
      cell("单值校验", '<form class="source-form" data-source-form data-form-validation="immediate">' + formField("User name", { value: "Hanna", dataAttrs: "data-validate-name" }) + formField("Department", { control: selectControl({ placeholder: "请选择" }) }) + formField("Location", { control: selectControl({ placeholder: "请选择" }) }) + "</form>"),
      cell("组合校验", groupValidation)
    ], "单值针对单字段；组合校验针对一组相关表单项") +
    row("必填与提示", [
      cell("必填标识", '<div class="source-form">' + formField("Input", { required: true, placeholder: "" }) + formField("Radio", { required: true, control: ref("C-22", H.radioGroupSpec({ labels: ["option", "option"], horizontal: true, selected: 1 })) }) + "</div>"),
      cell("标题后 Info", formField("Input", { info: "解释整个字段的含义", placeholder: "" })),
      cell("输入框占位符", formField("Input", { placeholder: "Only support numbers and letters" })),
      cell("输入框下方说明", formField("Input", { help: "No less than 8 digits", placeholder: "" }))
    ], "必填星号紧随字段标题；提示仅在有真实解释需求时出现") +
    row("系统状态与响应式", [
      cell("Disabled / Readonly", '<div class="source-form">' + formField("禁用字段", { value: "不可编辑", disabled: true }) + formField("只读字段", { value: "只读内容", readonly: true }) + "</div>"),
      cell("Error", groupedForm("small", true)),
      cell("窄屏改为单列并保持提交区", '<div class="form-mobile-rule">双列 → 单列 · 左置标签 → 上置标签 · 操作区保持可达</div>')
    ], "移动端不压缩为不可读双列，也不隐藏错误、帮助或操作按钮");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variants = ["基础表单", "组合表单", "分组表单", "分步表单", "联动表单"];
  var categories = {
    "基础表单": "线性录入",
    "组合表单": "结构化录入",
    "分组表单": "结构化录入",
    "分步表单": "任务流程",
    "联动表单": "任务流程"
  };

  function invalidSelectionReason(selection) {
    var basic = selection.variant === "基础表单";
    var structured = selection.variant === "组合表单" || selection.variant === "分组表单";
    if (basic && selection.spacing !== "small") return "基础表单没有分组间距维度";
    if (basic && selection.errors !== "off") return "基础表单不使用分组错误展示";
    if (!basic && selection.size !== "medium") return "该形态使用 canonical medium 控件尺寸";
    if (!basic && selection.columns !== "1") return "该形态的 canonical anatomy 固定为单列";
    if (!basic && selection.labelLayout !== "top") return "该形态的 canonical anatomy 固定为上置标签";
    if (!basic && selection.title !== "default") return "该形态不公开表单标题参数";
    if (!structured && selection.spacing !== "small") return "该形态没有分组间距维度";
    if (!structured && selection.errors !== "off") return "该形态没有分组错误展示";
    return "";
  }

  function resolveSelection(selection) {
    var reason = invalidSelectionReason(selection);
    if (reason) throw new Error(reason);
    var props = {
      variant: selection.variant,
      size: selection.size,
      spacing: selection.spacing,
      errors: selection.errors === "on",
      title: selection.title === "custom" ? "项目配置" : "Form title",
      columns: Number(selection.columns),
      labelLayout: selection.labelLayout
    };
    var label;
    var description;
    var interaction;
    if (selection.variant === "基础表单") {
      label = selection.variant + " · " + selection.size + " · " + selection.columns + " 列 · 标签" + (selection.labelLayout === "left" ? "左置" : "上置");
      description = "标题、列数、标签布局与 Small / Medium / Large 会改变真实表单标题、网格和控件几何。";
      interaction = "输入触发 b2b:form-input；Tab 经过字段与操作，Enter 提交，取消触发 b2b:form-cancel。";
    } else if (selection.variant === "组合表单") {
      label = selection.variant + " · " + selection.spacing + " spacing · " + (props.errors ? "Error" : "Default");
      description = "组合表单复用归一后的 H.combinationForm，并保持原有联系电话前缀输入与地址多段输入 anatomy；间距和错误开关改变真实 gap、错误文案和边框。";
      interaction = "在任一组合输入段录入内容会触发一次 b2b:form-input。";
    } else if (selection.variant === "分组表单") {
      label = selection.variant + " · " + selection.spacing + " spacing · " + (props.errors ? "Error" : "Default");
      description = "分组表单复用 H.groupedForm；间距和错误开关改变真实组间 gap、错误文案和边框。";
      interaction = "Add / Delete 改变真实重复项或组合组并触发一次 b2b:form-structure-change；新增后焦点进入新输入框。";
    } else if (selection.variant === "分步表单") {
      label = "分步表单 · 3 steps";
      description = "Next / Previous 与步骤节点驱动 canonical panel、aria-current 和操作按钮状态。";
      interaction = "点击步骤或 Next / Previous 触发一次 b2b:form-step-change；最后一步提交触发 b2b:form-submit。";
    } else {
      label = "联动表单 · 授权范围";
      description = "授权范围使用真实 Radio；选择指定部门后显示 canonical Select 字段。";
      interaction = "键盘或鼠标切换范围，部门字段显隐与 b2b:form-linkage-change 同步。";
    }
    return {
      category: categories[selection.variant],
      label: label,
      description: description,
      interaction: interaction,
      props: props,
      parameterKeys: ["variant", "size", "spacing", "errors", "title", "columns", "labelLayout"]
    };
  }

  var docsConfig = {
    id: "C-20",
    title: "Form 表单",
    introduction: "用于组织数据录入、分组、分步与条件联动。Renderer 复用既有 Form factory、嵌套控件样式和 document interaction，并只向页面公开可验证的配置与 b2b:form-* 结果事件。",
    categories: [
      { name: "线性录入", description: "字段较少、填写路径线性；支持标题、列数、标签布局与三档控件尺寸。" },
      { name: "结构化录入", description: "相关字段以语义组或动态组合项组织；支持源码已有的间距和错误展示。" },
      { name: "任务流程", description: "长任务按步骤完成，或按选择结果显示后续字段。" }
    ],
    variants: variants.map(function (variant) { return { key: variant, label: variant, category: categories[variant] }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按适用维度切换，操作真实 Form",
    controlGroups: [
      { key: "variant", label: "类型", options: variants.map(function (variant) { return { value: variant, label: variant }; }) },
      { key: "size", label: "尺寸", options: [{ value: "small", label: "Small · 28px" }, { value: "medium", label: "Medium · 32px" }, { value: "large", label: "Large · 40px" }] },
      { key: "spacing", label: "分组间距", options: [{ value: "small", label: "Small · 16 / 20px" }, { value: "large", label: "Large · 24 / 28px" }] },
      { key: "errors", label: "错误", options: [{ value: "off", label: "Default" }, { value: "on", label: "Error" }] },
      { key: "columns", label: "列数", options: [{ value: "1", label: "1 column" }, { value: "2", label: "2 columns" }] },
      { key: "labelLayout", label: "标签", options: [{ value: "top", label: "Top" }, { value: "left", label: "Left" }] },
      { key: "title", label: "标题", options: [{ value: "default", label: "Form title" }, { value: "custom", label: "项目配置" }] }
    ],
    initialSelection: { variant: "基础表单", size: "medium", spacing: "small", errors: "off", columns: "1", labelLayout: "top", title: "default" },
    variantCoverage: variants.slice(),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    events: ["b2b:form-input", "b2b:form-step-change", "b2b:form-structure-change", "b2b:form-linkage-change", "b2b:form-submit", "b2b:form-cancel"],
    slotSelector: "#form-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-20"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-20"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-20"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-20"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-20", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
