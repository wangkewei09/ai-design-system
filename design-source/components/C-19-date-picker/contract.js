(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-19", "日期选择器", "从日历中选择日期、日期范围或带时间的时间段。", "date-picker", "输入触发器|清空按钮|日历导航|星期标题|日期网格|快捷项|时间选择|操作区", "date|date-range|week|month|quarter|year|date-time|date-time-range", "32-trigger|32-day|280-single|560-range", "default|hover|focus|expanded|selected|range-start|range-middle|range-end|today|disabled|error", "单日、范围和带时间类型使用一致输入基线。普通日期范围使用双面板；date-time-range 使用单面板并分阶段编辑开始/结束日期时间。日期单元 32px，周标题与日期列对齐。范围起点、经过区间和终点必须同时可辨识，今天不等于选中。清空按钮只在有值时出现。触发器 Click 展开；浮层绝对定位且不改变文档流；外部点击/Escape 关闭；方向键在日期网格移动，Enter/Space 选择。日期时间类型在确认后提交，取消不改变已确认值。", "date-picker.trigger.*|calendar.day.*|calendar.range.*|calendar.today.*|popover.*|input.*|focus.ring|motion.fast"]);
})();
