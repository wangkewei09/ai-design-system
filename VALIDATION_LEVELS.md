# 页面与组件验收分级

## 目的

页面生成和组件库开发使用不同深度的验收。分级用于减少无意义重复，同时保留对每个实际实例的有效性和独立性检查。

## Level P：页面级验收（默认）

适用于使用现有生产 Renderer 生成或修改页面。

### 每个实际实例必须检查

- `ready` 成功。
- `validate().valid === true`。
- 可见内容、默认状态和数量与截图/任务一致。
- root、关键 data/ARIA 属性存在。
- 关键计算样式没有被页面 CSS 覆盖。
- 实例可操作，状态独立，不影响错误目标。

### 每种“组件 + 变体 + 关键状态”检查一次完整矩阵

- 适用的点击、hover、active、focus、blur。
- 适用的 Enter、Space、Escape、方向键、Home、End 和 Tab 顺序。
- 展开、关闭、选择、取消、外部点击和焦点返回。
- 状态类、可见 panel、焦点和 ARIA 同步。

完全相同的重复实例不必重复整套键盘矩阵，但每个实例仍须执行基础操作和独立性检查。若某个实例处于不同状态、容器或边界位置，应视为不同关键状态。

### 页面整体检查

- 入口、资源和控制台。
- 目标视口内容与区域拓扑。
- 页面级尺寸、间距、对齐、滚动和横向溢出。
- 与参考截图的区域级视觉对照。
- 实现响应式时再检查窄屏；未实现响应式不为清单额外发明结构。

## Level C：组件库级验收

适用于修改组件、Renderer、contract、styles、interaction、runtime、API schema 或组件展示页。Level C 是组件库验收总类，执行前必须由任务 Agent 根据实际 diff 和可观察影响选择验收范围：

- `C-FULL`：组件完整验收。
- `C-SCOPED`：组件定向验收，只验证本次低风险改动及必要回归面。

“没有修改 API”是选择 `C-SCOPED` 的必要条件，但不是充分条件。即使 API 不变，只要修改了 DOM/anatomy、Renderer、交互算法、状态机、键盘/焦点/ARIA、事件、共享 runtime/Token、弹层几何、响应式或跨组件能力，仍必须执行 `C-FULL`。Agent 必须在开始实施前给出选择结果和理由；无法证明影响范围时默认使用 `C-FULL`。

### C-FULL：组件完整验收

出现以下任一情况时必须使用 `C-FULL`：

- 新增组件，或新增/删除变体、尺寸、状态、组合能力。
- 修改公开 API、Contract、schema、preset、`describe()`、事件名称/detail 或非法组合规则。
- 修改 Renderer、source factory、canonical anatomy、DOM 结构、生命周期或状态源。
- 修改点击、hover 判定算法、键盘、焦点、ARIA、拖拽、弹层打开/关闭、事件次数等交互逻辑。
- 修改共享 runtime、interaction、Token、共享样式或其他可能影响多个组件/实例的文件。
- 修改组件外部尺寸、断点、overflow/scroll、fixed/sticky、弹层定位/翻转、动画时序等布局边界。
- 不能用 selector、调用链和浏览器证据证明改动严格局部，或定向验收中发现了非预期回归。
- 用户明确要求完整验收，或任务需要宣称整个组件已完成人工审查、视觉冻结或稳定发布。

`C-FULL` 必须完成以下检查：

- 覆盖目标组件全部合法变体、尺寸、状态和组合能力。
- API 生成前必须有 `source-readiness.json` 且结果为 `READY_DIRECT` 或 `READY_COMPOSED`；`BLOCKED_*` 不得进入 Renderer、展示页或 Level C PASS。
- 对每个不同交互组合执行完整鼠标、键盘、焦点和 ARIA 矩阵。
- 检查 canonical anatomy、Token、计算样式、动效和弹层。
- 每条视觉证据必须建立“视觉证据 → canonical DOM/CSS/interaction → API prop、组合所有权或瞬时状态 → 可执行断言”映射；静态节点存在、行数统计或展示模板通过不计为组件覆盖。
- 视觉证据必须位于只读参考/Evidence/审计环境，生产文档区不得包含 specimen/evidence 克隆 DOM；证据节点不得响应生产 interaction 或在验收操作后改变 DOM、class、ARIA、可见状态。
- 隔离入口与正式加载环境（包括 Dashboard 的全部真实 CSS/interaction）必须分别验收；隔离页通过不能替代正式环境，正式页通过也不能掩盖偶然依赖。
- 弹层必须检查实际可见几何：视口可见交集、祖先 clip/overflow、非预期横纵滚动条、翻转后的边缘安全距离；只检查节点、class 或 `aria-hidden` 不足以通过。
- 多级弹层至少覆盖三层鼠标与键盘路径，验证打开下一层时祖先保持展开，并核对 Hover 视觉/ARIA/事件时序、键盘焦点时序、ArrowRight/ArrowLeft/Escape。
- 受控展示页必须验证真实预览、当前选择、AI 代码和参数表在组件内部打开/关闭后仍由同一状态源同步；上下文业务舞台与跨组件触发器必须明确所有权并用真实 Renderer 组合证明。
- 每个可见控制维度必须验证用户可观察结果。尺寸/位置/状态不能只检查 props、class、按钮 pressed 或参数表；隐藏弹层的样式变化不计为可见验收，必须切换到适用可见状态核对真实几何与截图。
- 检查多个实例并存、document 级监听只绑定一次、outside-click 不串扰。
- 检查 isolation 入口，确保未依赖其他 Renderer 偶然加载的样式或脚本。
- 检查非法 props 和非法组合是否明确失败，不得静默回退。
- 检查控制台、资源、缓存版本和视觉截图。
- 对 `BLOCKED_FRAGMENTED_SOURCE` 转正的复杂组件，canonical source 归一化、API 适配、展示页/Level C 必须分段提交或分任务；最终验收重新读取冻结参考和差异清单，不能只引用实现任务新增的断言。

