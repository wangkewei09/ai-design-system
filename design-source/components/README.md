# Components

组件目录使用 `稳定编号-语义名称` 命名。编号用于 URL、数据契约和兼容引用，语义名称用于文件导航与维护。

每个组件目录包含：

- `contract.js`：组件用途、变体、状态、Token、可访问性和证据映射。
- `specimen.js`：规范展示页的文档标本和覆盖场景，不是生产页面 DOM、参数或默认业务数据来源。
- `styles.css`：该组件在原始级联位置上的样式。
- `styles.overrides.css`：只有必须保持后置优先级的组件才使用；当前为 C-22 Radio。

公共组件样式位于 `shared/`：

- `base.css`：按钮、控件、标本画板等跨组件基础样式。
- `popup-layout.css`：分裂按钮、下拉菜单和选择器共用的弹层布局。
- `regression.css`：跨组件响应式与历史标本兼容规则。
- `styles.css`：按拆分前顺序聚合全部组件样式，保持原级联不变。
- `interactions.js`：跨组件事件委托、键盘、拖拽和弹层交互。
- `specimen-runtime.js`：组件源码 DOM 工厂；同时保留旧的 `componentSpecimenHelpers` 别名供规范展示页兼容。生产 renderer 只调用 `componentFactories`，不读取 specimen 展示板 DOM。

`manifest.js` 是编号、名称、目录之间的唯一映射。外部链接仍使用 `?component=C-xx#components`，内部加载器根据 manifest 定位具名目录。

页面生成的入口顺序为：

1. 先用 `COMPONENT_SELECTION_GUIDE.md` 按用途、行为和 anatomy 判断组件类别。
2. 再通过 manifest 确定组件 ID 与 API 名。
3. 调用生产 Renderer 的 `describe()`，以 `describe().api.props` 作为唯一调用参数权威。
4. 使用 `create()`、`mount()`、`ready` 和 `validate()`；不得复制 specimen DOM。

Renderer、contract 或源码冲突时，通过 `describe().sourceAuthority` 定位当前源文件并报告，不得让 specimen 或历史页面覆盖生产 API。

修改范围建议：

- 全部组件的颜色、字号、圆角和间距：修改 `../foundations/tokens.css`。
- 多组件公共结构、动效或弹层：修改 `shared/` 对应文件。
- 单个组件：修改对应具名目录中的 contract、specimen 和 styles。
- 多个指定组件：同时修改相应具名目录，避免把局部规则重新放回 shared。
