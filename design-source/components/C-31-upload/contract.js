(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-31", "Upload", "通过点击或拖拽提交文件并反馈进度。", "upload", "触发器/拖拽区|文件说明|文件列表|进度|预览|失败操作", "button|drag|picture-card|file-list", "compact|standard", "default|hover|uploading|success|error|disabled", "明确格式与大小限制；上传中可取消；失败可重试；图片支持预览与删除确认。", "upload.*|progress.*|file-list.*|color.status.*"]);
})();
