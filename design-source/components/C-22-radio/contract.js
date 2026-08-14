(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-22", "单选框", "从一组直接展开的选项中选择单个结果。", "radio", "单选框|选项描述|按钮容器（按钮型）", "基础单选|按钮型单选", "16-control|22-hot-area|14-label|8-vertical-gap|24-horizontal-gap|small|medium|large", "not-selected|selected|hover|pressed|focus|disabled|error|active", "用于不超过约 6 个、需要直接比较的互斥选项；整块标签可点击，独立使用时热区仍至少 22px。基础单选框固定 16×16px，描述文字 14px、控件与文字 8px；优先纵向排列且选项间距 8px，空间不足或文本较短时可横排，间距 24px。多行描述时控件与首行文字上下居中；列表场景与段落整体上下居中。按钮型单选突出选项本身，提供 small/medium/large 三种尺寸，并完整区分未选/已选的 Normal、Hover、Active、Disabled。长文案超出时使用省略号与 Tooltip，不折行突破容器。", "radio.*|radio-button.*|control.height.*|space.2|space.6|focus.ring|color.action.*|motion.fast"]);
})();
