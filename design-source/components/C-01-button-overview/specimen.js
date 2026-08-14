(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function familyApiOverview() {
    var rows = [
      ["C-02", "basic", "立即动作与优先级", "mini / small / medium / large / xlarge → 24 / 28 / 32 / 36 / 40"],
      ["C-03", "text", "低优先级动作或链接", "内容驱动"],
      ["C-04", "icon", "空间受限且图标含义明确", "24 / 28 / 32 / 36 / 40"],
      ["C-05", "rounded", "营销或强引导点位", "24 / 28 / 32 / 40 / 48"],
      ["C-06", "menu", "固定主动作与相关菜单", "24 / 28 / 32 / 40 / 48"],
      ["C-07", "floating", "固定于视口或模块边缘", "36 / 40 / 48"]
    ];
    return '<div class="button-family-api"><p><code>B2B.describeComponentFamily("button")</code> 只负责选型；最终参数必须来自单组件 <code>describe().api.props</code>。</p><table><thead><tr><th>组件</th><th>kind</th><th>选择条件</th><th>尺寸</th></tr></thead><tbody>' + rows.map(function (item) {
      return '<tr><th>' + item[0] + '</th><td><code>' + item[1] + '</code></td><td>' + item[2] + '</td><td>' + item[3] + '</td></tr>';
    }).join("") + '</tbody></table></div>';
  }

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var popupButton = H.popupButton;
    var iconTooltipButton = H.iconTooltipButton;
    var menu = H.menu;
    var dropdown = H.dropdown;
    var toggleButton = H.toggleButton;
    var buttonComponentSpecimen = H.buttonComponentSpecimen;
    var buttonOverviewReference = H.buttonOverviewReference;
    var buttonSpecialTypes = H.buttonSpecialTypes;
    var buttonOverviewReferences = H.buttonOverviewReferences;
        return row("生产 API · 统一范围与选型", [cell("", familyApiOverview(), "is-wide")], "共享协议与事件基础字段，但各组件 props 不可互换。") + row("按钮样式总览", buttonOverviewReferences.map(buttonOverviewReference), "概述只展示典型样式与适用场景；示例按组件 ID 引用 C-02 至 C-07，点击“查看完整规范”进入对应组件。") + row("使用方式 · 如何选择", [
          cell("立即动作", '<div class="button-usage-summary">' + button("保存", "is-primary") + '<p><strong>优先使用基础按钮</strong>根据操作重要性选择主要、次要或危险样式。</p><a href="?component=C-02#components">C-02 基础按钮</a></div>'),
          cell("低优先级或跳转", '<div class="button-usage-summary">' + button("查看全部", "is-text") + '<p><strong>使用文字按钮</strong>将视觉干扰降到最低，区分行动与链接。</p><a href="?component=C-03#components">C-03 文字按钮</a></div>'),
          cell("空间受限", '<div class="button-usage-summary">' + iconTooltipButton("edit", "编辑", "is-subtle") + '<p><strong>只在含义易识别时使用图标</strong>含义不清时改用文字按钮，并始终提供可访问名称。</p><a href="?component=C-04#components">C-04 图标按钮</a></div>'),
          cell("相关操作较多", '<div class="button-usage-summary">' + buttonComponentSpecimen("C-06") + '<p><strong>主操作保持固定</strong>相关低频操作收入菜单，无关动作不混入同一组。</p><a href="?component=C-06#components">C-06 分裂 / 菜单按钮</a></div>')
        ], "先判断任务和优先级，再选择组件；不从视觉喜好出发混用样式。") + row("使用方式 · 层级与组合", [
          cell("两层操作", '<div class="action-bar"><strong>组织架构</strong><span>' + button("调整记录") + button("调整", "is-primary") + "</span></div>"),
          cell("三层操作", '<div class="action-bar"><strong>组织架构</strong><span>' + button("展示设置") + button("调整记录") + button("调整", "is-primary") + "</span></div>"),
          cell("低频操作收纳", dropdown(popupButton("更多操作", "", 'data-popup-trigger aria-haspopup="menu" aria-expanded="false"'), ["复制", "移动", "导出", "删除"], "", false))
        ], "同一区域只保留一个主按钮；二、三级操作保持同一视觉层级；同组样式不超过两种。") + row("使用方式 · 通用规则", [
          cell("文案直接表达结果", '<div class="content-example"><p>使用“新建、保存、删除”等明确动词，危险操作直接说明后果。</p><div class="button-group">' + button("取消") + button("删除成员", "is-danger-solid") + "</div></div>"),
          cell("标签完整显示", '<div class="adaptation-stage">' + button("确认并继续", "is-primary is-auto-width") + '<p>按钮文案不换行、不截断、不打点省略；空间不足时优化布局或收纳操作。</p></div>'),
          cell("图标只做语义强化", '<div class="content-example">' + button("添加成员", "", "", "person_add") + '<p>前图标强化功能，后图标表示展开或跳转；不在同一按钮前后同时放图标。</p></div>'),
          cell("状态切换不是新样式", '<div class="button-usage-summary">' + toggleButton("已订阅", "", "selected", "notifications_active") + '<p>切换是基础、文字或图标按钮的交互模式，选中后仍保留 Hover、Active 和 Disabled 差异。</p></div>')
        ], "所有按钮均保留原生键盘激活语义、清晰的 focus-visible 与稳定几何位置。") + row("特殊类型", [
          cell("选中前后样式调整", buttonSpecialTypes(), "is-wide")
        ], "根据功能引导强弱调整文案、颜色或图标；Hover 与 Pressed 沿用按钮生效前的交互规律。");
  }

  D.registerComponent("C-01", { renderSpecimen: renderSpecimen });
})();
