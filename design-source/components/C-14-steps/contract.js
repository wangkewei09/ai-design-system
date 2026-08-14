(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-14", "步骤条", "帮助用户完成复杂任务而拆分的有序步骤，并展示当前进度。", "steps", "步骤节点|标题|辅助说明|连接线", "basic-horizontal|basic-vertical|simple-horizontal|simple-vertical|tab-step", "28-node|24-simple-row|4-text-gap|24-horizontal-gap|4n-vertical-gap", "finished|in-progress|waiting|error|hover|focus", "步骤节点通常建议 3～7 个；基础步骤条可自定义节点图标，简单步骤条用于空间受限或无需强调节点的场景。标题尽量一行、最多两行，说明最多两行；横向节点等宽自适应且推荐间距 24px，宽度继续变窄时不再自动压缩；纵向间距按内容使用 4 的倍数。节点是否可点击必须由业务配置，不可点击节点 Hover 不变化。", "steps.node.*|steps.line.*|steps.title.*|steps.description.*|color.action.*|color.danger.*|space.1|space.6|focus.ring"]);
})();
