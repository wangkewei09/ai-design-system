(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-29", "穿梭框", "在全部选项与已选项之间双向移动内容，并支持批量选择、移除、搜索与排序。", "transfer", "左侧选项区|右侧已选区|可选项|已选项|搜索框（可选）|选项标题|已选标题|自定义区域|拖拽入口|清除", "列表|树结构|分组结构|自定义选项|自定义已选项", "544-min-width|960-max-width|240-min-height|4-row-vertical-padding|16-option-gap|8-copy-gap", "normal|hover|pressed|selected|disabled-selected|drag-hover|dragging|search-result|empty", "左侧展示全部选项，右侧展示已选结果；勾选左侧项立即加入右侧，取消勾选或点击右侧关闭按钮立即移除。选项标题由 Checkbox 与标题组成，显示已选/全部数量；右侧标题显示已选数量并提供清空。已选项支持拖拽排序，搜索只过滤左侧显示且标题计数采用搜索结果数量。整体建议宽 544—960px、最小高 240px；搜索框、标题和自定义区域滚动时吸顶。选项标题与已选标题最多两行；复杂内容保持 Checkbox 顶部 4px、头像间距 16px、文字区 8px。", "transfer.*|list.*|checkbox.*|button.*|search.*|scrollbar.*|tag.*|motion.fast|focus.ring"]);
})();
