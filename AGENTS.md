# AI 任务入口

本仓库用于调用 AI Design System 组件库生成业务页面。开始任务前按下列顺序读取使用规范；不得仅凭聊天上下文、截图或组件名称猜测 API。

## 工作区角色

- `design-source/`：当前唯一正式组件库。组件、Renderer、runtime、Contract、Layout 与 Template 的修改只进入这里。
- `COMPONENT_USAGE.md` 与仓库根目录规范：组件调用、页面生成和验收的公开使用说明。
- 业务生成页默认放在仓库外或调用方自己的测试/交付目录，不要放进 `design-source/`。
- 外部测试目录和聊天记录不是发布权威；确认有效的源码与决策必须回到本仓库文档或源码。

## 必读顺序

### 生成完整页面或页面片段

1. `PAGE_GENERATION_REQUIREMENTS.md`
2. `COMPONENT_USAGE.md`
3. `design-source/components/COMPONENT_SELECTION_GUIDE.md`
4. `design-source/components/COMPONENT_API_STANDARD.md`
5. `VALIDATION_LEVELS.md`
6. `REGRESSION_CASES.md`
7. 页面实际使用组件的 `describe().api.props`、Renderer 输出与 `validate()`

## 页面生产硬边界

- C-02 至 C-51 必须经 `B2B.loadComponents()` / `B2B.renderComponent()` 使用；C-01 是总览，不提供生产 Renderer。
- 调用前读取 `describe()`；只传 `describe().api.props` 声明的字段。不得猜测参数、传 class/HTML/视觉数值或复制 preset 演示数据。
- 不复制 specimen DOM，不手写近似组件，不覆盖组件内部 CSS，不给内部节点重复绑定交互。
- Renderer 负责 DOM、组件状态、键盘、焦点、ARIA 和 `b2b:*` 事件；页面只负责布局、业务内容与监听公开事件。
- 组件 API 或源码冲突时停止猜测，沿 `sourceAuthority` 核对并记录规范缺口。

## 验收与交付

- 生成页面默认执行 Level P；快速复测可用 Level R。
- `validate().valid === true` 只证明协议结构，不等于视觉和交互等价；还要检查真实浏览器、关键状态、事件次数、焦点/ARIA、控制台、资源加载、隔离与目标视口。
- 每次交付报告：修改文件、调用组件和 props、验证命令、浏览器覆盖、未验证项、已知风险与需要用户决定的事项。
- 当前组件 API 无法表达需求时，报告规范缺口；不得修改组件库内部源码、复制 specimen DOM 或手写近似组件绕过。
