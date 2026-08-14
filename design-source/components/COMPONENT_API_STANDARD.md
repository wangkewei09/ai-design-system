# Component API Protocol 1.0

按钮类 C-02—C-07 还必须遵守同目录的 `BUTTON_COMPONENT_API_STANDARD.md`。该文件规定按钮家族的选择矩阵、统一事件基础字段、尺寸派生关系和浏览器验收矩阵。

## 1. 目的

本协议规定组件库如何生成生产 Component API，以及页面生成 AI 如何调用该 API。

目标不是让 AI 复刻组件 DOM/CSS，而是让 AI 只负责：

1. 根据用途选择组件。
2. 从公开参数白名单中选择合法参数。
3. 提供真实业务内容。
4. 安排组件之间的外部布局。
5. 监听组件公开事件。

Renderer 必须完整负责组件的 DOM anatomy、Token/CSS、状态、动效、鼠标与键盘交互、焦点、ARIA 和内部依赖。任何无法由 API 表达的需求都属于规范缺口，不允许静默手写近似实现。

## 2. 权威文件与生成链路

每个生产组件由以下六类来源组成：

1. `contract.js`：用途、anatomy、合法 variant/size/state 和使用规则。
2. `runtime/api-schema.js`：唯一公开参数、类型、枚举、默认值、事件、键盘和源码依赖。
3. `runtime/presets.js`：每个 contract variant 的可执行默认 props；只用于证明变体可执行。
4. `renderer.js`：创建真实 DOM、绑定交互并返回实例。
5. `styles.css` 与共享样式：组件内部视觉的唯一实现。
6. `runtime/core.js` / `loader.js`：参数校验、依赖加载、协议校验和安全调用入口。

权威顺序为：

```text
用户明确要求
→ describe().api + Renderer 实际输出 + validate()
→ contract / Token / styles / interaction
→ 截图
→ specimen（仅展示和覆盖测试）
```

`specimen.js` 不属于生产 API，不得复制到业务页面。

## 3. 每个 Renderer 的强制定义

每个 C-02—C-51 Renderer 必须注册：

```js
runtime.define({
  id: "C-xx",
  name: "apiName",
  styles: ["组件所需 CSS"],
  contract,
  api,
  create(props) {
    // 返回 runtime.createInstance(...) 创建的实例
  }
});
```

注册时运行时强制检查：

- `id`、API `name`、contract、schema 一一对应。
- `additionalProperties === false`。
- 每个 prop 均声明 `type`，默认值符合类型和枚举。
- `variant.values`、`contract.variants`、preset keys 逐名称一致。
- `variant.default` 与 preset `defaultVariant` 一致。
- 事件只能使用 `b2b:*` 命名空间。
- `keyboard`、`domSource`、`styleSource`、`interactionSource` 完整存在。
- Renderer root 的 `data-component-reference` 和 `data-component-renderer` 必须与定义完全一致。

任一检查失败，组件注册直接抛错，不允许继续生成近似组件。

## 4. 统一的 `describe()` 结构

所有组件必须通过 `describe()` 返回以下公共结构：

```js
{
  protocolVersion: "1.0.0",
  id: "C-02",
  name: "basicButton",
  contract: { purpose, anatomy, variants, sizes, states, rules, tokens },
  api: {
    additionalProperties: false,
    props: {},
    events: [],
    keyboard: [],
    domSource: ".../renderer.js",
    styleSource: [".../styles.css"],
    interactionSource: ".../renderer.js"
  },
  ai: {
    protocolVersion: "1.0.0",
    safeEntry: "B2B.renderComponent",
    inspectEntry: "B2B.describeComponent",
    propGroups: {
      variant: [],
      appearance: [],
      state: [],
      content: [],
      behavior: [],
      configuration: []
    },
    rendererOwns: [],
    callerOwns: [],
    forbidden: [],
    failureMode: "throw-before-delivery"
  },
  conformance: { protocolVersion: "1.0.0", valid: true, errors: [] },
  lifecycle: ["create", "mount", "ready", "validate", "update", "destroy"],
  sourceAuthority: { dom, styles, interaction }
}
```

页面生成 AI 必须先读取该结构。只看组件名称、截图外观或 specimen 不足以调用组件。

## 5. 参数语义

### 5.1 `variant`

- `variant` 始终使用 contract 登记的顶层变体名称。
- `variant.values`、contract variants 和 presets 必须完全一致。
- AI 不得翻译、缩写或发明 variant 名称。

### 5.2 `appearance` / `tone`

- 当同一 anatomy 允许独立的视觉层级或语义色时使用 `appearance`。
- 文字、状态等强调语义使用 `tone`。
- 若源 contract 已把视觉层级登记为顶层 variant（例如 C-02），继续以该 contract 为准，不得同时再造同义 appearance。

### 5.3 `size`

- 只能使用 `api.props.size.values` 中的值。
- C-05、C-09 和 C-21 使用 Contract 声明的一对一语义尺寸 `mini/small/medium/large/xlarge`，分别映射 24/28/32/36/40px；这些值是正式 API，不是可互换别名。C-21 的长文本变体依其 Contract 仅使用 `medium`。
- 其他组件在数值表示实际像素规格时保持 number，不得自行传入 `"small"` 等别名。
- 页面 CSS 不得二次修改组件高度、padding 或字号。

