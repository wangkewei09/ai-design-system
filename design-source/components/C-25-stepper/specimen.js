(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var input = H.input;
    var numberInputSpec = H.numberInputSpec;
    var stepperSpec = H.stepperSpec;
        return row("使用规则", [
          cell("整数、小范围、边界明确", stepperSpec({ min: 1, max: 999, value: 5 }))
        ], "范围建议不超过 999；随机、无固定范围、负数或小数输入使用数字输入框") + row("组成要素", [
          cell("减数按钮 / 字段与输入框 / 增数按钮", '<div class="stepper-anatomy">' + stepperSpec({ value: 5 }) + '<ol><li>减数按钮</li><li>增数按钮</li><li>字段</li><li>输入框</li></ol></div>')
        ], "源图红色编号仅用于结构解释，不进入组件") + row("使用场景", [
          cell("单次步长 1 · 整数", '<div class="stepper-context"><strong>打印份数</strong>' + stepperSpec({ min: 1, max: 999, value: 5 }) + '<span>可申请 1—999 份</span></div>'),
          cell("有小数或大范围时改用数字输入框", '<div class="stepper-number-alternative"><span>精确数值</span>' + numberInputSpec({ min: 0, max: 10, step: 0.1, value: 5.3 }) + '</div>')
        ], "步进器适合精确的小范围调整；输入框适合数值比较大或包含小数的场景") + row("交互规则", [
          cell("点击 / 输入 / 长按", stepperSpec({ min: 1, max: 9, value: 5 })),
          cell("最小值 · 减数禁用", stepperSpec({ min: 1, max: 9, value: 1, state: "min" })),
          cell("最大值 · 增数禁用", stepperSpec({ min: 1, max: 9, value: 9, state: "max" })),
          cell("无效字符不进入输入框", stepperSpec({ min: 1, max: 9, value: 5, state: "inputting" }))
        ], "离开输入框时自动回填边界；长按按钮按 800ms 间隔快速增减") + row("通用样式规则 · 尺寸说明", [
          cell("28px · 80px", stepperSpec({ size: "small", width: "narrow", value: 5 })),
          cell("32px · 160px", stepperSpec({ size: "medium", width: "default", value: 5 })),
          cell("40px · 自适应", stepperSpec({ size: "large", width: "wide", value: 5 }))
        ], "沿用输入框高度规范；圆角 Radius-S、图标 16px、文本 14px") + row("状态说明", [
          cell("Normal · 最小值", stepperSpec({ min: 1, max: 9, value: 1, state: "min" })),
          cell("Normal", stepperSpec({ value: 5, state: "normal" })),
          cell("Hover", stepperSpec({ value: 5, state: "hover" })),
          cell("Activated", stepperSpec({ value: 5, state: "activated" })),
          cell("Inputting", stepperSpec({ value: 5, state: "inputting" })),
          cell("Input complete", stepperSpec({ value: 5, state: "input-complete" })),
          cell("Hover Up / Down", stepperSpec({ value: 5, state: "hover-button" })),
          cell("Pressed Up / Down", stepperSpec({ value: 5, state: "pressed-button" })),
          cell("Disable", stepperSpec({ value: 5, state: "disabled" })),
          cell("Error", stepperSpec({ value: 5, state: "error" }))
        ], "数字输入框覆盖 9 类源图状态；错误时同时提供错误文案") + row("使用示例（正反案例）", [
          cell("正确 · 有边界的整数", '<div class="stepper-practice is-correct"><strong>流水号位数</strong>' + stepperSpec({ min: 1, max: 9, value: 5 }) + '<span>明确范围且不支持负数和小数</span></div>'),
          cell("避免 · 随机或带小数", '<div class="stepper-practice is-avoid"><strong>数值</strong>' + stepperSpec({ min: 0, max: 10, value: "5.3" }) + '<span>应改用数字输入框</span></div>')
        ], "不将步进器用于随机数值、负数或小数输入");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variants = ["默认步进器", "窄宽步进器", "长宽步进器", "最小值", "最大值", "错误"];
  var widthByVariant = {
    "默认步进器": "default",
    "窄宽步进器": "narrow",
    "长宽步进器": "wide",
    "最小值": "default",
    "最大值": "default",
    "错误": "default"
  };
  var categoryByVariant = {
    "默认步进器": "常规调整",
    "窄宽步进器": "宽度形态",
    "长宽步进器": "宽度形态",
    "最小值": "边界与校验",
    "最大值": "边界与校验",
    "错误": "边界与校验"
  };
  var valueByVariant = { "默认步进器": 5, "窄宽步进器": 5, "长宽步进器": 120, "最小值": 1, "最大值": 9, "错误": 10 };
  var maxByVariant = { "默认步进器": 999, "窄宽步进器": 99, "长宽步进器": 999, "最小值": 9, "最大值": 9, "错误": 9 };
  var variantDescriptions = {
    "默认步进器": "160px 默认宽度，适合表单中有明确边界的整数调整。",
    "窄宽步进器": "80px 紧凑宽度，适合数值位数少且空间受限的场景。",
    "长宽步进器": "220px 宽形态，适合位数较多或需要更宽输入区的整数。",
    "最小值": "初始值位于下边界，减数按钮禁用；增加后通过真实交互离开边界。",
    "最大值": "初始值位于上边界，增数按钮禁用；减少后通过真实交互离开边界。",
    "错误": "保留源码错误边框与错误文案，并向输入框补充 aria-invalid / aria-describedby。"
  };
  var parameterKeys = ["variant", "value", "min", "max", "step", "size", "width", "state"];

  function invalidSelectionReason(selection) {
    if (selection.variant === "窄宽步进器" && selection.size !== "small") return "80px 窄宽按原 specimen 只与 Small · 28px 组合，保留可读输入区";
    if (selection.variant === "长宽步进器" && selection.size !== "large") return "220px 长宽按原 specimen 与 Large · 40px 组合";
    if (selection.variant === "错误" && selection.availability === "disabled") return "错误变体不与 Disabled 状态叠加";
    return "";
  }

  function resolveSelection(selection) {
    var reason = invalidSelectionReason(selection);
    if (reason) throw new Error(reason);
    var variant = selection.variant;
    var min = 1;
    var max = maxByVariant[variant];
    var value = selection.valueVariant === variant && Number.isInteger(selection.runtimeValue)
      ? selection.runtimeValue
      : valueByVariant[variant];
    if (variant !== "错误") value = Math.max(min, Math.min(max, value));
    var props = {
      variant: variant,
      value: value,
      min: min,
      max: max,
      step: Number(selection.step),
      size: selection.size,
      width: widthByVariant[variant],
      state: variant === "错误" ? "error" : selection.availability
    };
    var sizeLabel = { small: "Small · 28px", medium: "Medium · 32px（移动 36px）", large: "Large · 40px" }[selection.size];
    var widthLabel = { narrow: "80px", "default": "160px", wide: "220px" }[props.width];
    var interaction = selection.availability === "disabled"
      ? "Disabled 由 Renderer 禁用输入框与两个按钮，不产生变更事件。"
      : "点击、长按、直接输入或 ArrowUp / ArrowDown / Home / End 改值，每次真实变更只发出一次 b2b:stepper-change。";
    return {
      category: categoryByVariant[variant],
      label: variant + " · " + sizeLabel + " · " + widthLabel + " · 步长 " + props.step,
      description: variantDescriptions[variant] + " Hover / Focus / Pressed 通过真实操作到达，不作为 props。",
      interaction: interaction,
      props: props,
      parameterKeys: parameterKeys.slice()
    };
  }

  var docsConfig = {
    id: "C-25",
    title: "Stepper 步进器",
    introduction: "用于明确小范围内的整数增减。Renderer 复用 H.stepperSpec、C-25 原 CSS 和 shared interaction，负责边界、键盘、长按、焦点、ARIA 与 b2b:stepper-change；页面只提供合法整数 props 并监听结果。",
    categories: [
      { name: "常规调整", description: "默认 160px 宽度，用于常规表单中的小范围整数。" },
      { name: "宽度形态", description: "窄宽 80px 与长宽 220px 均来自 canonical CSS，不由页面覆盖。" },
      { name: "边界与校验", description: "最小值、最大值与错误形态保留源码禁用规则和无障碍语义。" }
    ],
    variants: variants.map(function (variant) { return { key: variant, label: variant, category: categoryByVariant[variant] }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Stepper",
    controlGroups: [
      { key: "variant", label: "变体", options: variants.map(function (variant) { return { value: variant, label: variant }; }) },
      { key: "size", label: "尺寸", options: [{ value: "small", label: "Small · 28px" }, { value: "medium", label: "Medium · 32px（移动 36px）" }, { value: "large", label: "Large · 40px" }] },
      { key: "availability", label: "可用性", note: "错误由错误变体表达", options: [{ value: "normal", label: "Normal" }, { value: "disabled", label: "Disabled" }] },
      { key: "step", label: "步长", note: "点击增减按钮验证真实数值变化", options: [{ value: "1", label: "1" }, { value: "2", label: "2" }, { value: "5", label: "5" }] }
    ],
    initialSelection: { variant: "默认步进器", size: "medium", availability: "normal", step: "1" },
    variantCoverage: variants.slice(),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection) {
      if (name !== "b2b:stepper-change" || !event.detail || !Number.isInteger(event.detail.value)) return selection;
      selection.runtimeValue = event.detail.value;
      selection.valueVariant = selection.variant;
      return selection;
    },
    events: ["b2b:stepper-change"],
    slotSelector: "#stepper-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-25"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-25"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-25"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview || !docsApi) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-25"]');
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
  D.registerComponent("C-25", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
