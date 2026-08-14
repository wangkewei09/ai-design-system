(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-48", "Notification", "反馈系统推送、复杂信息与跨区域异步结果，并允许用户执行后续操作。", "notification", "4px 状态色边|24px 状态图标|标题|正文|操作区|16px 关闭按钮|420px 容器", "information|success|warning|error|without-icon|custom", "420-width|24-padding|24-icon|16-icon-content-gap|16-close-offset|8-content-gap|12-action-gap", "enter|visible|hover|closing|auto-dismiss|persistent", "严格按源图：容器宽 420px、四周内容间距 24px；状态色边固定在左侧，信息/成功/警告/错误依次使用 B500/G500/O500/R500；图标 24×24px 且使用圆形填充图标；标题 16/24 Medium，正文 14/22 Regular，标题、正文和操作区垂直间距 8px；关闭按钮 16×16px，距顶部和右侧各 16px；主次按钮右对齐且间距 12px。通知通常固定在页面右上角，距顶部和右侧 16px，从右侧滑入，默认 4 秒后消失；需确认或交互的通知保持展示直到用户关闭。", "notification.width.420|notification.padding.24|notification.accent.4|notification.icon.24|notification.close.16|notification.gap.8|notification.action-gap.12|shadow.float|layer.toast|motion.*"]);
})();
