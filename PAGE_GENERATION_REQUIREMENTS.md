# 基于现有规范的页面生成合同

## 1. 目标

页面生成应同时满足：

- 截图中的可见内容、区域拓扑、层级、顺序、数量和默认状态不被擅自改变。
- 页面视觉、组件结构和交互来自当前 Layout、Template、Token 与 Component Renderer。
- 规范没有覆盖的业务内容只做最小页面级补充。
- 所有组件选择、参数和验收结论均可追溯，不得以“看起来接近”代替证据。

本文中“必须”“禁止”为硬性要求；“应当”为默认要求；“可以”为允许项。

## 2. 先确定任务模式

编码前必须声明任务模式，避免把完整页面流程强加给局部任务。

### 2.1 完整页面

适用于截图展示了完整页面框架的任务。

- 必须选择与截图区域拓扑兼容的 Layout。
- 只有内容区存在明确任务骨架时才选择 Template。
- Template 不得改变 Layout、增加截图中不存在的区域或补齐可选内容。

### 2.2 页面片段

适用于只生成导航、弹窗、表格区、工具栏、表单区或其他局部区域的任务。

- 允许记录 `Layout: fragment`。
- 允许记录 `Template: none`。
- 不得为了满足 Layout/Template 流程而增加截图或用户范围之外的页面壳、标题、卡片、空状态或说明。

### 2.3 组件库修改

适用于修改 contract、Renderer、styles、interaction、runtime 或组件展示页的任务。

- 必须读取目标组件的完整 contract、styles、Renderer、DOM/helper、interaction、specimen 和 runtime schema。
- 必须执行组件库级验收，覆盖全部合法变体、状态和交互。
- 不得用业务页面补丁代替组件库修复。

## 3. 再确定保真模式

### 3.1 设计系统模式（默认）

- 截图决定可见内容、区域拓扑、相对关系、密度和当前视口目标。
- 规范决定组件内部视觉、标准尺寸、状态、动效、交互和无障碍行为。
- 截图中的品牌色与当前主题冲突时使用规范主题，并在交付中说明差异。

### 3.2 像素参考模式

只有用户明确要求像素级复刻原产品主题时启用。

- 仍优先使用已有合法主题和组件变体。
- 当前规范无法表达的主题或变体必须报告为规范缺口。
- 未经授权不得在页面 CSS 中改造组件内部颜色、尺寸、圆角、阴影或状态。

### 3.3 截图测量值

- 截图像素可以作为当前视口的目标测量证据。
- 页面区域尺寸应在 Layout 允许范围内尽量接近截图目标。
- 组件内部尺寸必须由 Renderer/contract 决定。
- 单张截图的数值不得被写成所有页面通用的固定 Token。

## 4. 权威来源

同一问题存在多个来源时按以下顺序处理：

1. 用户当前任务的明确要求。
2. Renderer 的 `describe().api`、`sourceAuthority`、真实输出与 `validate()`。
3. 当前 Component contract、Token、Layout 和 Template 源码。
4. 截图证据。
5. specimen、历史页面和回归案例。

### 4.1 生产调用权威

- `describe().api.props` 是 Renderer 唯一可调用参数集合。
- `describe().contract` 用于理解用途、合法变体和规则，不用于猜测 props。
- `sourceAuthority` 用于在 API、contract 或输出冲突时定位当前源码。
- specimen 只用于文档展示与覆盖检查，不是生产 DOM、参数或业务默认值来源。
- 历史回归案例只决定要增加哪些测试，不得覆盖当前 Renderer、contract 或 Token。

### 4.2 何时读取原始组件源码

普通页面生成先读取组件选择指南、manifest/catalog 和目标 Renderer 的 `describe()`。仅在以下情况继续读取目标组件原始源码：

- `describe()` 无法支持必要判断。
- `validate()` 失败。
- Renderer 输出与 contract 或页面测量结果冲突。
- 用户要求修改组件库本身。

不得为了“保险”通读所有候选组件的 specimen 和 CSS；这会把演示状态、兼容样式和旧证据混入生产判断。

## 5. 页面生成流程

### 5.1 冻结可见内容

实现前记录：

- 可见区域及其上下、左右和嵌套关系。
- 所有可见文字、数字、选项、列表项、数据和操作入口。
- 内容顺序、分组、层级、数量和默认状态。
- 用户明确要求省略或留空的区域。

内容冻结后不得擅自增加、删除、改写或用假数据补齐。可以增加不可见的语义标签和 `aria-label`。

