(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-33", "Badge", "表达未读、更新、待办、在线协同或有限数量。", "badge", "宿主|点/字符/图标|容器背景|1px 内描边|2px 白色隔离边|相对宿主偏移", "dot|character-solid|character-plain|icon-status|corner-triangle|corner-rectangle|corner-flag", "6-dot|8-dot|10-dot|14-character|14-icon", "fill|inner-stroke|fill-stroke|overflow|light|dark", "严格按 C-33 参考图使用四类徽标：红点 R500、灰点 N400、绿点 T600、蓝点 B300；协同色带 N00 2px 隔离边；字符徽标高 14px、10px Medium，超过 999 使用省略号；图标徽标不小于 14×14px、内部图标 8×8px；角徽标按三角、矩形和旗帜形独立实现。", "badge.*|color.red.500|color.neutral.400|color.turquoise.600|color.blue.300|radius.pill|typography.*"]);
})();
