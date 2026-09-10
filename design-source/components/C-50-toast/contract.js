(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-50", "Toast", "短暂反馈已完成的即时操作。", "toast", "状态图标|短文本|操作（可选）|关闭（可选）", "information|success|warning|error|loading", "single-line|two-line", "enter|visible|hover|closing", "单行高40px，两行模式高60px；图标、文字、操作与关闭对齐首行，操作数量不改变高度。位置支持行内及页面顶部居中、右上、底部居中、右下；提示在当前页面定位，同位置提示依次排列。默认自动消失，Hover或键盘焦点暂停；不可承载必须阅读的信息或复杂决定。", "toast.*|shadow.float|layer.toast|motion.*"]);
})();
