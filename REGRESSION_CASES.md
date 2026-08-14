# 历史回归案例

## 使用方式

本文件保存曾经出现过的实现错误，用于为相关组件选择附加回归测试。它不是组件尺寸、参数或 DOM 的权威来源。

- 当前 Renderer 的 `describe().api`、`sourceAuthority`、contract、Token 和实际输出始终优先。
- 只有页面实际使用或本次修改涉及相应组件时，才读取对应案例。
- 案例中的数值必须与当前 contract/CSS 重新核对；不一致时更新测试，不得用案例覆盖源码。

## 通用案例

### 手写近似组件

曾出现仅复制类名或外框、遗漏 anatomy、共享样式和交互的页面。回归检查：确认页面使用 Loader + Renderer，未复制 specimen DOM，未手写同名原生控件。

### 复制旧组件 CSS

曾出现按钮高度、弹层阴影、图标尺寸和状态样式来自旧页面副本。回归检查：页面没有组件内部 CSS；Loader 已按 API schema 加载当前 Token、shared 和组件依赖。

### 重复交互绑定

曾出现下拉菜单需要双击、开关两次或 outside-click 串扰。回归检查：页面未给 Renderer 内部节点绑定等价行为；document 级共享 interaction 只绑定一次。

### 虚假验收

曾出现只看源码或类名便声明通过。回归检查：以真实浏览器中的计算样式、实际交互、焦点、ARIA、控制台和截图为准；未验证项必须明确标注。

## 组件专项案例

### C-40 Data Table

- 核对当前合法 density，而不是使用页面自造紧凑尺寸。
- 表头和每一实际数据行读取浏览器高度、文字规格、padding 和列对齐。
- 状态表达通过 Renderer 的合法参数和内部依赖实现，不在表格页面 CSS 中手画状态圆点或缩小标签。

### C-41 Tabs

- 必须保留 Renderer 创建的 root、tablist、scroll、tab、indicator 和 tabpanel anatomy。
- 点击和适用的方向键、Home、End、Enter/Space、关闭、新增、滚动或更多菜单必须与 `describe().api.keyboard` 一致。
- `aria-selected`、`tabindex`、`aria-labelledby` 和实际 panel 内容必须同步。
- 页面不得用 CSS 压缩 tab 高度或叠加未声明尺寸类。
- 标题数量与关联内容数量必须一致；用户明确要求内容留空时保留空 panel anatomy，不凭空补数据。

### C-21 Input

- 搜索清空、字数统计、前后缀和校验状态必须来自当前 Renderer anatomy。
- 不使用浏览器原生 search 清空按钮冒充组件行为。
- 截图没有初始错误时不预置错误状态。

### C-04 Icon Button

- 尺寸必须是当前 `describe().api.props` 声明的合法值，并与场景证据一致。
- 同组按钮尺寸、图标视觉尺寸和 Tooltip/可访问名称一致。
- 不依赖父容器碰巧决定按钮尺寸。

### C-33 Badge

- 核对宿主、方位、尺寸和 appearance 的完整 anatomy。
- 不用页面级 `top/right` 猜叠加位置。
- 如果由父 Renderer 内部拥有，不再单独挂载第二个 Badge。

### C-42 Tag

- 状态颜色、文案和图标使用当前 contract 的同一语义组合。
- 默认尺寸与可选尺寸以当前 `describe()`/contract 为准，不从历史页面复制。

### C-07 Floating Action

- 尺寸、圆角、颜色和投影来自 Renderer。
- 截图只有图标时仅增加不可见 `aria-label`，不擅自显示辅助文字。

### C-12 Navigation Menu

- 页面通过父 Renderer 传入导航 items、activeId 和合法 actions，不手写内部图标按钮、头像、菜单或 flyout。
- 展开/收起、键盘、焦点、outside-click、ARIA 和滚动条由 Renderer 负责。
- Renderer API 无法表达通知徽标、品牌图形等可见内容时记录规范缺口，不在页面中注入内部 DOM。

## 页面布局专项案例

- 页面截图显示灰色画布、安全间距、gutter 和分离 surface 时，不为局部对齐删除这些区域。
- 同一主从布局行中的侧栏 Header 和内容 Header 使用同源顶部起点与容器高度。
- 页面级标题与模块 Header 必须根据当前 Layout/Template/Token 判断，不能只根据 `h1/h2/h3` 标签名套视觉字号。
- 截图测量值可以作为当前视口目标，但不能成为跨页面固定宽度；组件内部尺寸仍由 Renderer 决定。
