(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-25", "步进器", "用于增加或减少当前整数数值，并在明确的小范围内逐步调整。", "stepper", "减数按钮|增数按钮|字段|输入框", "默认步进器|窄宽步进器|长宽步进器|最小值|最大值|错误", "28|32|40|80-narrow|160-default|16-icon|14-text", "normal|hover|activated|inputting|hover-button|pressed-button|input-complete|disabled|error|min|max", "仅用于整数的增减，必须具有明确范围，建议范围不超过 999；随机或无固定范围数值使用输入框。点击按钮或直接输入可更改值，单击按配置步长逐步更改；长按支持快速增减，重复间隔 800ms。达到最小/最大值时仅禁用对应按钮；离开输入框时低于最小值回填最小值，高于最大值回填最大值；符号、字母等无效内容不显示。高度沿用输入框 28/32/40px，默认宽 160px，宽度随内容自适应，圆角 Radius-S，图标 16px、文本 14px。", "stepper.*|input.*|button.icon.*|control.height.*|radius.*|color.action.*|color.danger.*|motion.fast"]);
})();
