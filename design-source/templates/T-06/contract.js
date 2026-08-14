(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T6", name: "能力介绍 / 首次引导", archetype: "capability-intro", primaryTask: "理解能力并进入真实开通或配置任务", preview: "intro", auditStatus: "completed",
    references: ["响应式设计规范 · 固定宽页面", "P-021", "P-025", "P-028", "P-032", "P-039"], shell: "轻导航 + 受控内容宽度",
    variants: ["illustrated", "content-first"],
    regions: ["能力说明", "功能亮点", "场景或示例", "开通或配置动作"],
    slots: ["title", "description", "visual", "features", "primary-action"],
    states: ["default", "permission", "unavailable"],
    interactions: ["主操作进入真实配置流程", "次要入口查看适用条件", "滚动章节保持开放布局"],
    responsive: "图文交错内容改为单列，动作保持可见。",
    constraints: ["只用于首次使用和能力介绍", "营销视觉不渗入操作页", "不复制参考品牌宣传内容"]
  });
})();
