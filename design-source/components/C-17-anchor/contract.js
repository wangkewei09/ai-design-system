(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-17", "锚点", "用于快速跳转到页面指定位置，并随内容滚动同步当前位置。", "anchor", "轨道/锚点容器|选中状态|锚点标题|层级缩进", "standard-vertical|standard-horizontal|hierarchical-vertical|hierarchical-horizontal", "14-text|200-vertical-max|400-container-max|240-horizontal-item-max|24-horizontal-gap", "normal|hover|pressed|selected|loading-failure|disabled|focus", "锚点用于同页较长内容定位，不承担全局导航。标准锚点只有一级；层级锚点最多两级。纵向锚点建议最大宽 200px、容器最大高度 400px，超出时内部滚动；横向单项最大宽 240px、项间距 24px。点击锚点滚动到目标区域；内容滚动时反向更新当前项。吸顶位置需避开顶部导航，短页面不使用锚点。移动端优先转换为顶部横向可滚动锚点。", "anchor.track.*|anchor.item.*|anchor.selected.*|anchor.horizontal.*|color.action.*|space.*|layer.sticky|focus.ring"]);
})();
