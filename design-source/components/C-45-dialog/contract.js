(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-45", "Dialog", "承载短、聚焦、可中断的任务。", "dialog", "遮罩|容器|语义图标|标题与描述|C-04 关闭按钮|内容组件组合|C-02 操作区", "confirmation|notification|success|warning|error|destructive|form|task|choice|settings|preferences|subscription", "small|medium|large|extra-large", "default|focus|loading|error|destructive", "圆角 8px；宽度 420/600/840/1080px；遮罩 rgba(0,0,0,.55)；标题采用 heading-4 语义字号，关闭按钮采用 C-04 medium 32px/18px 图标且不显示 Tooltip，只保留 aria-label。对话框仅拥有外壳、语义状态、层级、组合布局与滚动；表单、任务、单选、标签页、选择器、开关、头像和按钮必须复用真实子 Renderer。Task 内容使用宽度自适应的内部框；操作区支持 1—3 个横排按钮；仅 body 真实溢出并滚动时显示头尾 1px 分割线；支持关闭按钮、取消、替代、确认、ESC 与遮罩退出；长流程不使用 Dialog。", "dialog.*|mask|shadow.dialog|layer.dialog"]);
})();
