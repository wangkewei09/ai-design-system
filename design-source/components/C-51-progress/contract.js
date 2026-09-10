(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-51", "Progress", "展示可量化任务进度或不确定处理中状态。", "progress", "轨道|进度|百分比|状态图标|说明", "line|circle|steps|indeterminate", "4-line|16-circle|4-steps", "not-started|progress|success|error", "确定任务显示真实百分比；未知进度使用不确定态；失败使用语义错误色；圆环按 0–100% 填充，数值可置于左右；线形和分段轨道均为 4px。", "progress.*|color.status.*|motion.*|typography.*"]);
})();
