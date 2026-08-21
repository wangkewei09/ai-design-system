(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-10", "Color Picker", "通过统一触发器打开完整、简单或仅调色面板，并同步颜色与透明度。", "color-picker", "颜色触发器|当前色色块|当前色值|弹层面板|预设色块|More color 入口|二维色域|色相条|透明度条|HEX 与 RGB 输入", "full|simple|value", "mini|small|medium|large", "default|hover|pressed|focus|selected|open|disabled|error|transparent", "full 提供固定色板与 More color 调色区；simple 只提供含无颜色项的预设色板；value 只提供二维色域、色相、透明度与 HEX/RGB。面板模型、触发器 swatch/swatch-value 与 mini/small/medium/large 尺寸正交组合；disabled 与 open 不得同时为 true。", "color-picker.*|input.*|popover.*|focus.ring|color.extended.*|space.*"]);
})();
