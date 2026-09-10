# Changelog

本文件记录公开组件库版本摘要。完整变更、兼容性和验证范围见 `docs/releases/`。

## v1.0.6

新增 C-52，发布 C-01 场景与 9 月 7—9 日组件改进。含 API 迁移要求，详见 [发布说明](docs/releases/v1.0.6.md)。

## v1.0.5

- 内容：发布 v1.0.4 之后 C-13—C-18、C-21、C-22、C-28—C-32、C-34 及共享 runtime 的已验收改进。
- 重点：C-18 的 29 种图表统一亮色主题，切换类型时保留当前配色；水波图和色块图同时支持亮色系/同色阶；桑基图恢复瞬时原生 hover，点击才保留关联高亮。
- 验证：Component API Protocol 50/50；全库生产文档在 1280/390 视口均通过；C-18 C-FULL 覆盖 1920、1280、390 视口。
- 兼容性：C-18 公开 prop 名称不变，但 `liquid` 和 `heatmap` 现在同时接受 `categorical` / `sequential`；升级方应重新读取 `describe().api.props`。
- 状态：已发布到公开仓库 `main`，并创建公开 tag `v1.0.5`。
- 详细说明：[`docs/releases/v1.0.5.md`](docs/releases/v1.0.5.md)

## v1.0.4

- 内容：完成第二轮重点组件人工审查返工，覆盖 C-02、C-04—C-06、C-08—C-10、C-12、C-15、C-19、C-23、C-33、C-40、C-45 以及必要的 runtime、共享样式与展示页缓存刷新。
- 重点更新：统一按钮图标与菜单外观；完善下拉、级联选择、颜色选择、导航、分页和日期时间交互；重构徽标与 Data Table 组合能力；修复多选、Dialog、固定列、More 浮层和直接 hover 范围。
- 验证：全库 Component API Protocol 50/50 通过；13 个主要审查组件的文档边界 13/13 通过；发布 JavaScript、JSON、差异检查和 Chromium 代表交互复核通过。
- 兼容性：C-04、C-08、C-10、C-12、C-15、C-33、C-40、C-45 的公开组合或合法变体有扩展；升级方应重新读取 `describe().api.props`。
- 状态：已发布到公开仓库 `main`，并创建公开 tag 与 GitHub Release `v1.0.4`。
- 详细说明：[`docs/releases/v1.0.4.md`](docs/releases/v1.0.4.md)

## v1.0.3

- 内容：在 v1.0.2 的 50 个 Component API 基线上，完成 C-02—C-09、C-11、C-12、C-21、C-40、C-44 的首轮重点样式、交互、响应式与 API 语义校正。
- 重点更新：统一按钮与输入类语义尺寸；修复分裂按钮热区、下拉动画、级联选择标签、复选框组合、导航响应式与底部收缩栏；扩展结构化 Data Table，并补齐表格自适应与 Tooltip 浮层逃逸。
- 验证：全库 Component API Protocol 50/50 通过；目标组件均保留 Level C、1280px/390px、事件、焦点/ARIA、控制台、资源、溢出和生产展示页隔离证据。
- 兼容性：多个组件的公开 props、枚举和默认行为有调整；升级方必须重新读取 `describe().api.props`，并参照发布说明迁移。
- 状态：已发布到公开仓库 `main`，并创建公开 tag 与 GitHub Release `v1.0.3`。
- 详细说明：[`docs/releases/v1.0.3.md`](docs/releases/v1.0.3.md)

## v1.0.0

- 内容：首个公开组件库基线。
