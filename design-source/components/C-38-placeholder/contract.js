(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-38", "Placeholder", "在资源缺失或加载失败时维持局部容器结构。", "placeholder", "占位背景|图标|尺寸|可访问说明", "default|failure|custom", "24|36|48|64", "default|failure|custom", "仅用于局部资源占位；加载骨架属于 C-47 Loading，不得通过 Placeholder 伪装。", "placeholder.*|color.bg.*|radius.*"]);
})();
