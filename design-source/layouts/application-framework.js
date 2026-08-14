(function registerApplicationLayoutFramework() {
  "use strict";
  var D = window.B2BDesignSource;

  D.applicationLayoutFramework = {
    source: {
      title: "飞书设计规范 · 响应式设计",
      url: "https://open.feishu.cn/document/design-specification/responsive-design/responsive-design-guidelines",
      updated: "2025-02-17",
      confidence: "verified",
      note: "正文、断点表、布局映射图和业务场景截图均已逐项核对；页面中的图示使用本地 HTML/CSS 与已完成组件重建。"
    },
    baseGrid: {
      web: "8px",
      webHalf: "4px",
      mobile: "4pt / dp",
      mobileHalf: "2pt / dp",
      safeMargin: "16px",
      principle: "相关内容靠近，不相关内容通过更大的间距分组。复杂 Web 场景允许使用半格，但不能引入任意间距。"
    },
    breakpoints: [
      { id: "xs", name: "XS", range: "0–599px", columns: 4, gutter: 8, edge: "16px", shell: "单列主任务；导航隐藏并通过 Drawer / 全屏层进入", confidence: "verified" },
      { id: "s", name: "S", range: "600–1023px", columns: 8, gutter: 8, edge: "16px", shell: "侧栏半收起；辅助面板转折叠或覆盖层", confidence: "verified" },
      { id: "m", name: "M", range: "1024–1439px", columns: 12, gutter: 16, edge: "24px", shell: "桌面导航展开；主次区域按 12 栏组织", confidence: "verified" },
      { id: "l", name: "L", range: "1440–1919px", columns: 12, gutter: 16, edge: "24px", shell: "导航与辅助区可常驻；内容仍遵循受控容器", confidence: "verified" },
      { id: "xl", name: "XL", range: "≥1920px", columns: 12, gutter: 16, edge: "24px", shell: "不无限拉伸内容；通过固定宽度与留白控制阅读", confidence: "verified" }
    ],
    grid: {
      formula: "columns × column width + (columns − 1) × gutter + 2 × margin = container width",
      equalDivisions: ["1", "2", "3", "4", "6", "12"],
      avoid: ["5", "7"],
      note: "12 栏可以稳定等分为 1 / 2 / 3 / 4 / 6 / 12 份。避免 5 等分与 7 等分，以免 gutter 计算和跨断点映射不一致。",
      confidence: "verified"
    },
    containers: [
      { id: "fluid", name: "全屏 / Fluid", value: "100% − 页面边距", use: "表格、工具、图表、数据密集页面", rule: "内容需要空间时扩展；二维内容只在所属容器内横向滚动。", confidence: "verified" },
      { id: "fixed", name: "固定宽 / Fixed", value: "推荐 1136px", use: "表单录入、单一内容、首页、站点", rule: "容器居中；超宽屏增加留白而不是拉长字段和文本。", confidence: "verified" },
      { id: "reading", name: "阅读宽 / Reading", value: "720–880px（项目扩展）", use: "知识文档与长文本", rule: "这是现有项目对 Fixed 的细分，不冒充飞书原文强制值。", confidence: "inferred" }
    ],
    topology: {
      full: {
        name: "通栏",
        ratios: ["12"],
        rule: "同行模块保持等高；单页最多使用 3 种分栏方式；断点变化时本行模块不迁移到另一业务行。"
      },
      twoColumn: {
        name: "双栏 A/B",
        ratios: ["3/9", "9/3", "4/8", "8/4"],
        rule: "较大分区可以继续细分，较小分区保持上下文或辅助信息；窄屏按任务顺序堆叠。"
      },
      threeColumn: {
        name: "三栏",
        ratios: ["3/3/6", "3/4/5", "3/6/3"],
        rule: "三栏只用于层级明确的主次关系；避免继续嵌套成难以维护的碎片网格。"
      }
    },
    moduleBehaviors: [
      { id: "fixed", name: "固定模块", rule: "尺寸保持稳定，把剩余空间交给可变模块。" },
      { id: "fluid", name: "可变模块", rule: "在最小与最大约束之间吸收剩余空间。" },
      { id: "blank", name: "留白模块", rule: "留白用于保持布局关系，不自动填充成新内容。" }
    ],
    responsiveActions: [
      { id: "stack", name: "换行 / 堆叠", rule: "同行空间不足时按语义顺序进入下一行。" },
      { id: "scale", name: "等比伸缩", rule: "图表、媒体或比例型内容保留相对关系。" },
      { id: "text-stretch", name: "文本拉伸", rule: "文本优先换行，不为了维持桌面高度删除内容。" },
      { id: "height-stretch", name: "定宽增高", rule: "字段宽度受限时通过增加高度容纳内容。" },
      { id: "scroll", name: "内部滚动", rule: "表格等二维内容在自身容器滚动，不制造页面级横向滚动。" },
      { id: "collapse", name: "折叠 / 更多", rule: "低优先级操作进入更多菜单，核心任务始终可见。" },
      { id: "mapping", name: "组件映射", rule: "Dialog → 全屏 Dialog；Dropdown → ActionSheet；能力不只是缩小尺寸。" }
    ],
    navigation: [
      { id: "top", name: "顶部导航", wide: "完整品牌、导航与操作", medium: "按优先级收起次要项", small: "保留核心入口，其余进入更多 / 菜单" },
      { id: "side", name: "侧边导航", wide: "M / L 展开", medium: "S 半收起或图标态", small: "XS 隐藏，通过 Drawer 唤起" },
      { id: "combined", name: "组合导航", wide: "顶部负责全局 / 功能，侧栏负责二三级", medium: "收起次级区域", small: "映射成全屏逐级导航或图标入口" }
    ],
    navigationGrid: {
      title: "存在固定导航，如何划分栅格",
      rule: "栅格仅作用于内容层。侧边导航、锚点等常驻控件保持固定宽度，不占用内容栅格列。",
      formula: "内容栅格宽度 = viewport − 左固定区 − 右固定区",
      fixedRegions: ["左侧导航", "右侧锚点"],
      breakpointSource: "applicationLayoutFramework.breakpoints",
      confidence: "verified"
    },
    componentMapping: [
      ["Dialog", "先压缩外部安全区", "保持最小 32px 上下左右安全距离", "达到最小宽度后映射为全屏 Dialog"],
      ["Dropdown", "桌面使用锚点浮层", "空间不足时控制宽度并防止出界", "移动端映射为底部 ActionSheet"],
      ["Table", "完整列与 12px 行内上下间距", "优先列 + 内部横向滚动", "16px 行内上下间距 + 行操作映射"],
      ["Pagination", "完整页码与条数控制", "缩减次要控制", "上一页 / 下一页 + 总数"]
    ],
    businessScenarios: [
      { id: "home", name: "首页", container: "全屏或固定宽", mapping: "模块可隐藏、换行和重新排序；A/B 两栏按任务优先级重排。" },
      { id: "form", name: "表单 / 说明", container: "固定宽单/双列；全屏多列", mapping: "4 → 3 → 2 → 1 列；表单常用 margin 24、gutter 24。" },
      { id: "table", name: "数据表格", container: "全屏，可带左侧目录", mapping: "表格内部横向滚动；目录在断点处折叠；移动端操作映射为 ActionSheet。" },
      { id: "auth", name: "登录 / 注册", container: "固定登录卡片 + 可选装饰图", mapping: "较小断点隐藏装饰图；手机端去除卡片边框和阴影。" }
    ],
    responsiveMatrix: [
      ["页面栅格", "12 列", "12 列", "8 列", "4 列"],
      ["页边距", "24", "24", "16", "16"],
      ["左侧导航", "展开", "展开", "半收起 / Drawer", "Drawer"],
      ["右侧面板", "常驻", "常驻 / 收起", "覆盖层", "全屏 / 底部面板"],
      ["三列页面", "保持", "保持 / 两列", "主区 + 覆盖层", "单列"],
      ["卡片阵列", "6 / 4 / 3 列", "4 / 3 列", "2 列", "1 列"],
      ["数据表格", "完整列", "优先列", "关键列 + 内部滚动", "关键列 + 行详情"],
      ["底部操作", "容器内对齐", "容器内对齐", "可吸底", "安全区上方吸底"]
    ],
    innerResponsiveMatrix: [
      ["页面头", "标题 + 全量操作", "标题 + 主要操作", "标题换行 + 更多", "标题 + 主操作 / 更多"],
      ["局部导航", "完整 Tab", "完整 / 更多", "横向滚动", "选择器或分段控件"],
      ["摘要区", "6 / 4 / 3 列", "4 / 3 列", "2 列", "1 列或横向摘要带"],
      ["工具栏", "全量筛选", "收起次要项", "主筛选 + 面板", "筛选按钮打开全屏层"],
      ["主从处理", "3 + 6 + 3", "3 + 9", "列表覆盖层 + 详情", "列表页 → 详情页"],
      ["操作栏", "容器内 / 吸底", "容器内 / 吸底", "吸底", "安全区上方吸底"]
    ]
  };
})();