### 5.4 内容与数据

- `label`、`title`、`text`、`content`、`items`、`value` 等由调用方显式提供真实业务内容。
- preset 中的演示文案和数据不得进入生成页面。
- API 未声明 HTML/Node/slot 参数时禁止传入 HTML 字符串或重组 Renderer DOM。

### 5.5 状态

- `disabled`、`loading`、`open`、`expanded`、`selected` 等必须是 schema 声明的受控状态。
- Renderer 负责状态对应的 class、ARIA、焦点和视觉。
- 页面不得直接修改内部 class 或 ARIA 冒充状态变化。

## 6. 公共实例协议

`create(props)` 必须返回：

- `element`：真实组件 root。
- `mount(target)`：挂载并返回实例。
- `ready`：所有 Token、CSS、字体和依赖加载完成的 Promise。
- `validate()`：返回 `{ valid, errors }`。
- `update(nextProps)`：按组件声明受控更新。
- `destroy()`：解绑监听并移除 DOM。
- `definition`：本实例对应的完整 `describe()` 结果。

Renderer 内部交互必须由实例或声明的共享 interaction 负责。页面只监听公开的 `b2b:*` 事件。

初次 `create()` 与后续 `update()` 使用同一份 `api.props` 白名单和类型/枚举校验。AI 不能在更新阶段绕过协议注入内部 class、ARIA 或未声明状态。

## 7. AI 安全调用流程

### 7.1 先检查，再选择参数

```js
const definition = await window.B2B.describeComponent("C-02");

if (!definition.conformance.valid) {
  throw new Error(definition.conformance.errors.join("; "));
}

console.log(definition.contract.purpose);
console.log(definition.api.props);
console.log(definition.api.events);
console.log(definition.api.keyboard);
```

AI 必须根据 `contract.purpose/rules` 判断是否选对组件，再从 `api.props` 选择参数。

### 7.2 推荐的一键安全渲染

```js
const result = await window.B2B.renderComponent({
  component: "C-02",
  props: {
    label: "提交",
    variant: "primary",
    size: "medium",
    width: "default"
  }
}, document.querySelector("#submit-slot"));

result.definition; // describe() 结果
result.instance;   // 可更新、监听和销毁的真实实例
result.audit;      // 已通过的 validate() 结果
```

`renderComponent()` 固定执行：

```text
load → describe/conformance → strict props → create → mount → ready → validate
```

未知组件、未知参数、非法枚举、依赖失败、root 标识错误或 `validate()` 失败都会抛错并销毁失败实例，不会静默降级。

### 7.3 需要受控更新时

```js
const { instance } = await B2B.renderComponent({
  component: "C-02",
  props: { label: "提交", variant: "primary", size: "medium", width: "default" }
}, target);

instance.element.addEventListener("b2b:button-activate", submit);
instance.update({ loading: true, label: "提交中" });

const audit = instance.validate();
if (!audit.valid) throw new Error(audit.errors.join("; "));
```

## 8. AI 组件选择算法

AI 每次生成页面必须执行：

1. 冻结截图或用户要求中的可见内容、顺序和默认状态。
2. 根据用途、行为和 anatomy 从 `COMPONENT_SELECTION_GUIDE.md` 选择候选组件。
3. 调用 `B2B.describeComponent(idOrName)`。
4. 核对 purpose、rules、variant、size、state、events、keyboard。
5. 只传 `api.props` 声明参数，业务内容显式传入。
6. 使用 `B2B.renderComponent()`，不得复制 Renderer/specimen DOM。
7. 页面 CSS 只处理组件外部布局和间距。
8. 页面业务只监听公开 `b2b:*` 事件。
9. 每个实例检查 `audit.valid`、可见内容、计算样式和独立性。
10. 在真实浏览器验证实际使用的变体、交互、焦点、ARIA、控制台和溢出。

任何步骤无法完成时停止并报告规范缺口。

### 8.1 组件家族预判

存在家族规范时，AI 必须先读取家族描述，再读取单组件描述：

```js
const buttonFamily = await B2B.describeComponentFamily("button");
const candidate = buttonFamily.components.find((item) => item.kind === "menu");
const definition = await B2B.describeComponent(candidate.id);
```

`describeComponentFamily()` 只负责组件选择，不能把不同组件的 props 合并成通用参数。最终参数仍以单组件 `definition.api.props` 为唯一权威。

## 9. 按钮组示例

同一按钮组最多两种视觉层级，只保留一个主操作：

```js
const definitions = [
  { label: "新建", variant: "secondary-gray" },
  { label: "编辑", variant: "secondary-gray" },
  { label: "筛选", variant: "secondary-gray" },
  { label: "提交", variant: "primary" }
];

const instances = await Promise.all(definitions.map((props, index) =>
  B2B.renderComponent({
    component: "C-02",
    props: { ...props, size: "medium", width: "default" }
  }, document.querySelector(`[data-button-slot="${index}"]`))
));
```

按钮之间的 gap 由页面布局控制；按钮内部视觉和交互不得由页面 CSS 覆盖。
