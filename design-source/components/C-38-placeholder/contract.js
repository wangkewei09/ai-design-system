(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-38", "Placeholder", "在资源缺失或加载失败时维持局部容器结构。", "placeholder", "占位背景|图标|尺寸|可访问说明", "default|failure|custom", "24|36|48|64", "default|failure|custom", "仅用于局部资源占位；默认固定灰色实心 image，加载失败固定灰色实心 broken_image 且背景透明。仅 custom 可选择其他图标，并沿用中性灰色及常规占位背景，不随品牌主题色变色。加载骨架属于 C-47 Loading，不得通过 Placeholder 伪装。", "placeholder.*|color.bg.*|radius.*"]);
})();
