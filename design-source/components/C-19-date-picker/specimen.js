(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var datePickerSpec = H.datePickerSpec;
        return row("使用规则", [
          cell("适用", '<ul class="date-rule-list"><li>选择明确的日期或范围</li><li>需要月历上下文</li><li>需要禁用日期或快捷项</li></ul>'),
          cell("注意", '<ul class="date-rule-list is-note"><li>今天不等于已选择</li><li>范围必须区分起点、经过和终点</li><li>时间选择仅在业务需要精确到时分秒时出现</li></ul>')
        ], "输入值和日历状态必须保持同步") + row("使用场景", [
          cell("表单单日", datePickerSpec({ open: false })),
          cell("查询日期范围", datePickerSpec({ range: true, open: false })),
          cell("带时间的计划", datePickerSpec({ withTime: true, open: false }))
        ], "按业务精度选择单日、范围或日期时间") + row("组成要素", [
          cell("触发器 / 清空 / 导航 / 日期 / 快捷项 / 操作区", '<div class="date-anatomy">' + datePickerSpec({}) + '<ol><li>输入触发器与清空</li><li>日历导航</li><li>星期标题</li><li>日期网格</li><li>快捷项</li><li>确认与取消</li></ol></div>')
        ], "源图编号只用于解释，不进入控件") + row("控件类型", [
          cell("日期", datePickerSpec({})), cell("日期范围", datePickerSpec({ range: true })), cell("日期时间", datePickerSpec({ withTime: true })), cell("日期时间范围", datePickerSpec({ range: true, withTime: true }))
        ], "单日与范围共用日期状态语义") + row("类型总览", [
          cell("Date", datePickerSpec({})), cell("Date Range", datePickerSpec({ range: true })), cell("Week", datePickerSpec({ mode: "week" })), cell("Month", datePickerSpec({ mode: "month" })), cell("Quarter", datePickerSpec({ mode: "quarter" })), cell("Year", datePickerSpec({ mode: "year" }))
        ], "粒度选择器不混用日期网格") + row("单日选择", [
          cell("Default", datePickerSpec({ open: false })), cell("Expanded", datePickerSpec({ open: true }), "is-date-expanded"), cell("Disabled", datePickerSpec({ open: false, disabled: true })), cell("Error", datePickerSpec({ open: false, error: true, value: "请选择日期" }))
        ], "点击日期后更新值；今天使用独立描边标识") + row("日期范围", [
          cell("双月面板", datePickerSpec({ range: true })), cell("范围起止与经过区", datePickerSpec({ range: true, value: "2026-07-08 — 2026-07-18" }))
        ], "范围面板保持左右月份连续，端点和中间区视觉连续") + row("周、月、季度、年", [
          cell("Week", datePickerSpec({ mode: "week" })), cell("Month", datePickerSpec({ mode: "month" })), cell("Quarter", datePickerSpec({ mode: "quarter" })), cell("Year", datePickerSpec({ mode: "year" }))
        ], "按目标粒度展示单元，不用日期网格模拟") + row("日期时间", [
          cell("单日 + 时间", datePickerSpec({ withTime: true })), cell("范围 + 时间", datePickerSpec({ range: true, withTime: true }))
        ], "时间在日期确定后选择，点击确定才提交") + row("通用样式与尺寸", [
          cell("触发器/日期 32px · 单面板 280px", '<div class="date-measure"><span>32 / 280px</span>' + datePickerSpec({}) + "</div>"),
          cell("范围双面板 560px", '<div class="date-measure is-range"><span>560px</span>' + datePickerSpec({ range: true }) + "</div>")
        ], "周标题和日期列严格对齐") + row("交互说明", [
          cell("Click 展开 / 外部点击收起", datePickerSpec({ open: false })),
          cell("方向键移动 / Enter 选择", datePickerSpec({})),
          cell("取消不改变已确认值", datePickerSpec({ withTime: true }))
        ], "Esc 关闭并把焦点还给触发器") + row("系统状态与响应式", [
          cell("Loading", '<div class="date-state"><span class="spinner"></span><strong>Loading</strong></div>'),
          cell("Empty / unavailable", '<div class="date-state">' + icon("event_busy") + '<strong>当前范围无可选日期</strong></div>'),
          cell("窄屏单月分步选择范围", '<div class="date-mobile-rule">桌面双月 → 窄屏单月 + 起止步骤</div>')
        ], "窄屏不压缩双月到不可读，也不删除范围能力");
  }

  D.registerComponent("C-19", { renderSpecimen: renderSpecimen });
})();
