(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-27", "开关", "在两个互斥状态之间切换，并在点击后立即生效。", "switch", "轨道|滑块|加载图标|标题/描述（外部）", "base", "40x22-medium|28x16-small", "on-normal|on-disabled|on-loading|off-normal|off-disabled|off-loading|hover|focus", "用于开启/关闭、激活/不激活等逻辑二元状态。表单中需搭配稳定的标题或描述，文案只说明开关控制的内容，不随状态变化，也不加入“非”之类反向逻辑。标题、描述、设置行布局与关联字段由调用方在开关外部组合，不属于 C-27 props。单独开关点击后立即生效；若开关影响表单其他字段，应实时显隐或禁用相关内容。大尺寸用于空间宽松或带标题场景，小尺寸用于紧凑列表和短语句。需要用户再次提交或保存确认的设置不使用开关，改用 Checkbox/Radio。", "switch.*|control.height.*|motion.fast|focus.ring|shadow.control|color.action.*"]);
})();
