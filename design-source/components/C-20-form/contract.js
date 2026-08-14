(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-20", "表单", "允许用户添加或录入一系列数据，或配置一系列选项。", "form", "字段标题|已填/未填字段|禁用字段|帮助文本|报错文本|必填标识|提示标识|操作按钮", "基础表单|组合表单|分组表单|分步表单|联动表单", "28-small|32-medium|40-large|24-margin|24-gutter", "default|hover|focus|inputting|validating|error|disabled|readonly|success|submitted", "按源图组织使用规则、组成要素、表单类型、元素、样式布局、信息展示、间距尺寸、栅格与校验。字段按用户任务分组；同类内容使用一致组件与表现；无相关提示时不重复占位文案。字段标题上置时与输入框同宽，超过两行截断；左置时标题区不超过 20%，最多两行。小/大间距表单的分组标题间距分别为 16px/24px，字段间距分别为 20px/28px；联动选项间距建议 8px，复杂联动垂直间距 24px。校验分即时、失焦和提交后，内容分单值和组合校验；提交后错误既可原位展开，也可在表单顶部汇总。", "form.*|field.*|input.*|control.height.*|space.*|grid.*|color.danger.*|focus.ring|typography.*"]);
})();
