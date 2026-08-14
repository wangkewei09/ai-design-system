(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var progressLine = H.progressLine;
    var progressCircle = H.progressCircle;
        return row("使用规则", [
          cell("告知模块过程状态", '<div class="progress-context-card"><strong>应用更新</strong>' + progressLine({ value: 50 }) + "</div>"),
          cell("传达状态并指示可用操作", '<div class="progress-context-card"><strong>文件传输</strong>' + progressLine({ value: 75 }) + button("取消", "is-text") + "</div>"),
          cell("可确定 · 0–100%", progressLine({ value: 62 })),
          cell("不可确定 · 固定轨道移动", progressLine({ valueLabel: false, indeterminate: true }))
        ]) + row("组成要素", [
          cell("1 · 指示器", progressLine({ value: 50, valueLabel: false })),
          cell("2 · 轨道", progressLine({ value: 0, valueLabel: false })),
          cell("3 · 进度值（可选）", progressLine({ value: 75 }))
        ]) + row("控件类型 · 类型总览", [
          cell("1 · 线性进度条", progressLine({ value: 50 })),
          cell("2 · 圆形进度条", progressCircle({ value: 75 }))
        ]) + row("线性进度条 · 使用场景", [
          cell("版本升级", '<div class="progress-file-card">' + icon("system_update") + '<span><strong>Version update</strong>' + progressLine({ value: 50 }) + "</span></div>"),
          cell("上传文件卡片", '<div class="progress-file-card">' + icon("picture_as_pdf") + '<span><strong>Douyin and the Central Ac.pdf</strong>' + progressLine({ value: 68 }) + "</span></div>"),
          cell("下载文件卡片", '<div class="progress-file-card">' + icon("download") + '<span><strong>Downloading file</strong>' + progressLine({ value: 32 }) + "</span></div>")
        ]) + row("线性进度条 · 通用样式规则", [
          cell("高度 · 4px", '<div class="progress-measure-demo"><span>4px</span>' + progressLine({ value: 50 }) + "</div>"),
          cell("百分比间距 · 12px", progressLine({ value: 50 })),
          cell("圆角 · 2px", progressLine({ value: 50, valueLabel: false })),
          cell("长度 · 模块内自由控制", '<div class="progress-width-demo"><span>120px' + progressLine({ value: 50 }) + '</span><span>240px' + progressLine({ value: 50 }) + "</span></div>"),
          cell("特殊高度 · 遵循 4N", '<div class="progress-height-demo">' + progressLine({ value: 50, valueLabel: false }) + progressLine({ value: 50, valueLabel: false }) + "</div>")
        ]) + row("线性进度条 · 状态说明", [
          cell("Not started · N300", progressLine({ value: 0, state: "not-started" })),
          cell("Progress · B500", progressLine({ value: 50, state: "progress" })),
          cell("Success · G500", progressLine({ value: 100, state: "success", icon: "check_circle" })),
          cell("Error · R500", progressLine({ value: 42, state: "error", icon: "error" }))
        ], "成功和失败的反馈说明根据业务场景定义") + row("圆形进度条 · 使用场景", [
          cell("上传文件", '<div class="progress-mini-row"><span>Uploading</span>' + progressCircle({ value: 75 }) + "</div>"),
          cell("下载文件", '<div class="progress-mini-row">' + icon("download") + '<span>Shenzhen R & D Center</span>' + progressCircle({ value: 75 }) + "</div>"),
          cell("发送聊天气泡", '<div class="progress-chat-demo"><span>Message sending</span>' + progressCircle({ value: 42 }) + "</div>")
        ], "小号圈型进度适合小面积区域") + row("圆形进度条 · 通用样式规则", [
          cell("加载尺寸 · 16 × 16px", progressCircle({ value: 75 })),
          cell("加载与百分比间距 · 8px", progressCircle({ value: 75 })),
          cell("百分比 · 12px", progressCircle({ value: 75 })),
          cell("进度值左侧 · 默认", progressCircle({ value: 75 })),
          cell("进度值右侧", progressCircle({ value: 75, valueSide: "right" }))
        ]) + row("圆形进度条 · 状态说明", [
          cell("Not started · N300", progressCircle({ value: 0, state: "not-started" })),
          cell("Progress · B500", progressCircle({ value: 50, state: "progress" })),
          cell("Success · G500", progressCircle({ value: 100, state: "success" })),
          cell("Error · R500", progressCircle({ value: 42, state: "error" }))
        ]) + row("动画演示", [
          cell("点击开始 · 真实进度值", '<div class="progress-interaction-demo"><button class="b2b-button is-primary" type="button" data-progress-start>开始上传</button><div data-progress-live>' + progressLine({ value: 0 }) + "</div></div>"),
          cell("不可确定 · 循环移动", progressLine({ valueLabel: false, indeterminate: true }))
        ], "确定任务必须显示真实百分比，不得使用与实际进度无关的装饰动画");
  }

  D.registerComponent("C-51", { renderSpecimen: renderSpecimen });
})();