### 5.2 选择 Layout 与 Template

- 完整页面按区域拓扑选择 Layout，不得按业务名称猜 Layout。
- 页面片段不得强制选择完整 Layout。
- Template 只定义内容区任务骨架，不负责顶栏、侧栏和页面壳。
- Template 中截图不存在或用户明确省略的可选区域必须省略。
- 没有匹配 Template 时使用 `Template: none`，不得为通过流程创造近似模板。

### 5.3 选择 Component

按照 `design-source/components/COMPONENT_SELECTION_GUIDE.md`：

1. 先按用途、行为和 anatomy 判断组件类别。
2. 再通过 manifest/catalog 确定 ID 与 API 名。
3. 调用目标 Renderer 的 `describe()`。
4. 只选择 `api.props` 声明的变体与组合能力。

所有生产 Component API 还必须遵守 `design-source/components/COMPONENT_API_STANDARD.md`。页面生成器必须检查 `describe().protocolVersion`、`describe().conformance` 和 `describe().ai`，不得调用未通过协议一致性检查的 Renderer。

使用 C-02—C-07 按钮类组件前，还必须读取 `design-source/components/BUTTON_COMPONENT_API_STANDARD.md` 并调用 `B2B.describeComponentFamily("button")` 完成组件类型判断。家族描述只用于选型，单组件 `describe().api.props` 仍是参数唯一权威；不同按钮组件的参数不得混用。

不得只根据中文名称、外观相似或历史页面类名选组件。

### 5.4 确定实现边界

每个元素归入以下一类：

1. **直接复用**：由一个 Renderer 完整创建。
2. **页面组合**：页面只安排 Renderer 之间的布局和业务关系。
3. **规范缺口**：当前 API 无法表达，只做用户授权的最小处理并报告。

Renderer 内部依赖组件属于父组件 anatomy，不重复计为页面独立实例。只有父 API 明确暴露 slot/Node 参数时，页面才可以传入子组件实例。

## 6. 实现要求

### 6.1 HTML 与输出

- 用户要求纯 HTML/CSS/JavaScript 时，输出必须无需构建即可运行。
- `index.html` 必须为非空白入口；多页面共用入口时提供明确 hash 路由和默认页。
- CSS、JavaScript 和规范资源使用可正确解析的本地相对路径。
- 输出目录位于规范目录之外；不得写入 `Ai生成页面规范/generated/`。
- 不得把截图整体作为背景图或用图片模拟控件和文字。

### 6.2 Component Renderer

页面使用 C-02 至 C-52 时必须：

```js
await window.B2B.loadComponents(["C-xx"]);
const definition = window.B2B.components.example.describe();
const instance = window.B2B.components.example.create(props);
instance.mount(target);
await instance.ready;
const audit = instance.validate();
if (!audit.valid) throw new Error(audit.errors.join(", "));
```

默认推荐使用等价且会自动失败清理的安全入口：

```js
const definition = await window.B2B.describeComponent("C-xx");
if (!definition.conformance.valid) throw new Error(definition.conformance.errors.join(", "));

const result = await window.B2B.renderComponent({
  component: "C-xx",
  props
}, target);
```

- C-01 仅为概览，不提供生产 Renderer。
- `renderComponent()` 必须完成 load、协议检查、严格参数检查、create、mount、ready 和 validate；任一步失败都不得交付。
- 页面不得自行排列 runtime、styles、interaction 或 Renderer 脚本。
- 页面不得复制 specimen HTML、解析 Renderer 输出后重组 DOM，或手写同名原生控件。
- 业务内容必须通过 API 明确传入；不得依赖变体 preset 的演示文案或演示数据。

### 6.3 CSS 边界

页面 CSS 可以控制：

- 页面壳 Grid/Flex、区域组合和滚动容器。
- 页面安全边距、内容容器和组件之间的外部间距。
- 页面级对齐、换行和规范未覆盖的业务内容。
- Renderer 明确暴露的页面级 CSS 变量。

页面 CSS 禁止控制：

- 组件内部高度、行高、padding、字体、颜色、边框、圆角和阴影。
- 组件内部图标、徽标、指示器、弹层结构和状态视觉。
- 未在 contract/API 中声明的尺寸或状态变体。
- 通过隐藏内容、缩小字体或压缩内部间距解决错误 Layout。

Renderer Loader 负责加载 Token、基础样式、共享依赖和组件 CSS。页面不得复制旧组件 CSS，也不得补载遗漏的共享 CSS；依赖缺失属于 Renderer/runtime 缺陷。

