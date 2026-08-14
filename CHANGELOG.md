# Changelog

本文件记录公开组件库版本摘要。完整变更、兼容性和验证范围见 `docs/releases/`。

## v1.0.3

- 内容：在 v1.0.2 的 50 个 Component API 基线上，完成 C-02—C-09、C-11、C-12、C-21、C-40、C-44 的首轮重点样式、交互、响应式与 API 语义校正。
- 重点更新：统一按钮与输入类语义尺寸；修复分裂按钮热区、下拉动画、级联选择标签、复选框组合、导航响应式与底部收缩栏；扩展结构化 Data Table，并补齐表格自适应与 Tooltip 浮层逃逸。
- 验证：全库 Component API Protocol 50/50 通过；目标组件均保留 Level C、1280px/390px、事件、焦点/ARIA、控制台、资源、溢出和生产展示页隔离证据。
- 兼容性：多个组件的公开 props、枚举和默认行为有调整；升级方必须重新读取 `describe().api.props`，并参照发布说明迁移。
- 状态：已发布到公开仓库 `main`，并创建公开 tag 与 GitHub Release `v1.0.3`。
- 详细说明：[`docs/releases/v1.0.3.md`](docs/releases/v1.0.3.md)

## v1.0.0

- 内容：首个公开组件库基线。
