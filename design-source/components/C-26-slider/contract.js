(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-26", "滑动输入条", "在固定数值范围内通过滑动滑块设置模糊或连续数值。", "slider", "滑轨|滑块|节点|文字提示|联动输入框|数值图标", "单滑块|双滑块|竖向滑块|带节点滑块|输入框联动|数值图标", "4-track|12-thumb|32-hit-area|standard", "normal|hover-slider|hover-track|dragging|focus|disabled", "适用于音量、亮度、图像滤镜等模糊数值输入；当数值小于四个时优先单选。滑轨经过与未经过区域必须明确区分，滑块可拖拽或点击滑轨设置。轨道高 4px、滑块 12px，交互热区 32px。双滑块端点不可交叉，拖过时彼此推动；竖向滑块用于音量等场景；节点与节点文案用于关键位置，带节点滑块的拖拽、轨道点击和键盘操作都必须吸附到离散节点。支持输入框双向联动与方向键操作。", "slider.*|color.action.*|focus.ring|tooltip.*|input.*|motion.fast"]);
})();