### 6.4 交互边界

- Renderer 负责内部鼠标、键盘、焦点、ARIA、展开、选择、关闭和动效。
- 页面业务只监听 Renderer 声明的 `b2b:*` 事件。
- 页面不得对 Renderer 内部节点重复绑定等价交互。
- interaction 或共享依赖加载失败时必须失败并报告，不允许在页面中手动复现作为降级。
- 没有后端时可以保留前端状态演示，但不得伪造成功数据或新增提示文案。

## 7. 尺寸与响应式

- Layout 决定页面区域和导航容器的允许范围。
- Component contract/Renderer 决定组件内部尺寸和合法变体。
- 页面区域目标值可以来自截图测量，但最终值必须落在 Layout 与 Component 的有效交集内。
- 页面壳轨道和组件外部容器必须使用同一计算结果。
- 空间不足时只使用规范声明的省略、更多、滚动、收起或 Drawer 能力，不得发明 compact/dense/mini 变体。
- 只有真实实现了响应式行为时才需要验证窄屏；不得为了满足清单额外添加截图中不存在的响应式结构。

## 8. 验收分级

详细矩阵见 `VALIDATION_LEVELS.md`。

### 8.1 页面级验收（页面生成默认）

- 每个实例：检查挂载、`ready`、`validate()`、可见内容、关键计算样式、默认状态和实例独立性。
- 每种实际使用的“组件 + 变体 + 关键状态”：执行一套完整适用交互矩阵，包括鼠标、键盘、焦点和 ARIA。
- 完全相同的重复实例无需重复整套键盘矩阵，但每个实例仍必须验证可操作、状态独立且不会影响错误目标。
- 检查入口、资源、控制台、横向溢出和与目标截图的区域级视觉对照。

### 8.2 组件库级验收

修改组件库时必须覆盖目标组件全部合法变体、尺寸、状态、交互组合、键盘、焦点、ARIA、控制台、隔离加载和视觉结果。

### 8.3 快速回归验收

仅适用于用户明确要求的小范围页面修正，且组件库和 Renderer 未变化：

- 检查受影响实例和同类页面实例。
- 重跑相关交互、控制台和视觉区域。
- 不得用快速回归验收签署组件库修改。

## 9. 停止条件

出现以下情况时停止相关实现或不得声明完成：

- 当前任务范围或关键截图内容无法确定，合理假设会改变结果。
- 完整页面没有兼容 Layout，且用户未授权最小推导；页面片段不因此停止。
- Renderer API 无法表达截图所需结构或状态。
- Renderer、contract、Token 或 sourceAuthority 存在无法解释的冲突。
- 组件依赖、interaction 或 CSS 加载失败。
- 需要覆盖组件内部契约才能接近截图。
- 任一实例 `ready` 失败或 `validate().valid !== true`。
- 浏览器控制台存在页面自身错误，或关键交互、焦点、ARIA、内容、尺寸、资源、溢出验证失败。

停止时说明冲突对象、源码证据、截图证据、可选方案和需要用户决定的内容。不得静默回退为手写近似实现。

## 10. 交付报告

最终答复简要包含：

- 任务模式和保真模式。
- 使用的 Layout/Template，页面片段可写 `fragment/none`。
- 使用的组件编号、API、变体和关键状态。
- 页面级补充与规范缺口。
- 每个实例的 `ready`/`validate()` 结果，以及按验收级别执行的样式、交互、焦点、ARIA、控制台和视觉结果。
- 未验证项必须明确标注，存在关键失败时不得声称完成。
- 输出目录，并确认未写入规范目录。

## 11. 执行速查

```text
任务模式明确？                         否 -> 先确定 full-page / fragment / component-library
保真模式明确？                         否 -> 默认 design-system
可见内容和省略范围冻结？               否 -> 不编码
组件通过用途/行为/anatomy 判断？        否 -> 查选择指南
已读取 describe().api？                否 -> 不 create
是否只传 api.props 声明参数？           否 -> 删除猜测参数
是否使用 Renderer 原始输出？            否 -> 撤销手写或重组 DOM
页面 CSS 是否改了组件内部契约？         是 -> 撤销
交互是否由页面重复实现？                是 -> 撤销并检查 Renderer
每个实例 ready/validate 通过？           否 -> 不得交付
目标级别的浏览器验收完成？              否 -> 不得宣称通过
```
