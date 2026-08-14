(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-13", "面包屑", "显示当前页面在系统层级结构中的位置，并支持向上返回。", "breadcrumb", "文本|省略符|分割符|背景", "single-level|two-level|three-level|four-level|collapsed-history|component-context", "4-gap|16-separator|8-bg-horizontal|12-bg-vertical", "normal|hover|pressed|hover-more|focus|overflow", "面包屑用于系统具有超过两级的层级结构、用户需要查看所在位置或返回上导航。层级过长时优先折叠中间层，保留根级、靠近当前页的层级与当前页；省略符 Hover/Click 展示被折叠历史。末级文本不可点击。单层级文字超过 16px 可省略约 8 个字符，并通过 Tooltip 展示完整字段。", "breadcrumb.*|color.text.*|space.1|space.2|space.3|icon.size.16|tooltip.*|popover.*"]);
})();