### C-SCOPED：组件定向验收

只有同时满足以下条件时才允许使用 `C-SCOPED`：

- 未修改公开 API、Contract、schema、preset、事件协议或合法组合集合。
- 未修改 Renderer、DOM/anatomy、状态源、生命周期、键盘、焦点、ARIA 或交互算法。
- 未修改共享 runtime、interaction、Token 或跨组件共享样式。
- 改动局限于目标组件的局部 CSS、局部资源或展示文案，selector 作用域可明确证明。
- 改动不改变组件外部尺寸、断点、overflow owner、滚动行为、弹层定位或跨容器布局边界。
- 预期结果可以明确描述并在浏览器中直接复现、对比和回退。

典型可使用 `C-SCOPED` 的改动包括：单个 hover/focus/selected 的颜色或圆角修正；局部图标尺寸、对齐修正；固定尺寸控件内部、不改变外部 footprint 的 padding/间距修正；不影响状态源和交互的展示文案修正。

`C-SCOPED` 的最低验收项：

- 检查 `git diff`、`git diff --check` 和目标 selector，确认没有越出声明的文件与作用域。
- 在隔离入口和正式展示页各验证一次目标组件，运行目标实例的 `validate()`。
- 真实操作直接受影响的状态；例如修改 hover 时，必须验证当前项、相邻项、父子项、项间空隙、selected/disabled 与 hover 叠加，证明效果不继承、不串项且没有多余命中区域。
- 检查一个未修改的对照变体或尺寸；只覆盖受影响组合，不要求重跑全部合法矩阵。
- 若调整 padding、尺寸或对齐，检查目标视口的 computed style、内容裁切、横纵溢出；可能影响窄屏时补测窄屏。
- 做一次代表性的点击、键盘焦点和事件次数 smoke check，确认未触及的交互仍可用。
- 检查控制台、资源加载和目标区域截图；记录未覆盖的完整矩阵。

`C-SCOPED` 过程中出现 selector 外溢、结构变化、交互异常、布局边界变化或无法解释的差异时，必须立即升级为 `C-FULL`，不能用增加几个局部断言继续维持定向验收。

所有组件库修改都必须由 `C-FULL` 或 `C-SCOPED` 签署完成。`C-SCOPED PASS` 只代表本次定向修正完成，不得表述为“整个组件已完整验收/人工审查完成/视觉冻结”；只有 `C-FULL PASS`，或已有可追溯的 `C-FULL` 基线且本次是符合条件的局部回归修复，才可维持完整验收结论。

## Level R：快速页面回归

只适用于组件库/Renderer 未变化、用户明确要求的小范围页面修正。

- 检查直接修改区域。
- 扫描同类页面实例，避免只修一个样本。
- 重跑相关交互、焦点、ARIA、控制台和视觉区域。
- 若发现 Renderer 或共享样式问题，立即升级为 Level C。

## 验收结论

结论必须标注具体级别和证据，例如 `C-FULL PASS`、`C-SCOPED PASS`、`Level P PARTIAL`：

- `PASS`：该级别所有必需项通过。
- `PARTIAL`：明确列出未验证项，不得表达为完成。
- `BLOCKED`：列出阻塞证据和需要的决定。
- `FAIL`：列出失败实例、行为和实际结果。

组件任务交付时还必须报告：本次是否修改 API、选择 `C-FULL`/`C-SCOPED` 的判断依据、实际验证的变体/状态/视口、未验证矩阵和升级条件是否触发。不得只写“API 未改，所以不需要完整验收”。

工具无法访问 `file://` 时，可以用本地 HTTP 完成浏览器验收，但必须将 file 入口标为“静态依赖检查通过、工具未直接操作”，不得谎称已通过工具交互。
