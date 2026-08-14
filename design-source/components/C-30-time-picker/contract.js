(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-30", "Time Picker", "按业务精度选择时间或时间段。", "time-picker", "输入触发器|时/分/秒列|滚动选项|日期面板|快捷项|操作区", "time|range|12-hour|24-hour|with-date", "28|32|40", "default|hover|focus|expanded|selected|disabled|error", "视觉严格还原时间选择器源截图：145px 基准输入、72px 独立列、蓝色文本选中态、合并列表勾选、仅当前悬停或聚焦列显示滚动条且选项左右保留 4px 热区间距。交互参照 Arco TimePicker：有值时清空按钮仅在触发器悬停或聚焦后出现；点击或方向键展开，列内滚动选择，当前时间、清除、确认、取消、外部点击和 Escape 均管理草稿与已确认值；日期＋时间支持分别调用与合并面板，禁用项可见但不可选。", "time-picker.*|date-picker.*|calendar.*|input.*|menu.*|popover.*|focus.ring|motion.fast"]);
})();
