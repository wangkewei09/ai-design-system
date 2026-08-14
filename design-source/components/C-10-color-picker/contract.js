(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-10", "Color Picker", "从全量或简化色板中选择颜色，并支持自定义色值。", "color-picker", "色板背景容器|预设色块|色彩选择区|色相条|自定义色值输入|不透明度设定|当前选中色色块", "full|simple", "follow-trigger|compact-panel|full-panel", "default|hover|pressed|selected|expanded|error", "full 包含预设色与自定义色板，用于精确配色；simple 只保留少量高频色，用于快速设置。颜色编码、透明度与选中色必须同步；状态不只依赖颜色，选中态同时显示勾选图标。", "color-picker.*|input.*|popover.*|focus.ring|color.extended.*|space.*"]);
})();
