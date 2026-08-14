(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-51", "Progress", "展示可量化任务进度或不确定处理中状态。", "progress", "轨道|进度|百分比|状态图标|说明", "line|circle|steps|indeterminate", "4-line|16-circle|8-steps", "not-started|progress|success|error", "确定任务显示真实百分比；未知进度使用不确定态；完成与失败使用状态图标和文字。", "progress.*|color.status.*|motion.*|typography.*"]);
})();
