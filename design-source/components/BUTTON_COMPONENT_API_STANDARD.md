# Button Family Production API 1.0

## 1. 范围

按钮家族只包含 C-02—C-07。它们共享 Component API Protocol、生命周期、严格参数校验和事件基础字段，但不共享一套可互换的 props。

| 组件 | `kind` | 选择条件 | 尺寸 | 核心能力 |
| --- | --- | --- | --- | --- |
| C-02 `basicButton` | `basic` | 立即动作与优先级 | mini/small/medium/large/xlarge → 24/28/32/36/40 | 主、次、危险、加载、Long |
| C-03 `textButton` | `text` | 低优先级动作或链接 | 内容驱动 | 文字按钮、按钮链接、URL 链接；图文间距 4px，普通图标前置、箭头后置，Link 无图标 |
| C-04 `iconButton` | `icon` | 空间受限且图标含义明确 | 24/28/32/36/40 | 图标、组合、菜单触发、Tooltip |
| C-05 `roundedButton` | `rounded` | 营销或强引导点位 | mini/small/medium/large/xlarge → 24/28/32/36/40 | 全圆角主按钮、蓝色描边次按钮、灰色描边白底次按钮 |
| C-06 `menuButton` | `menu` | 固定主动作加相关低频动作 | 24/28/32/36/40 | 分裂按钮、菜单按钮、溢出菜单 |
| C-07 `floatingButton` | `floating` | 固定于视口/模块边缘的快捷动作 | 36/40/48 | 高程、Tooltip、菜单、徽标 |

C-01 是选择与组合规则概述，不是生产 Renderer，不能传给 `renderComponent()`。

## 2. 统一外层

所有按钮组件统一通过：

```js
const family = await B2B.describeComponentFamily("button");
const definition = await B2B.describeComponent("C-02");
const rendered = await B2B.renderComponent({
  component: "C-02",
  props: { label: "提交", variant: "primary", size: "medium", width: "default" }
}, target);
```

家族描述只用于选择组件。组件描述中的 `api.props` 才是该组件唯一参数白名单；不得把 C-02 的 `loading`、C-03 的 `href`、C-06 的 `open` 或 C-07 的 `badge` 互相传递；C-04 的选中仅属于 `icon group` 的 `items[].selected`，不是顶层状态。

## 3. 统一事件基础字段

C-02—C-07 的每个公开 `b2b:*` 事件都至少返回：

```js
{
  protocolVersion: "1.0.0",
  family: "button",
  componentId: "C-xx",
  action: "activate | primary | open | close | select"
}
```

组件再附加 `label`、`variant`、`size`、`appearance`、`tone`、`index`、`item`、`expanded`、`source` 等自身字段。业务层根据事件名和 `componentId/action` 处理，不读取内部 DOM 或 class。

## 4. 尺寸契约

- 除 C-02/C-05 外，`size` 表示控件真实像素高度/热区，不是 `small/medium/large` 别名。
- C-02 的 `size` 使用 `mini/small/medium/large/xlarge → 24/28/32/36/40px`，默认 `medium`；`width` 只接受 `default/long`，`long` 是 `width:100%;min-width:0`。旧 numeric size、48px 与 `block` 均在 create/update 前拒绝。
- C-05 的 `size` 使用 `mini/small/medium/large/xlarge → 24/28/32/36/40px`，默认 `medium`。`width` 只接受 `default/long`；`long` 是 `width:100%;min-width:0`。图标只允许 `none`、前置非方向性功能图标或后置固定 `chevron_right`。
- C-04 使用 mini/small/medium/large/xlarge 五档语义，对应真实控件尺寸 24/28/32/36/40px（默认 medium=32px）与图标视觉尺寸 14/16/18/20/22px；公开 `size` 仍传真实 number 像素值，图标尺寸由 Renderer/CSS 派生，不开放第二个可冲突的 `iconSize` prop。
- C-06 分裂按钮的菜单触发热区在各尺寸下保持正方形，宽度等于控件高度。
- C-06 尺寸名称依次为 mini=24px、small=28px、medium=32px（默认）、large=36px、xlarge=40px；旧 48px 与数值以外别名均拒绝。
- C-06 菜单面板必须有 surface 背景、1px surface 边框、surface 圆角与 float 阴影；动效只能过渡透明度和位移/缩放，不得用会裁切阴影的 `clip-path`。
- 调用方 CSS 只能安排按钮组方向、对齐、gap 和外部位置，不得覆盖内部高度、padding、图标、边框、圆角、阴影或状态。

## 5. AI 选择与失败规则

AI 必须按 `purpose → anatomy → interaction → variant → size → state` 选择：

1. 先调用 `describeComponentFamily("button")` 缩小到正确组件。
2. 再调用 `describeComponent(id)` 读取 `selection/capabilities/metrics` 与 `api.props`。
3. 只使用 `renderComponent()` 创建并等待 `ready`、`validate()`。
4. 只监听公开事件，不复制 specimen，不重写内部交互。
5. API 无法表达需求时报告规范缺口；禁止换成相似按钮或静默手写。

以下均应在渲染前明确失败：未知组件、未知 prop、非法枚举、跨组件 prop、Renderer 样式依赖与 `styleSource` 不一致、variant/preset/contract 不一致。

## 6. 浏览器验收矩阵

每个按钮组件的全部合法变体和尺寸都必须在真实浏览器中验证：

- root anatomy、文本/图标/菜单/panel 完整。
- 实际高度、图标尺寸、颜色、边框、圆角、投影和单行标签符合 `metrics` 与源码。
- Hover、Pressed、Focus-visible、Disabled、Loading、Selected、Expanded 中适用状态有效。
- Enter/Space、Escape、方向键、Home/End 中声明的键盘行为有效。
- 事件含统一基础字段和组件专属字段；disabled/loading 不误发激活事件。
- ARIA、焦点返回、外部点击关闭、控制台与横向溢出通过。

协议审计通过只证明 API 结构一致；上述浏览器矩阵通过后，才能声明样式与交互还原完成。
