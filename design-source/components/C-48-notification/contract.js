(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-48", "Notification", "反馈系统推送、复杂信息与跨区域异步结果，并允许用户执行后续操作。", "notification", "4px 状态色边|24px 状态图标|标题|正文|操作区|16px 关闭按钮|420px 容器", "information|success|warning|error|without-icon|custom", "420-width|24-padding|24-icon|16-icon-content-gap|16-close-offset|8-content-gap|12-action-gap", "enter|visible|hover|closing|auto-dismiss|persistent", "严格按源图：容器宽 420px、四周内容间距 24px；状态色边固定在左侧，信息/成功/警告/错误依次使用 B500/G500/O500/R500；图标 24×24px 且使用圆形填充图标；标题 16/24 Medium，正文 14/22 Regular，标题、正文和操作区垂直间距 8px；关闭按钮 16×16px，距顶部和右侧各 16px；主次按钮右对齐且间距 12px。通知支持右上和右下定位，距对应视口边缘 16px，保留 inline 嵌入兼容；从右侧滑入 400ms 并轻微回弹，退场淡出并收起高度 300ms（参考 Arco Notification），减少动态效果时立即切换。默认 4 秒自动消失，可选 6 秒、8 秒或持续显示；没有关闭按钮时必须自动消失。Hover / Focus 暂停剩余时间，离开后继续。移除标签能力。", "notification.width.420|notification.padding.24|notification.accent.4|notification.icon.24|notification.close.16|notification.gap.8|notification.action-gap.12|shadow.float|layer.toast|motion.*"]);
})();
