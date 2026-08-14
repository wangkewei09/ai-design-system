(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T12", name: "首页定宽 / 员工工作台", archetype: "bounded-task-portal", primaryTask: "用 8px 间距节奏在固定内容宽度内组织员工快捷入口、待办与业务分组", preview: "bounded-portal", auditStatus: "completed",
    references: ["响应式设计规范 · 首页定宽", "用户提供参考 · 首页定宽 XL—XS", "P-009", "P-013"],
    shell: "顶部导航 + 1136px 定宽内容区",
    variants: ["fixed-1136", "main+rail", "priority-first-mobile"],
    components: ["C-12 Navigation", "C-02/03 Button", "C-32 Avatar", "C-34 Card", "C-49 Alert"],
    regions: ["页面语境", "快捷入口", "待办侧栏", "横幅提示", "全部应用"],
    slots: ["context", "quick-actions", "todo-list", "notice", "application-groups"],
    states: ["default", "loading", "empty", "permission"],
    interactions: ["待办和快捷入口复用现有 Button 与 Tag", "应用组沿用 Card 组件", "S/XS 将待办移到快捷入口之前"],
    responsive: "内容区达到 1136px 后只增加外侧安全边距；S 改为单列卡片；XS 快捷入口由卡片行切换为四列图标入口。",
    constraints: ["中间列宽与 Gutter 固定", "超宽屏不无限拉宽内容", "移动端按优先级重排", "只使用当前组件库"]
  });
})();
