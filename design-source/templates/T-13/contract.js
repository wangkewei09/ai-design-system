(function registerTemplateContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.templateContractConfigs = D.templateContractConfigs || [];
  D.templateContractConfigs.push({
    id: "T13", name: "排版层级 / 信息详情", archetype: "typographic-information", primaryTask: "用既有字阶、段落宽度和区块节奏呈现复杂信息", preview: "typography", auditStatus: "completed",
    references: ["响应式设计规范 · 字体与说明页", "用户提供参考 · 排版与间距", "P-018", "P-019", "P-035"],
    shell: "受控阅读宽度 + 辅助信息栏",
    variants: ["article+facts", "description-sections", "single-column-reading"],
    components: ["C-12 Navigation", "C-41 Tabs", "C-42 Tag", "C-32 Avatar", "C-49 Alert", "C-02/03 Button"],
    regions: ["标题与状态", "摘要", "信息属性", "正文分节", "相关操作"],
    slots: ["title", "status", "summary", "facts", "body", "actions"],
    states: ["default", "loading", "read-only", "permission"],
    interactions: ["Tabs 保持信息上下文", "Tag 表达状态而非装饰", "文本操作复用现有文字按钮"],
    responsive: "桌面端正文与事实栏 8+4；S/XS 事实栏前置并改为单列，标题、正文和说明按现有字阶缩放。",
    constraints: ["正文行长受控", "标签、正文、辅助文字不得争抢层级", "不临时创造字号", "只使用当前组件库"]
  });
})();
