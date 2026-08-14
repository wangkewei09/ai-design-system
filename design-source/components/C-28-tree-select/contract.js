(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-28", "树选择", "在具有多级关系的数据中完成单选、多选或父子关联勾选。", "tree-select", "箭头|文本|复选框（勾选型）|输入触发器|搜索|树面板|已选标签", "基础树选择-导航|基础树选择-单选|基础树选择-多选|勾选型树选择", "32-control|240-input-min|600-input-max|420-panel-max|256-panel-height|188-multiple-max-height", "normal|hover-input|complete|second-hover-input|second-hover-input-icon|disabled|readonly|activated|hover-list|search|second-activated|loading|no-result", "用于公司层级、学科系统和分类目录等多级关系。箭头展开或折叠子节点，文本用于具体描述；勾选型使用复选框并明确父子关联。基础单选选择一项；基础多选允许父子同时选择但父项不自动包含全部子项；勾选型选择父项时自动选择全部子项，部分子项选中时父项为部分选中。触发器沿用选择器：推荐最小宽 240px、最大 600px，多选最高 188px；面板最大宽 420px、推荐高 256px。搜索无结果、加载、禁用与只读状态均需明确。", "tree-select.*|tree.*|checkbox.*|select.*|popover.*|motion.fast|focus.ring"]);
})();
