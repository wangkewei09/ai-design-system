(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-45", "Dialog", "承载短、聚焦、可中断的任务。", "dialog", "遮罩|容器|标题|C-04 关闭按钮|内容组件组合|C-02 操作区", "confirmation|form|task|destructive", "small|medium|large|extra-large", "default|focus|loading|error|destructive", "圆角 8px；宽度 420/600/840/1080px；遮罩 rgba(0,0,0,.55)；对话框仅拥有外壳、层级与滚动，内容必须复用既有组件；操作区右对齐；仅内容滚动时显示头尾分割线；支持关闭按钮、取消、确认、ESC 与遮罩退出；长流程不使用 Dialog。", "dialog.*|mask|shadow.dialog|layer.dialog"]);
})();
