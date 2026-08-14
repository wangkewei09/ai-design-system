(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-15", "分页", "对大量内容进行分页分组，提供清晰的当前位置与前后翻页能力。", "pagination", "数据总量|前后翻页按钮|页码|省略号|单页条数选择器|跳转输入框", "default-pagination|small-pagination|minimal|with-page-size|with-jumper", "28-default|24-small|4-gap|28-input", "default|hover|pressed|selected|focus|disabled|jumping", "普通分页用于数据量较大且需要完整控制的场景；小型分页用于空间受限且无需强调页码控件的场景。默认页码固定 28×28px，三位数字可自适应延伸；小型页码固定 24×24px；两者当前页均使用 1px 主色描边。当前页始终可见，超过连续窗口时显示省略号；上一页/下一页到边界后禁用。省略号 Hover 显示跳转方向，Click 向前或向后跳 5 页；每页条数复用选择器组件；跳转输入框不显示数字步进按钮，直接输入页码后按 Enter 生效并自动校正到有效范围。", "pagination.button.*|pagination.selected.*|pagination.small.*|input.*|select.*|space.1|focus.ring"]);
})();
