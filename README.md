# AI Design System

面向 B2B 页面设计与 AI 页面生成的原生 HTML、CSS、JavaScript 组件库。

当前公开版本为 `v1.0.5`。它在 v1.0.4 基础上继续收敛 C-13—C-18、C-21、C-22、C-28—C-32、C-34 及共享 runtime，并完成 C-18 全图表亮色主题连续性和桑基图交互修正；C-01 仍是总览页，不提供生产 Renderer。自动验收与公开内容检查均已通过。

当前组件库范围包含：

- 51 个组件契约与可交互标本
- 7 类布局
- 14 类页面模板
- Design Token、响应式规则、可视化规范与质量检查
- 本地 Material Symbols 字体和文件类型图标资源

正式工作目录是 `design-source/`。页面生成和组件 API 建设均以其中的 Contract、Renderer、schema、source factory 与验证结果为准。

## 组件库使用入口

- 组件库快速使用：[`COMPONENT_USAGE.md`](COMPONENT_USAGE.md)
- 页面生成合同：[`PAGE_GENERATION_REQUIREMENTS.md`](PAGE_GENERATION_REQUIREMENTS.md)
- 验收分级：[`VALIDATION_LEVELS.md`](VALIDATION_LEVELS.md)
- 历史回归案例：[`REGRESSION_CASES.md`](REGRESSION_CASES.md)
- 组件 API 协议：[`design-source/components/COMPONENT_API_STANDARD.md`](design-source/components/COMPONENT_API_STANDARD.md)
- 组件选择指南：[`design-source/components/COMPONENT_SELECTION_GUIDE.md`](design-source/components/COMPONENT_SELECTION_GUIDE.md)

## 本地预览

在仓库根目录运行：

```bash
python3 -m http.server 4173
```

然后打开：

```text
http://127.0.0.1:4173/design-source/
```

## 目录结构

```text
.
├── design-source/   # 当前唯一正式组件库、生产 Renderer 与验证脚本
├── docs/            # 面向使用者的版本说明
├── COMPONENT_USAGE.md # 组件加载、检查、渲染和事件使用规范
├── AGENTS.md        # 后续 AI 任务的必读入口和执行边界
├── LICENSE          # 项目代码的 MIT 开源许可证
├── .gitignore
└── README.md
```

## 本地证据资料

原始参考截图不随 GitHub 仓库发布。证据编号、审核结论和组件映射仍保留在组件库中；当本地参考图片不可用时，Evidence 详情会隐藏图片并显示“原始参考资料仅本地可用”。

需要完整证据审计时，请在仓库根目录自行放置本地 `参考截图/` 目录。该目录不会被 Git 跟踪或上传。

## 验证

组件 API 的静态协议审计入口：

```bash
node design-source/components/runtime/audit-component-api.cjs
```

生成页面还必须执行 `VALIDATION_LEVELS.md` 的 Level P 浏览器验收；静态检查通过不能代替视觉、交互和页面级验证。

## 许可证

本项目代码采用 [MIT License](LICENSE)。允许使用、修改、分发和商用，但须保留原版权与许可证声明。

仓库内的第三方字体、图标和其他资源仍遵循其各自附带的许可证；例如 Material Symbols 的许可见 [`design-source/icons/material-symbols/LICENSE.txt`](design-source/icons/material-symbols/LICENSE.txt)。

## 发布说明

- `v1.0.0`：首个公开组件库基线。
- `v1.0.3`：50 个正式 Component API、统一展示页，以及首轮重点组件样式、交互、响应式和 API 语义校正。
- `v1.0.4`：第二轮重点组件人工审查返工，完善 C-02、C-04—C-06、C-08—C-10、C-12、C-15、C-19、C-23、C-33、C-40、C-45 的样式、组合、交互和展示页行为。
- `v1.0.5`：发布 v1.0.4 后已验收的组件与 runtime 改进，重点完成 C-18 的 29 种 VChart 图表、亮色主题连续性和桑基图原生交互。
- 详细变更、验证覆盖和已知风险见 [`docs/releases/v1.0.5.md`](docs/releases/v1.0.5.md)。
