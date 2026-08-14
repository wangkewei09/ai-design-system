(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T4", name: "设置 / 管理后台", archetype: "settings", primaryTask: "查看和修改稳定配置", preview: "settings", auditStatus: "completed",
    references: ["响应式设计规范 · 表单/说明", "P-023", "P-024", "P-031", "P-038", "P-045", "P-049"], shell: "树形侧栏 + 内容区",
    variants: ["open-groups", "identity-detail", "anchored-settings"],
    regions: ["本地导航", "页面标题", "设置分组", "即时开关或编辑入口", "保存区"],
    slots: ["local-nav", "title", "setting-groups", "save-actions"],
    states: ["default", "loading", "read-only", "permission", "unsaved", "success"],
    interactions: ["开关变更进入未保存状态", "保存后反馈成功", "低频配置通过独立编辑入口"],
    responsive: "侧栏收进 Drawer；两列属性回流单列；设置组保持开放表面，不堆叠卡片。",
    constraints: ["高频管理使用表格", "低频设置可用入口卡片", "开关只用于立即生效布尔值"]
  });
})();
