(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-16", "滚动条", "在内容超出容器时表达可滚动范围、当前位置并提供拖拽控制。", "scrollbar", "滑块|轨道|滚动容器|首尾安全区|命中热区", "vertical-light|horizontal-light|vertical-dark|horizontal-dark|cross-axis", "11-hot|9-track|7-thumb|5-thin-track|3-thin-thumb|24-vertical-min|22-horizontal-min", "idle|hover|focus-within|pressed|dragging|scrolling|revealed|visual-hidden|disabled", "默认优先遵循系统滚动行为；Windows Web 场景使用可见滚动条，macOS 自动隐藏时仍需保证内容可滚动。variant 只表达轴向与明暗；appearance=default|thin 和 visibility=always|hover-reveal 是可与全部 variant 组合的独立维度。默认命中热区 11px、轨道 9px、滑块 7px；thin 仅把可见轨道/滑块收窄为 5px/3px，保持 11px 命中热区、内容内边距和容器几何不变，并让可见轨道/滑块紧贴容器右侧或底部。纵向最小滑块 24px、横向最小滑块 22px。hover-reveal 只用 opacity 隐藏视觉，在容器 hover、focus-within、滚动或拖动时显示正常轨道/滑块；不使用 display:none，不添加抓手、grip 或额外手柄，轨道、滑块及拖动状态始终使用普通箭头光标，移出/失焦/滚动结束后按 motion.fast 平稳隐藏。滚动条紧贴容器右侧/底部，不遮挡内容；横纵同时出现时保留 11×11px 交叉区。拖拽时保持位置连续，不产生布局位移。", "scrollbar.hot-area.*|scrollbar.track.*|scrollbar.thumb.*|color.neutral.*|motion.fast|cursor.default"]);
})();
