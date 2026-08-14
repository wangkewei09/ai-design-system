(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-08", "Dropdown Menu", "展示一组即时命令或轻量选择。", "menu", "触发区域|菜单容器|菜单项|图标或辅助文本（可选）|分组分隔线（可选）|子菜单箭头（可选）", "基础下拉菜单|级联菜单|辅助标题|分组|动态菜单|复杂信息菜单项|上下文菜单", "mini 24px|small 28px|medium 32px（默认）|large 36px|xlarge 40px", "default|hover|active|selected|disabled|loading|expanded|submenu-expanded", "触发区与菜单间距 4px；所有菜单面板四周 padding 固定为 4px，使用与 C-06 canonical 菜单一致的背景、1px 边框、圆角和 float 投影，动画不裁切投影；mini/small/medium/large/xlarge 触发器高度严格为 24/28/32/36/40px，菜单项高度、字号、图标、辅助信息和级联箭头递归同比缩放；最小宽度 55px，宽度按内容自适应且最大不超过 420px；最大高度 480px，超出后容器内滚动；分隔线与上下选项间距各 4px；图标、禁用和辅助信息为可独立组合的 caller-owned item 能力，复杂信息变体要求 description 但不要求 icon；禁用项不可鼠标或键盘激活，键盘导航必须跳过；级联菜单 hover 使用灰色背景和黑色文字，不与 selected 语义混淆；父级与子级菜单优先向右且顶部对齐，空间不足时向左翻转或在视口 8px 安全边界内约束；Hover 触发在 pointer 进入后立即展开，不使用 300ms 延迟；Click 与 contextmenu 路径均支持选择、外部点击、Escape、焦点恢复和同步 ARIA；级联菜单使用 ArrowRight 打开并进入子菜单，ArrowLeft 关闭并把焦点退回父项。", "menu.*|space.1|space.2|space.3|border.surface|radius.surface|shadow.float|layer.popover|motion.fast|motion.base"]);
})();
