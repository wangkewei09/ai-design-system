(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-16", "滚动条", "在内容超出容器时表达可滚动范围、当前位置并提供拖拽控制。", "scrollbar", "滑块|轨道|滚动容器|首尾安全区|命中热区", "vertical-light|horizontal-light|vertical-dark|horizontal-dark|cross-axis", "11-hot|9-track|7-thumb|24-vertical-min|22-horizontal-min", "idle|hover|pressed|dragging|scrolling|disabled", "默认优先遵循系统滚动行为；Windows Web 场景使用可见滚动条，macOS 自动隐藏时仍需保证内容可滚动。命中热区 11px、轨道 9px、滑块 7px；纵向最小滑块 24px、横向最小滑块 22px。滚动条紧贴容器右侧/底部，不遮挡内容；横纵同时出现时保留 11×11px 交叉区。Hover 只增强颜色，拖拽时保持位置连续，不产生布局位移。", "scrollbar.hot-area.*|scrollbar.track.*|scrollbar.thumb.*|color.neutral.*|motion.fast|cursor.drag"]);
})();
