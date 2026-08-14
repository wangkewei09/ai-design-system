(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var input = H.input;
    var ratingSpec = H.ratingSpec;
    var sentimentSpec = H.sentimentSpec;
    var avatarSpec = H.avatarSpec;
        return row("组成要素", [
          cell("已评分 / 未评分 / 即时提示（可选）", '<div class="rating-anatomy">' + ratingSpec({ value: 3, prompt: "Neutral" }) + '<ol><li>分数 · 已评分</li><li>分数 · 未评分</li><li>即时提示（可选）</li></ol></div>'),
          cell("好评按钮 / 差评按钮", '<div class="rating-anatomy">' + sentimentSpec({ selected: "good" }) + '<ol><li>好评</li><li>差评</li></ol></div>')
        ], "源图编号只解释结构，不进入组件内容") + row("控件类型 · 类型总览", [
          cell("星级评分", ratingSpec({ value: 3, prompt: "Neutral" })),
          cell("好评差评", sentimentSpec({ selected: "good" }))
        ], "精确等级使用星级；轻量二元反馈使用好评/差评") + row("星级评分 · 使用场景", [
          cell("未评分", ratingSpec({ value: 0 })),
          cell("评分后可继续选择原因", '<article class="rating-card">' + avatarSpec({ text: "A", size: 48, label: "Alex" }) + '<p>Are you satisfied with the product?</p>' + ratingSpec({ value: 3, prompt: "Neutral" }) + '<div class="rating-reasons"><button class="is-selected">Reason 1</button><button>Reason 2</button><button>Reason 3</button><button>Reason 4</button></div><textarea placeholder="Please input" maxlength="240"></textarea><button class="b2b-button is-primary">Done</button></article>')
        ], "需要精确评分、且选择后可能有进一步选项时使用") + row("星级评分 · 步长", [
          cell("Step size 1.0", ratingSpec({ value: 3 })),
          cell("Step size 0.5", ratingSpec({ value: 2.5, step: 0.5 })),
          cell("Free step size · 仅展示", ratingSpec({ value: 2.4, readonly: true }))
        ], "交互默认步长 1，可选 0.5；任意小数只用于结果展示") + row("星级评分 · 即时提示", [
          cell("0 · Please click to rate", ratingSpec({ value: 0 })),
          cell("1 · Very dissatisfied", ratingSpec({ value: 1 })),
          cell("2 · Dissatisfied", ratingSpec({ value: 2 })),
          cell("3 · Neutral", ratingSpec({ value: 3 })),
          cell("4 · Satisfied", ratingSpec({ value: 4 })),
          cell("5 · Very satisfied", ratingSpec({ value: 5 }))
        ], "Hover 与选中后提示文字保持一致，统一评价标准") + row("星级评分 · 提示文案", [
          cell("长文案允许换行", ratingSpec({ value: 3, prompt: "Prompt copy is super long, prompt copy is super long, prompt copy is super long." }))
        ], "提示文字须语义清晰且完整，不依赖星星颜色单独表达") + row("星级评分 · 设计说明 · 视觉", [
          cell("28px 图标 / 32px 容器 / 4px 间距", '<div class="rating-measure">' + ratingSpec({ value: 3 }) + '<span>28 / 32 / 4px</span></div>'),
          cell("Normal N300 / Hover 与 Selected Y500", '<div class="rating-visual-states"><span>Normal</span>' + ratingSpec({ value: 0 }) + '<span>Hover / Pressed</span>' + ratingSpec({ value: 3 }) + '<span>Selected</span>' + ratingSpec({ value: 3 }) + "</div>")
        ], "交互只改变颜色、填充与焦点，不发生位移") + row("星级评分 · 设计说明 · 交互", [
          cell("点击改变评分 · 再次点击可清除", ratingSpec({ value: 3, clearable: true })),
          cell("禁用清除 · 再点原值不变化", ratingSpec({ value: 3, clearable: false }))
        ], "是否允许清除由业务场景明确；键盘左右键与数字键可完成评分") + row("星级评分 · 自定义图标", [
          cell("Custom icon · Heart", ratingSpec({ value: 3, icon: "favorite" })),
          cell("Custom icon · Thumb", ratingSpec({ value: 3, icon: "thumb_up" })),
          cell("Custom color · Blue", ratingSpec({ value: 3, color: "blue" }))
        ], "允许替换图形或颜色，但同一评分体系保持一致") + row("星级评分 · 注意事项", [
          cell("正确 · 默认五级", ratingSpec({ value: 3 })),
          cell("避免 · 等级数量不一致", '<div class="rating-avoid">' + ratingSpec({ value: 2 }) + '<div class="rating-extra-stars">' + Array.from({ length: 5 }, function () { return icon("star"); }).join("") + "</div></div>")
        ], "默认五级能匹配大多数用户认知；非特殊场景不任意改变等级数量") + row("好评差评", [
          cell("Ordinary", sentimentSpec({ selected: "good" })),
          cell("Small", sentimentSpec({ selected: "good", small: true }))
        ], "没有精度需求的快捷反馈场景") + row("普通好评差评", [
          cell("选择后显示进一步原因", '<article class="sentiment-card"><header><strong>How was the call quality</strong><button aria-label="关闭">' + icon("close") + '</button></header>' + sentimentSpec({ selected: "bad" }) + '<div class="sentiment-reasons"><strong>Reason</strong><label><input type="checkbox"> Video</label><label><input type="checkbox"> Share</label><label><input type="checkbox"> Reason 1</label></div><textarea maxlength="240" placeholder="Please input"></textarea><button class="b2b-button is-primary">Done</button></article>'),
          cell("Normal / Hover / Pressed / Selected", '<div class="sentiment-state-list"><span>Normal</span>' + sentimentSpec({}) + '<span>Hover</span>' + sentimentSpec({ state: "hover" }) + '<span>Pressed</span>' + sentimentSpec({ state: "pressed" }) + '<span>Selected</span>' + sentimentSpec({ selected: "good" }) + "</div>")
        ], "普通按钮最小宽 112px、高 40px、按钮间距 16px；空间不足时外间距自适应") + row("小型好评差评", [
          cell("完整状态", '<div class="sentiment-state-list is-small"><span>Normal</span>' + sentimentSpec({ small: true }) + '<span>Hover</span>' + sentimentSpec({ state: "hover", small: true }) + '<span>Pressed</span>' + sentimentSpec({ state: "pressed", small: true }) + '<span>Selected</span>' + sentimentSpec({ selected: "good", small: true }) + '<span>Selected + Hover</span>' + sentimentSpec({ selected: "good", state: "hover", small: true }) + '<span>Selected + Pressed</span>' + sentimentSpec({ selected: "good", state: "pressed", small: true }) + "</div>")
        ], "只用于轻量评价，选择后不出现进一步选项；图标 12px、图文间距 2px");
  }

  var variantOptions = [
    { value: "星级评分", label: "星级评分" },
    { value: "好评差评", label: "好评差评" },
    { value: "普通好评差评", label: "普通好评差评" },
    { value: "小型好评差评", label: "小型好评差评" },
    { value: "自定义图标", label: "自定义图标" },
    { value: "自定义颜色", label: "自定义颜色" }
  ];
  var ratingVariants = ["星级评分", "自定义图标", "自定义颜色"];
  var variantCategories = {
    "星级评分": "精确等级",
    "自定义图标": "精确等级",
    "自定义颜色": "精确等级",
    "好评差评": "快捷反馈",
    "普通好评差评": "快捷反馈",
    "小型好评差评": "轻量反馈"
  };

  function isRatingVariant(variant) {
    return ratingVariants.indexOf(variant) >= 0;
  }

  function resolveSelection(selection) {
    var rating = isRatingVariant(selection.variant);
    var value = Number(selection.result);
    var customCopy = selection.content === "custom";
    if (rating) {
      var icon = selection.variant === "自定义图标" ? "favorite" : "star";
      var color = selection.variant === "自定义颜色" ? "blue" : "yellow";
      var ratingProps = {
        variant: selection.variant,
        value: value,
        step: Number(selection.precision),
        prompt: customCopy ? (value === 0 ? "请完成评分" : value <= 2.5 ? "仍有改进空间" : "体验良好") : "",
        clearable: true,
        readonly: customCopy,
        icon: icon,
        color: color
      };
      return {
        category: variantCategories[selection.variant],
        label: selection.variant + " · " + (value === 0 ? "未评分" : value + " 分"),
        description: "五级评分保持 28px 图标、32px 交互容器与 4px 间距；自定义图标和颜色仍调用同一个 ratingSpec factory。",
        interaction: customCopy
          ? "业务提示文案按原 source 的只读展示能力呈现；切回推荐文案后可点击、清除或使用方向键 / Home / End / 数字键评分。"
          : "点击、再次点击清除，或使用方向键 / Home / End / 数字键完成评分；Hover 与焦点通过真实操作到达。",
        props: ratingProps,
        parameterKeys: ["variant", "value", "step", "prompt", "clearable", "readonly", "icon", "color"]
      };
    }

    var selected = value === 0 ? "" : value <= 2.5 ? "bad" : "good";
    var labels = {
      "好评差评": customCopy ? ["支持", "不支持"] : ["有帮助", "没帮助"],
      "普通好评差评": customCopy ? ["符合预期", "需要改进"] : ["满意", "不满意"],
      "小型好评差评": customCopy ? ["推荐", "不推荐"] : ["有用", "无用"]
    }[selection.variant];
    return {
      category: variantCategories[selection.variant],
      label: selection.variant + " · " + (selected === "" ? "未选择" : selected === "good" ? "正向" : "负向"),
      description: selection.variant === "小型好评差评"
        ? "小型形态使用 12px 图标与 2px 图文间距，仅用于轻量反馈。"
        : "普通形态保持最小 112px 宽、40px 高和 16px 按钮间距，可由业务页面在结果后组合原因收集。",
      interaction: "点击任一按钮提交选择；再次点击已选按钮清除。Enter / Space 使用原生按钮键盘语义。",
      props: {
        variant: selection.variant,
        selected: selected,
        good: labels[0],
        bad: labels[1]
      },
      parameterKeys: ["variant", "selected", "good", "bad"]
    };
  }

  var docsConfig = {
    id: "C-24",
    title: "Rating 评分",
    introduction: "用于五级评分或好评/差评反馈；Renderer 复用原 ratingSpec / sentimentSpec、原样式和原 interaction，并负责严格参数、焦点、ARIA 与 b2b:rating-change / b2b:sentiment-change 事件。",
    categories: [
      { name: "精确等级", description: "星级用于表达 0—5 的等级；支持 1 或 0.5 步长、只读展示、源图标和源蓝色。" },
      { name: "快捷反馈", description: "好评差评与普通形态用于无精度需求的二元结果，普通形态可在外部组合原因收集。" },
      { name: "轻量反馈", description: "小型形态用于紧凑场景，只保留图标、短标签和选择结果。" }
    ],
    variants: variantOptions.map(function (item) {
      return { key: item.value, label: item.label, category: variantCategories[item.value] };
    }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "选择形态、结果与业务文案",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "result", label: "结果", note: "星级显示精确分值；二元反馈映射为未选 / 差评 / 好评", options: [
        { value: "0", label: "0" }, { value: "0.5", label: "0.5" }, { value: "1", label: "1" },
        { value: "1.5", label: "1.5" }, { value: "2", label: "2" }, { value: "2.5", label: "2.5" },
        { value: "3", label: "3" }, { value: "3.5", label: "3.5" }, { value: "4", label: "4" },
        { value: "4.5", label: "4.5" }, { value: "5", label: "5" }
      ] },
      { key: "precision", label: "星级精度", note: "仅星级形态适用", options: [{ value: "1", label: "Step 1" }, { value: "0.5", label: "Step 0.5" }] },
      { key: "content", label: "文案", options: [{ value: "recommended", label: "推荐文案" }, { value: "custom", label: "业务文案" }] }
    ],
    initialSelection: { variant: "星级评分", result: "0", precision: "1", content: "recommended" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: function isSelectionAllowed(selection) {
      return !isRatingVariant(selection.variant) || Number(selection.precision) === 0.5 || Number(selection.result) % 1 === 0;
    },
    invalidSelectionReason: function invalidSelectionReason(selection) {
      return isRatingVariant(selection.variant) && Number(selection.precision) === 1 && Number(selection.result) % 1
        ? "半分结果需要 Step 0.5"
        : "";
    },
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function syncSelectionFromEvent(name, event, selection) {
      if (name === "b2b:rating-change") {
        selection.result = String(event.detail.value);
        selection.precision = String(event.detail.step);
      }
      if (name === "b2b:sentiment-change") selection.result = event.detail.selected === "good" ? "4" : event.detail.selected === "bad" ? "2" : "0";
      return selection;
    },
    events: ["b2b:rating-change", "b2b:sentiment-change"],
    slotSelector: "#rating-slot"
  };

  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]);
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-24"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-24"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-24"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-24"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    function syncApplicableControls() {
      var activeVariant = docs.querySelector("button[data-component-docs-control='variant'].is-active");
      var rating = activeVariant && isRatingVariant(activeVariant.dataset.componentDocsValue);
      docs.querySelectorAll("button[data-component-docs-control='precision']").forEach(function (button) {
        button.disabled = !rating;
        if (!rating) button.title = "仅星级形态适用";
        else if (button.title === "仅星级形态适用") button.removeAttribute("title");
      });
    }
    docs.addEventListener("click", function () { window.setTimeout(syncApplicableControls, 0); });
    return docsApi.mount(docsConfig, docs).then(function (result) {
      syncApplicableControls();
      return current === docsRevision ? result : [];
    });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-24", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
