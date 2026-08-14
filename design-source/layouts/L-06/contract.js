(function registerLayoutContract() {
  "use strict";
  var D = window.B2BDesignSource;
  D.layoutContractConfigs = D.layoutContractConfigs || [];
  D.layoutContractConfigs.push({
    id: "L-06", name: "顶部、侧边与组合导航", preview: "navigation", sources: ["L-06", "C-12"], confidence: "verified", auditStatus: "completed",
    purpose: "把顶部导航、侧边导航和组合导航映射到桌面、平板与手机，而不是等比缩小导航。",
    regions: ["Global navigation", "Secondary navigation", "Content grid"],
    anatomy: ["Top navigation", "Side navigation", "Combined navigation", "Drawer entry", "Content grid", "Fixed anchor region"],
    states: ["expanded", "semi-collapsed", "hidden", "drawer"],
    behavior: ["顶部导航按优先级缩减", "侧栏在 S 半收起", "XS 通过 Drawer 或全屏逐级导航进入"],
    responsive: "M/L 展开；S 收起次级导航；XS 隐藏固定导航并映射为移动入口。",
    sourceNotes: "示例直接复用现有 C-12 Navigation Menu 的结构和交互；内容栅格不包含固定侧栏和固定锚点宽度。",
    rules: ["固定导航不计入内容 Grid", "内容栅格宽度 = viewport − 左固定区 − 右固定区", "固定区域显示或隐藏时重新计算内容容器，不改变栅格列规则", "不把二三级导航压成不可读窄列", "折叠后仍保留可访问名称", "移动端保持层级路径"]
  });
})();
