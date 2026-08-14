# AI Design System 组件库使用规范

本文件面向组件库使用者和页面生成 AI。组件内部 DOM、CSS、状态、键盘、焦点、ARIA 与动效由 Renderer 负责；调用方只负责选择组件、提供业务数据、安排外部布局并监听公开事件。

## 1. 加载组件运行时

在页面中加载统一 Loader。路径可根据项目目录调整，但不要自行排列组件内部脚本或复制组件 CSS。

```html
<script src="./design-source/components/runtime/loader.js"></script>
```

Loader 会按目标组件声明加载 Token、共享依赖、组件样式、交互和 Renderer。

## 2. 先读取组件定义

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

只允许传入 `definition.api.props` 声明的字段和值。不得猜测参数、传入内部 class、复制 preset 数据或手写 Renderer DOM。

## 3. 使用安全入口渲染

```html
<div id="submit-slot"></div>
```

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

if (!result.audit.valid) {
  throw new Error(result.audit.errors.join("; "));
}
```

`renderComponent()` 会依次执行 load、协议检查、严格参数检查、create、mount、ready 和 validate；失败时不会静默生成近似组件。

## 4. 监听公开事件

```js
result.instance.element.addEventListener("b2b:button-activate", (event) => {
  console.log(event.detail);
});
```

事件名称以目标组件 `definition.api.events` 为准。页面不得给组件内部节点重复绑定等价交互。

## 5. 更新与销毁

只有目标组件声明支持的字段才能更新：

```js
result.instance.update({ loading: true, label: "提交中" });
```

组件不支持目标更新时，应销毁并使用合法 props 重新创建：

```js
result.instance.destroy();
```

## 6. 页面 CSS 边界

页面可以控制组件外部 Grid/Flex、容器宽度、区域滚动和组件之间的间距。页面不得覆盖组件内部高度、padding、字体、颜色、边框、圆角、阴影、图标、弹层和状态 class。

## 7. AI 页面生成顺序

1. 阅读 `AGENTS.md` 与 `PAGE_GENERATION_REQUIREMENTS.md`。
2. 按 `COMPONENT_SELECTION_GUIDE.md` 选择候选组件。
3. 调用 `B2B.describeComponent()` 核对用途、参数、事件和键盘行为。
4. 只传公开 props，并通过 `B2B.renderComponent()` 创建实例。
5. 页面只安排 Renderer 外部布局与业务关系。
6. 在真实浏览器执行 `VALIDATION_LEVELS.md` 的 Level P。

若当前 API 不能表达必要需求，应报告组件库能力缺口，不得在页面内复刻或修改组件内部实现。
