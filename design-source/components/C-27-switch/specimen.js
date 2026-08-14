(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var input = H.input;
    var sourceSwitch = H.sourceSwitch;
        return row("使用规则", [
          cell("Switch / Radio / Checkbox 选择关系", '<div class="switch-compare"><div><strong>开关 Switch</strong><span>单个选择 · 开/关 · 点击立即生效</span></div><div><strong>单选 Radio</strong><span>多个互斥选项 · 单次选择</span></div><div><strong>多选 Checkbox</strong><span>多个独立选项 · 可选择多个</span></div></div>')
        ], "二元状态且立即执行时使用开关；需要提交确认或多个互斥选项时改用其他控件") + row("组成要素", [
          cell("轨道 / 滑块", '<div class="switch-anatomy">' + sourceSwitch({ state: "on-normal" }) + sourceSwitch({ state: "off-normal" }) + '<ol><li>轨道</li><li>滑块</li></ol></div>')
        ], "当前状态由轨道颜色和滑块位置共同表达") + row("控件状态", [
          cell("On", '<div class="switch-state-pair">' + sourceSwitch({ state: "on-normal" }) + "<span>On</span></div>"),
          cell("Off", '<div class="switch-state-pair">' + sourceSwitch({ state: "off-normal" }) + "<span>Off</span></div>")
        ], "最终只展示开启与关闭两种结果状态") + row("样式规则说明 · 尺寸规则", [
          cell("Medium · 空间宽松 / 标题描述", '<div class="switch-size-row"><span>Medium</span>' + sourceSwitch({ state: "on-normal", size: "medium" }) + sourceSwitch({ state: "off-normal", size: "medium" }) + "</div>"),
          cell("Small · 紧凑列表 / 短语句", '<div class="switch-size-row"><span>Small</span>' + sourceSwitch({ state: "on-normal", size: "small" }) + sourceSwitch({ state: "off-normal", size: "small" }) + "</div>")
        ], "大尺寸与标题或自副标题配合；小尺寸用于空间较小的位置") + row("样式规则说明 · 状态说明", [
          cell("On-normal", sourceSwitch({ state: "on-normal" })),
          cell("On-disabled", sourceSwitch({ state: "on-disabled" })),
          cell("On-loading", sourceSwitch({ state: "on-loading" })),
          cell("Off-normal", sourceSwitch({ state: "off-normal" })),
          cell("Off-disabled", sourceSwitch({ state: "off-disabled" })),
          cell("Off-loading", sourceSwitch({ state: "off-loading" }))
        ], "加载态不可重复触发；滑块使用 Shadow-S-down") + row("使用场景示例", [
          cell("小尺寸 · 紧凑表单", '<div class="switch-setting-list is-compact"><label><span><strong>Set Paper Settings</strong><small>Print paper options</small></span>' + sourceSwitch({ state: "on-normal", size: "small" }) + '</label><label><span><strong>Options out of order</strong><small>Keep sequence</small></span>' + sourceSwitch({ state: "off-normal", size: "small" }) + "</label></div>"),
          cell("大尺寸 · 设置列表", '<div class="switch-setting-list"><label><span><strong>Select List Page</strong><small>Prompt message</small></span>' + sourceSwitch({ state: "on-normal" }) + '</label><label><span><strong>Create tables</strong><small>Enable related table</small></span>' + sourceSwitch({ state: "on-normal" }) + '</label><label><span><strong>Send messages</strong><small>Notify members</small></span>' + sourceSwitch({ state: "off-normal" }) + "</label></div>")
        ], "根据实际空间与信息层级选择尺寸，不混用状态文案") + row("使用示例（正反案例）", [
          cell("正确 · 操作后即时生效", '<div class="switch-practice is-correct"><div class="switch-setting-list"><label><span><strong>Create tables</strong><small>立即创建关联表</small></span>' + sourceSwitch({ state: "on-normal" }) + '</label><label><span><strong>Send messages</strong><small>立即发送通知</small></span>' + sourceSwitch({ state: "on-normal" }) + "</label></div></div>"),
          cell("避免 · 仍要求再次保存", '<div class="switch-practice is-avoid"><div class="switch-setting-list"><label><span><strong>Create tables</strong><small>开启后仍需保存</small></span>' + sourceSwitch({ state: "on-normal" }) + '</label><button class="b2b-button is-primary">Done</button></div></div>')
        ], "对纯开关场景不增加再次提交；若必须提交确认，改用 Checkbox/Radio") + row("建议使用 · 影响关联字段", [
          cell("开启后实时显示关联配置", '<div class="switch-dependent" data-switch-dependent><label><span><strong>Download attachments</strong><small>启用后配置附件命名</small></span>' + sourceSwitch({ state: "off-normal", label: "下载附件" }) + '</label><div data-switch-dependent-panel hidden><label>Attachment naming<input class="b2b-input" value="Name + time"></label></div></div>')
        ], "开关状态变化应立即影响相关字段或数据库结果");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var stateLabels = {
    "on-normal": "On · Normal",
    "on-disabled": "On · Disabled",
    "on-loading": "On · Loading",
    "off-normal": "Off · Normal",
    "off-disabled": "Off · Disabled",
    "off-loading": "Off · Loading"
  };

  function resolveSelection(selection) {
    var geometry = selection.size === "medium" ? "40×22px，18×18px 滑块" : "28×16px，12×12px 滑块";
    var locked = selection.state.indexOf("disabled") >= 0 || selection.state.indexOf("loading") >= 0;
    return {
      category: "基础开关",
      label: stateLabels[selection.state] + " · " + (selection.size === "medium" ? "Medium" : "Small"),
      description: geometry + "；" + (locked ? "当前为不可触发的受控状态。" : "点击或键盘激活后立即切换 aria-checked。") + " 可见标题、描述和设置行布局由调用方在 C-27 外部组合。",
      interaction: locked
        ? "Disabled / Loading 不响应指针或键盘；Hover / Focus 只在 Normal 状态通过真实操作到达。"
        : "点击、Enter 或 Space 切换一次，并派发一次 b2b:switch-change；事件后预览、代码和参数同步。",
      props: {
        variant: "base",
        state: selection.state,
        size: selection.size,
        label: selection.label
      },
      parameterKeys: ["variant", "state", "size", "label"]
    };
  }

  var docsConfig = {
    id: "C-27",
    title: "Switch 开关",
    introduction: "用于立即切换二元状态。Renderer 直接调用 H.sourceSwitch()，负责源码 DOM、尺寸、受控状态、焦点与 ARIA，并将真实切换结果转发为 b2b:switch-change。",
    categories: [
      { name: "基础开关", description: "单一 canonical anatomy；Medium / Small 和 On / Off、Disabled、Loading 是独立尺寸与状态维度。" }
    ],
    variants: [
      { key: "base", label: "Base", category: "基础开关" }
    ],
    controlsEyebrow: "全部变体维度与真实交互",
    controlsHeading: "按尺寸、状态和无障碍名称调用真实 Switch",
    controlGroups: [
      { key: "variant", label: "Variant", options: [{ value: "base", label: "Base" }] },
      { key: "size", label: "尺寸", options: [{ value: "medium", label: "Medium · 40×22" }, { value: "small", label: "Small · 28×16" }] },
      { key: "state", label: "状态", note: "Hover / Focus 请直接操作组件", options: [
        { value: "on-normal", label: "On normal" },
        { value: "on-disabled", label: "On disabled" },
        { value: "on-loading", label: "On loading" },
        { value: "off-normal", label: "Off normal" },
        { value: "off-disabled", label: "Off disabled" },
        { value: "off-loading", label: "Off loading" }
      ] },
      { key: "label", label: "ARIA 名称", options: [
        { value: "自动同步", label: "自动同步" },
        { value: "消息通知", label: "消息通知" },
        { value: "下载附件", label: "下载附件" }
      ] }
    ],
    initialSelection: { variant: "base", size: "medium", state: "off-normal", label: "自动同步" },
    variantCoverage: ["base"],
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function syncSelectionFromEvent(name, event, selection) {
      if (name !== "b2b:switch-change" || !event.detail) return null;
      selection.state = event.detail.state;
      return selection;
    },
    events: ["b2b:switch-change"],
    slotSelector: "#switch-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-27"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-27"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-27"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-27"]');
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
  D.registerComponent("C-27", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
