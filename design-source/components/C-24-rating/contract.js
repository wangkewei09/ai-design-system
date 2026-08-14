(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-24", "评分", "展示评分，或让用户通过星级与好评/差评完成评价。", "rating", "已评分|未评分|即时提示（可选）|好评按钮|差评按钮|补充原因（可选）", "星级评分|好评差评|普通好评差评|小型好评差评|自定义图标|自定义颜色", "28-star|32-star-container|4-star-gap|112-sentiment-min-width|40-sentiment-height|16-sentiment-gap|small-compact", "normal|hover|pressed|selected|selected-hover|selected-pressed|half|disabled|readonly", "星级评分默认五级并提供 1 或 0.5 步长；自定义步长仅用于展示。星星图标 28×28px，交互容器 32×32px，间距 4px；Normal 使用 N300，Hover 与 Selected 使用 Y500。Hover 与选中后都显示稳定的即时提示，长提示允许换行且语义清晰。点击可改变评分；是否允许清除必须由场景明确。好评/差评分普通与小型两类：普通最小宽 112px、高 40px、按钮间距 16px；小型图标 12px、图文 2px、按钮间距 16px。普通形态可在选择后展示原因和补充说明，小型形态只用于轻量评价。", "rating.*|sentiment.*|icon.size.*|color.warning.*|color.action.*|space.*|motion.fast|focus.ring"]);
})();
