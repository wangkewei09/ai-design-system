(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-30", "Time Picker", "按业务精度选择时间或时间段。", "time-picker", "输入触发器|时/分/秒列|滚动选项|日期面板|快捷项|日期时间操作区", "time|range|12-hour|24-hour|with-date", "28|32|40", "default|hover|focus|expanded|selected|disabled|error", "视觉严格还原时间选择器源截图：145px 基准输入、72px 独立列、蓝色文本选中态、合并列表勾选、仅当前悬停或聚焦列显示滚动条且选项左右保留 4px 热区间距。交互参照 Arco TimePicker：有值时清空按钮仅在触发器悬停时出现；点击或方向键展开，列内以鼠标滚轮、可拖动滚动条或键盘选择，并同步选中值和可见位置；范围分隔符与两端触发器垂直居中。操作区只属于同时包含日期与时间的 with-date；with-date 支持分钟或秒级精度，启用操作区后同时渲染 Current Time、Cancel 和 Done，关闭后不渲染底部操作栏；纯时间、12/24 小时制和时间范围不渲染也不接受操作区配置。外部点击和 Escape 管理草稿与已确认值；日期＋时间支持分别调用与合并面板，禁用项可见但不可选。", "time-picker.*|date-picker.*|calendar.*|input.*|menu.*|popover.*|focus.ring|motion.fast"]);
})();
