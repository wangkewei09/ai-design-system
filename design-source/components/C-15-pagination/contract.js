(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-15", "分页", "对大量内容进行分页分组，提供清晰的当前位置与前后翻页能力。", "pagination", "数据总量|前后翻页按钮|页码|省略号|单页条数选择器|跳转输入框|极简当前页输入框", "default-pagination|small-pagination|minimal", "28-default|24-small|8-gap|28-input", "default|hover|pressed|selected|focus|disabled|jumping|invalid", "Default 用于数据量较大且需要完整控制的场景，默认在同一行按数据总量、分页主体、每页条数、页码跳转的顺序展示；Small 用于受限空间，页码为 24×24px 点击区且选中页只保留主色、不显示外框；Minimal 只保留上一页、可输入的当前页、总页数与下一页，左右翻页箭头默认不显示外框，当前页输入框复用 Jumper 的白色背景、1px 控件边框与 28px 高度；Minimal 不接受总量、每页条数或额外跳转器。当前页始终可见，超过连续窗口时显示省略号；上一页/下一页到边界后禁用。省略号 Hover 显示跳转方向，Click 向前或向后跳 5 页；每页条数复用选择器组件。页码输入只保留数字；Enter 提交，Minimal 移出焦点也提交；空值恢复当前页且不发事件，超出边界自动校正到 1…totalPages，只有页码真正改变时才发送一次 b2b:pagination-change。", "pagination.button.*|pagination.selected.*|pagination.small.*|input.*|select.*|space.2|focus.ring"]);
})();
