(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T10", name: "登录 / 注册", archetype: "authentication", primaryTask: "在最少干扰下完成身份验证或账号创建", preview: "auth", auditStatus: "completed",
    references: ["响应式设计规范 · 登录/注册"], shell: "装饰区 + 固定认证卡片",
    variants: ["image-left", "image-right", "card-only", "mobile-open"],
    regions: ["可选装饰图", "品牌与标题", "认证字段", "主操作", "辅助入口"],
    slots: ["visual", "brand", "title", "fields", "primary-action", "secondary-links"],
    states: ["default", "typing", "validating", "loading", "error", "success"],
    interactions: ["输入与校验复用现有组件", "主操作保持唯一", "辅助入口不抢占验证任务"],
    responsive: "较小断点隐藏装饰图；手机端移除卡片边框和阴影，表单在 16px margin 内开放排布。",
    constraints: ["不在认证卡中堆营销模块", "装饰图不可承载关键说明", "手机端不保留桌面卡片外壳", "使用现有输入与按钮组件"]
  });
})();
