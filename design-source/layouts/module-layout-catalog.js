(function registerModuleLayoutCatalog() {
  "use strict";
  var D = window.B2BDesignSource;

  D.applicationModuleLayoutCatalog = {
    moduleTypes: [
      { code: "ID", group: "信息展示", name: "身份摘要", structure: "图标/头像 + 名称 + 状态 + 关键元数据 + 可选操作", width: "span 12 或 bounded 8", evidence: "P-010 / P-022 / P-045" },
      { code: "DESC", group: "信息展示", name: "属性描述组", structure: "分组标题 + 2–4 列 label/value + 分割线", width: "bounded 8–10；字段 span 4/6", evidence: "P-014 / P-019 / P-045 / P-049" },
      { code: "SET", group: "信息展示", name: "设置分组", structure: "组标题 + 状态/开关 + 说明 + 编辑操作 + 属性内容", width: "span 12；组间 16–24", evidence: "P-035 / P-049" },
      { code: "NOTE", group: "信息展示", name: "提示横幅", structure: "图标 + 单行说明 + 文本/按钮操作", width: "span 12；内容不独立滚动", evidence: "P-010 / P-016 / P-033 / P-035" },
      { code: "HERO", group: "信息展示", name: "引导 Hero", structure: "标题 + 说明 + 主操作 + 插图/产品截图", width: "bounded 8–12；正文受控", evidence: "P-021 / P-025 / P-028 / P-032 / P-039" },
      { code: "METRIC", group: "指标与配额", name: "开放指标带", structure: "同一表面上的标签 + 数值 + 可选分隔线", width: "单项 span 2–4；整组 span 12", evidence: "P-022 / P-023" },
      { code: "KPI", group: "指标与配额", name: "KPI 卡", structure: "指标名 + 主数值 + 单位 + 同比/环比 + 可选说明", width: "span 3/4/6；同组等高", evidence: "P-042 / P-044 / P-047" },
      { code: "QUOTA", group: "指标与配额", name: "配额进度卡", structure: "图标 + 配额名 + 已用/总量 + 进度条 + 来源/充值操作", width: "span 3/4；建议最小 240", evidence: "P-016 / P-022 / P-034 / P-036" },
      { code: "CHART", group: "图表与解释", name: "图表模块", structure: "标题/说明 + 筛选或导出 + 图例 + 绘图区 + 可选摘要", width: "主图 span 8/12；辅图 span 4/6", evidence: "P-022 / P-036 / P-040 / P-043 / P-044 / P-047" },
      { code: "LEGEND", group: "图表与解释", name: "图例", structure: "颜色/形状标记 + 系列名；属于图表头或绘图区上沿", width: "随图表容器；不跨模块漂移", evidence: "P-022 / P-040 / P-043 / P-047" },
      { code: "RANK", group: "图表与解释", name: "排行/Top N", structure: "序号 + 对象 + 数值/进度 + 明细入口", width: "span 4/6/12；与主图同高时优先 span 4", evidence: "P-036 / P-040 / P-044" },
      { code: "TABLE", group: "数据与记录", name: "数据表格", structure: "表头 + 行 + 状态/操作列 + 空态 + 分页", width: "默认 span 12；横向滚动仅在表格容器", evidence: "P-006 / P-017 / P-023 / P-030 / P-035 / P-048" },
      { code: "LIST", group: "数据与记录", name: "对象/记录列表", structure: "对象标识 + 主副文本 + 状态/时间 + 行操作", width: "span 3–12；主从页常为 280–360px", evidence: "P-001 / P-005 / P-014 / P-037" },
      { code: "TOOL", group: "数据与记录", name: "筛选工具栏", structure: "主搜索 + 常用筛选 + 已选摘要 + 视图/批量/新建操作", width: "span 12；必须紧贴作用对象", evidence: "P-006 / P-023 / P-026 / P-030 / P-040 / P-048" },
      { code: "FORM", group: "数据与记录", name: "表单分组", structure: "分组标题 + 说明 + 1–2 列字段 + 校验/协议", width: "span 12；短字段 span 6，长字段 span 12", evidence: "P-004 / P-035" },
      { code: "ENTRY", group: "入口与卡片", name: "功能入口", structure: "图标/插图 + 标题 + 说明 + 可选按钮", width: "紧凑入口 span 2–3；说明卡 span 6", evidence: "P-009 / P-013 / P-020 / P-038 / P-041" },
      { code: "CARD", group: "入口与卡片", name: "内容卡片", structure: "标题/封面 + 摘要 + 元信息 + 操作", width: "span 3/4/6；同组等高", evidence: "P-005 / P-008 / P-013 / P-020 / P-037" },
      { code: "EMPTY", group: "状态与任务", name: "容器空态", structure: "保留模块标题/工具栏/表头 + 局部插图 + 说明 + 可选 CTA", width: "占满原数据容器，不改变页面骨架", evidence: "P-024 / P-026 / P-029 / P-031 / P-033 / P-040 / P-044" },
      { code: "ACTION", group: "状态与任务", name: "固定操作栏", structure: "状态说明/协议在左 + 取消/提交/审批在右", width: "span 12；高度 56–64；可吸底", evidence: "P-014 / P-035" },
      { code: "ARTICLE", group: "状态与任务", name: "阅读正文", structure: "标题 + 正文节 + 嵌入表格/图表 + 页内目录", width: "正文 720–880；目录 200–240", evidence: "P-018 / P-019" },
      { code: "MODAL", group: "状态与任务", name: "模态任务", structure: "标题 + 分类/搜索 + 任务内容 + 底部操作", width: "简单 480–640；复杂 960–1200", evidence: "P-004 / P-011" },
      { code: "CANVAS", group: "状态与任务", name: "二维画布", structure: "工具栏 + 时间/空间坐标 + 可平移内容 + 局部弹层", width: "span 12；独立双向滚动", evidence: "P-004 / P-046" }
    ],
    compositions: [
      { id: "pure-info", name: "纯信息详情", category: "信息展示", evidence: "P-045", rule: "内容列受控居中；身份摘要先建立对象，上下分组属性使用两列 label/value，危险操作脱离信息卡并置底。", modules: [["section", "分组标题", 3, 8, 1, 1], ["identity", "ID 身份摘要", 3, 8, 2, 1], ["description", "DESC 两列属性", 3, 8, 3, 3], ["danger", "危险操作", 3, 8, 6, 1]] },
      { id: "settings-stack", name: "分组设置展示", category: "信息展示", evidence: "P-049", rule: "设置组通栏堆叠；组标题承载开关或编辑，内容区按 6+6 展示属性，简单布尔项单独一行。", modules: [["setting", "SET 周期信息 + 编辑", 1, 12, 1, 2], ["setting", "SET 年度设置 + Switch", 1, 12, 3, 3], ["setting", "SET 单行布尔项", 1, 12, 6, 1]] },
      { id: "identity-overview", name: "身份与关键摘要", category: "信息展示", evidence: "P-010 / P-022", rule: "身份信息保持通栏或主列顶部；关键数量使用开放指标带，提示/升级横幅紧随摘要，不另造大卡片。", modules: [["identity", "ID 企业/空间摘要", 1, 8, 1, 2], ["assistant", "辅助信息", 9, 4, 1, 2], ["metric", "METRIC 关键数量", 1, 8, 3, 2], ["notice", "NOTE 状态/升级", 1, 8, 5, 1]] },
      { id: "quota-matrix", name: "配额卡片矩阵", category: "指标与配额", evidence: "P-034", rule: "矩阵整体使用 bounded 容器；每张卡独立承载已用/总量、进度和操作，3 列稳定后再扩展行。", modules: [["notice", "NOTE 套餐状态", 3, 9, 1, 1], ["quota", "QUOTA", 3, 3, 2, 2], ["quota", "QUOTA", 6, 3, 2, 2], ["quota", "QUOTA", 9, 3, 2, 2], ["quota", "QUOTA", 3, 3, 4, 2], ["quota", "QUOTA", 6, 3, 4, 2], ["quota", "QUOTA", 9, 3, 4, 2]] },
      { id: "metric-table", name: "指标带 + 工具栏 + 表格", category: "数据管理", evidence: "P-023", rule: "局部对象导航与数据主区分列；指标带是表格的状态摘要，工具栏紧贴表头，分页属于表格尾部。", modules: [["localnav", "对象导航 · 2", 1, 2, 1, 6], ["metric", "METRIC 状态指标 · 10", 3, 10, 1, 2], ["toolbar", "TOOL 搜索/筛选/新建", 3, 10, 3, 1], ["table", "TABLE 数据表", 3, 10, 4, 2], ["pagination", "分页", 3, 10, 6, 1]] },
      { id: "chart-table", name: "图表解释 + 日志表格", category: "图表与数据", evidence: "P-040", rule: "上半区先给趋势和排行：主图 8、排行/空态 4；下半区用独立工具栏和通栏表格承载可追溯记录。", modules: [["filter", "全局时间筛选", 1, 12, 1, 1], ["chart", "CHART + LEGEND · 8", 1, 8, 2, 2], ["ranking", "RANK / EMPTY · 4", 9, 4, 2, 2], ["toolbar", "TOOL 日志筛选", 1, 12, 4, 1], ["table", "TABLE 日志", 1, 12, 5, 2]] },
      { id: "chart-ranking", name: "总量 + 趋势 + 排名", category: "图表与数据", evidence: "P-036", rule: "总量进度提供当前状态，筛选和图例属于趋势图头部；排名紧接图表用于解释贡献来源。", modules: [["quota", "QUOTA 总量进度", 1, 12, 1, 1], ["chart", "CHART + LEGEND 趋势", 1, 12, 2, 3], ["ranking", "RANK 成员排名", 1, 12, 5, 2]] },
      { id: "chart-matrix", name: "多图表分析矩阵", category: "图表与数据", evidence: "P-043 / P-044", rule: "页面级筛选置顶；每个图表拥有自己的标题、操作和图例。桌面 6+6，空态只替换对应绘图区。", modules: [["filter", "全局筛选 + 导出", 1, 12, 1, 1], ["chart", "CHART + LEGEND · 6", 1, 6, 2, 2], ["chart", "CHART + LEGEND · 6", 7, 6, 2, 2], ["chart", "CHART / EMPTY · 6", 1, 6, 4, 2], ["chart", "CHART / EMPTY · 6", 7, 6, 4, 2]] },
      { id: "kpi-charts", name: "KPI + 双图对比", category: "图表与数据", evidence: "P-047", rule: "KPI 先回答结果，两个等宽图表再解释分布与趋势；图例位于各自图表标题下，不共享悬空图例。", modules: [["kpi", "KPI · 3", 1, 3, 1, 2], ["kpi", "KPI · 3", 4, 3, 1, 2], ["kpi", "KPI · 3", 7, 3, 1, 2], ["kpi", "KPI · 3", 10, 3, 1, 2], ["chart", "CHART + LEGEND · 6", 1, 6, 3, 3], ["chart", "CHART + LEGEND · 6", 7, 6, 3, 3]] },
      { id: "mixed-overview", name: "8+4 混合概览", category: "综合概览", evidence: "P-022", rule: "主列 8/12 放身份、快捷入口和使用趋势；辅助列 4/12 纵向堆叠助手/配额与应用列表。两列模块不强求同高。", modules: [["identity", "ID + METRIC", 1, 8, 1, 2], ["assistant", "助手 / QUOTA", 9, 4, 1, 3], ["entry", "ENTRY 快捷入口", 1, 8, 3, 1], ["chart", "CHART + LEGEND", 1, 8, 4, 3], ["list", "LIST 应用管理", 9, 4, 4, 3]] },
      { id: "grouped-entry", name: "分组入口与能力卡", category: "入口与卡片", evidence: "P-038 / P-041", rule: "低频设置先分组再放入口；说明型入口用 6+6，升级区可通栏，能力点作为升级卡内部子模块。", modules: [["section", "分组标题", 3, 8, 1, 1], ["entry", "ENTRY · 6", 3, 4, 2, 1], ["entry", "ENTRY · 6", 7, 4, 2, 1], ["entry", "ENTRY · 6", 3, 4, 3, 1], ["entry", "ENTRY · 6", 7, 4, 3, 1], ["upgrade", "升级说明 + 4 能力点", 3, 8, 4, 3]] },
      { id: "portal-modules", name: "门户模块拼装", category: "入口与卡片", evidence: "P-009 / P-013", rule: "顶部使用输入/横幅承接首要任务；快捷入口使用轻量横排，推荐和应用内容再使用 3/4 列卡片阵列。", modules: [["hero", "AI 输入 / Banner", 1, 12, 1, 1], ["entry", "ENTRY 快捷动作 · 12", 1, 12, 2, 1], ["card", "CARD 推荐内容 · 8", 1, 8, 3, 2], ["recent", "LIST 最近访问 · 4", 9, 4, 3, 2], ["card", "CARD 应用宫格 · 12", 1, 12, 5, 2]] },
      { id: "form-table", name: "表格 + 分组表单任务", category: "任务流程", evidence: "P-035", rule: "先选可处理对象，再填写分组表单；提示属于当前步骤，提交与协议在独立操作区，不能混入表格行。", modules: [["tabs", "局部 Tab", 1, 12, 1, 1], ["notice", "NOTE 资格提示", 1, 12, 2, 1], ["table", "TABLE 可处理对象 / EMPTY", 1, 12, 3, 1], ["form", "FORM 发票信息", 1, 12, 4, 2], ["action", "ACTION 协议 + 提交", 1, 12, 6, 1]] },
      { id: "empty-preserved", name: "保留结构的空数据", category: "状态", evidence: "P-024 / P-026 / P-029 / P-033", rule: "空态只替换列表/表格数据体；页面头、筛选、表头和主要新建入口继续存在，避免用户失去上下文。", modules: [["tabs", "Tab / 对象导航", 1, 12, 1, 1], ["notice", "NOTE 可选", 1, 12, 2, 1], ["toolbar", "TOOL 筛选 / 新建", 1, 12, 3, 1], ["empty", "TABLE shell + EMPTY", 1, 12, 4, 3]] },
      { id: "master-detail", name: "对象列表 + 信息详情", category: "任务流程", evidence: "P-014 / P-015", rule: "对象列表是上下文模块而非页面导航；详情内继续使用属性组、记录表和状态区，流程操作固定在详情底部。", modules: [["list", "LIST 对象 · 3", 1, 3, 1, 6], ["description", "DESC 详情摘要 · 9", 4, 9, 1, 2], ["table", "TABLE 记录 · 9", 4, 9, 3, 2], ["action", "ACTION · 9", 4, 9, 5, 2]] },
      { id: "article-embed", name: "正文中的结构化模块", category: "内容", evidence: "P-018 / P-019", rule: "正文保持阅读宽度；表格和图表作为正文节内嵌模块，不突破文章列；页内目录独立窄列。", modules: [["article", "ARTICLE 正文 · 8", 2, 8, 1, 6], ["embedded", "正文内 TABLE / CHART", 3, 6, 3, 2], ["toc", "页内目录 · 3", 10, 3, 1, 6]] }
    ],
    countLayoutGroups: [
      { count: "1", title: "1 块内容", guide: "先决定通栏还是受控宽度，不默认把单块内容拉满。", patterns: [
        { name: "通栏 12", rows: [[12]], use: "表格、画布、主图", evidence: "P-006 / P-036 / P-046", confidence: "observed" },
        { name: "居中 8", rows: [[{ span: 8, start: 3 }]], use: "纯信息、设置、表单", evidence: "P-045", confidence: "observed" },
        { name: "阅读 6", rows: [[{ span: 6, start: 4 }]], use: "长文、说明", evidence: "P-019", confidence: "observed" }
      ] },
      { count: "2", title: "2 块内容", guide: "等权用 6+6；存在主次时才使用 8+4、4+8 或 3+9。", patterns: [
        { name: "等权 6 + 6", rows: [[6, 6]], use: "双图、双入口、双表单组", evidence: "P-038 / P-047", confidence: "observed" },
        { name: "主辅 8 + 4", rows: [[8, 4]], use: "主图 + 排行、主内容 + 说明", evidence: "P-022 / P-040", confidence: "observed" },
        { name: "辅主 4 + 8", rows: [[4, 8]], use: "目录/列表 + 主内容", evidence: "P-014 / P-019", confidence: "observed" },
        { name: "导航详情 3 + 9", rows: [[3, 9]], use: "对象列表 + 详情", evidence: "P-014 / P-015", confidence: "observed" }
      ] },
      { count: "3", title: "3 块内容", guide: "同级三块优先 4+4+4；有主模块时使用 6+3+3；有阅读顺序时采用 1+2。", patterns: [
        { name: "三等分 4 + 4 + 4", rows: [[4, 4, 4]], use: "KPI、配额、标准卡片", evidence: "P-034 / P-044", confidence: "observed" },
        { name: "一主两辅 6 + 3 + 3", rows: [[6, 3, 3]], use: "主摘要 + 两个辅助指标", evidence: "P-022", confidence: "inferred" },
        { name: "先主后双 12 / 6 + 6", rows: [[12], [6, 6]], use: "总览 + 两个解释模块", evidence: "P-036 / P-047", confidence: "inferred" },
        { name: "先双后明细 6 + 6 / 12", rows: [[6, 6], [12]], use: "双图 + 通栏明细", evidence: "P-040 / P-047", confidence: "inferred" }
      ] },
      { count: "4", title: "4 块内容", guide: "标准卡片/KPI 使用四等分；信息量大时改为 2×2，主模块可单独占首行或末行。", patterns: [
        { name: "四等分 3 × 4", rows: [[3, 3, 3, 3]], use: "KPI、快捷入口", evidence: "P-013 / P-042 / P-047", confidence: "observed" },
        { name: "两行 6 + 6", rows: [[6, 6], [6, 6]], use: "图表、说明型入口", evidence: "P-038 / P-043", confidence: "observed" },
        { name: "主块 + 三块 12 / 4×3", rows: [[12], [4, 4, 4]], use: "总览/提示 + 三个子模块", evidence: "P-044", confidence: "inferred" },
        { name: "三块 + 明细 4×3 / 12", rows: [[4, 4, 4], [12]], use: "摘要 + 通栏表格/趋势", evidence: "P-023 / P-044", confidence: "inferred" }
      ] },
      { count: "5", title: "5 块内容", guide: "先确认是否必须等宽。相同卡片保持列宽，允许末行留空；只有内容可伸展时才把末行铺满。", patterns: [
        { name: "等宽 3 + 2", rows: [[4, 4, 4], [4, 4]], use: "五张同级标准卡，末行左对齐", evidence: "P-038", confidence: "observed" },
        { name: "铺满 3 + 2", rows: [[4, 4, 4], [6, 6]], use: "内容可伸展，第二行允许变宽", evidence: "P-038", confidence: "inferred" },
        { name: "铺满 2 + 3", rows: [[6, 6], [4, 4, 4]], use: "前两块信息更重", evidence: "P-038 / P-044", confidence: "inferred" },
        { name: "主块 + 四块 12 / 3×4", rows: [[12], [3, 3, 3, 3]], use: "主任务/横幅 + 四项入口", evidence: "P-013 / P-022", confidence: "observed" }
      ] },
      { count: "6", title: "6 块内容", guide: "标准模块用 3×2；宽内容用 2×3；只有紧凑指标或图标入口可以一行放 6 块。", patterns: [
        { name: "三列两行", rows: [[4, 4, 4], [4, 4, 4]], use: "配额、标准卡片", evidence: "P-034", confidence: "observed" },
        { name: "两列三行", rows: [[6, 6], [6, 6], [6, 6]], use: "图表、说明型卡片", evidence: "P-043 / P-044", confidence: "observed" },
        { name: "紧凑六列", rows: [[2, 2, 2, 2, 2, 2]], use: "单值指标、图标快捷入口", evidence: "P-013 / P-022", confidence: "observed" },
        { name: "四块 + 两块铺满", rows: [[3, 3, 3, 3], [6, 6]], use: "四项摘要 + 两个主分析", evidence: "P-047", confidence: "observed" }
      ] },
      { count: "7", title: "7 块内容", guide: "相同卡片优先 4+3 且保持等宽；若第二行需要铺满，必须确认不会误导模块权重。", patterns: [
        { name: "等宽 4 + 3", rows: [[3, 3, 3, 3], [3, 3, 3]], use: "七张同级入口/卡片", evidence: "P-013 / P-042", confidence: "inferred" },
        { name: "铺满 4 + 3", rows: [[3, 3, 3, 3], [4, 4, 4]], use: "第二行内容允许更宽", evidence: "P-042", confidence: "inferred" },
        { name: "主块 + 紧凑六块", rows: [[12], [2, 2, 2, 2, 2, 2]], use: "主说明/趋势 + 六个快捷入口", evidence: "P-013 / P-022", confidence: "observed" }
      ] },
      { count: "8", title: "8 块内容", guide: "入口/KPI 优先 4+4；信息更重可 3+3+2，或采用四行双列。", patterns: [
        { name: "四列两行", rows: [[3, 3, 3, 3], [3, 3, 3, 3]], use: "入口、KPI、应用卡", evidence: "P-013 / P-042", confidence: "observed" },
        { name: "三列 + 三列 + 双列", rows: [[4, 4, 4], [4, 4, 4], [6, 6]], use: "混合信息量模块", evidence: "P-034 / P-042", confidence: "inferred" },
        { name: "双列四行", rows: [[6, 6], [6, 6], [6, 6], [6, 6]], use: "说明型入口、图表", evidence: "P-038 / P-043", confidence: "inferred" }
      ] },
      { count: "9", title: "9 块内容", guide: "九块标准内容天然适合 3×3；若含主模块，使用 1+4+4。", patterns: [
        { name: "三列三行", rows: [[4, 4, 4], [4, 4, 4], [4, 4, 4]], use: "配额、应用、指标", evidence: "P-034 / P-042", confidence: "observed" },
        { name: "四 + 三 + 二铺满", rows: [[3, 3, 3, 3], [4, 4, 4], [6, 6]], use: "逐层增加模块宽度", evidence: "P-042", confidence: "inferred" },
        { name: "主块 + 四 + 四", rows: [[12], [3, 3, 3, 3], [3, 3, 3, 3]], use: "主说明/总量 + 八个子项", evidence: "P-034 / P-042", confidence: "inferred" }
      ] },
      { count: "10+", title: "10 块及更多", guide: "不要为每个总数发明新栅格；按卡片信息量选择固定列宽，剩余卡片保持同宽并左对齐。", patterns: [
        { name: "紧凑型：每行 6", rows: [[2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2]], use: "图标入口、单值指标", evidence: "P-013 / P-022", confidence: "observed" },
        { name: "标准型：每行 4", rows: [[3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3]], use: "应用卡、KPI", evidence: "P-013 / P-042", confidence: "observed" },
        { name: "配额型：每行 3", rows: [[4, 4, 4], [4, 4, 4], [4, 4, 4]], use: "配额、设置入口", evidence: "P-034 / P-038", confidence: "observed" },
        { name: "说明型：每行 2", rows: [[6, 6], [6, 6], [6, 6]], use: "长说明入口、图表", evidence: "P-038 / P-043", confidence: "observed" }
      ] }
    ],
    entryGridModes: [
      { name: "紧凑图标入口", columns: 6, span: 2, min: "144–160px", anatomy: "图标 + 短标题；说明不超过 1 行", evidence: "P-013 / P-022" },
      { name: "标准应用卡", columns: 4, span: 3, min: "220–240px", anatomy: "图标/封面 + 标题 + 短摘要 + 元信息", evidence: "P-013 / P-020" },
      { name: "配额 / 指标卡", columns: 3, span: 4, min: "240–280px", anatomy: "标题 + 数值 + 进度/比较 + 操作", evidence: "P-034 / P-042" },
      { name: "说明型入口", columns: 2, span: 6, min: "360–420px", anatomy: "图标/插图 + 标题 + 2–3 行说明 + 操作", evidence: "P-038 / P-041" },
      { name: "列表型入口", columns: 1, span: 12, min: "100%", anatomy: "对象标识 + 主副文本 + 状态 + 行操作", evidence: "P-005 / P-037" }
    ],
    responsiveMatrix: [
      ["属性描述组", "2–4 列字段", "2 列字段", "1–2 列", "单列；标签在值上方"],
      ["开放指标带", "6 / 4 / 3 项", "4 / 3 项", "2 项换行", "1–2 项；禁止压缩字号"],
      ["KPI / 配额卡", "4 / 3 列", "3 / 2 列", "2 列", "1 列或摘要横滑"],
      ["主图 + 辅助解释", "8 + 4", "8 + 4 / 12", "上下堆叠", "主图 → 排行/摘要"],
      ["图表矩阵", "6 + 6", "6 + 6", "单列", "单列；图例移到图下"],
      ["图表 + 表格", "上下通栏或 8+4 后接 12", "保持", "上下堆叠", "图表摘要 → 表格入口"],
      ["工具栏 + 表格", "全量筛选 + 表格", "次要操作入更多", "筛选 Drawer + 容器滚动", "关键字段卡片/行详情"],
      ["功能入口 / 内容卡", "6 / 4 / 3 列", "4 / 3 列", "2 列", "1 列"],
      ["主从详情", "3 + 9", "3 + 9", "列表 Drawer + 详情", "列表页 → 详情页"],
      ["分组表单", "2 列短字段", "2 列", "单列", "单列 + 操作吸底"],
      ["空态", "保留原容器", "保留原容器", "保留标题/筛选", "保留主操作；空态不替换整页"]
    ],
    screenshotInventory: [
      ["P-001", "机器人消息流", "对象 LIST → 消息 LIST → 输入 ACTION", "会话三栏"],
      ["P-002", "安全登录通知", "对象 LIST → 状态 NOTE/CARD", "消息状态"],
      ["P-003", "机器人推广消息", "富媒体 CARD → 双 ACTION", "消息卡"],
      ["P-004", "日历创建日程", "CANVAS → MODAL 双栏 FORM → ACTION", "画布任务"],
      ["P-005", "预约活动", "Tab → CARD/LIST", "内容列表"],
      ["P-006", "云文档列表", "ENTRY 快捷创建 → TOOL → TABLE → 分页", "数据管理"],
      ["P-007", "云文档新建菜单", "P-006 + 创建菜单", "数据管理"],
      ["P-008", "云文档画廊", "TOOL/分类 → CARD 网格", "卡片目录"],
      ["P-009", "多维表格首页", "AI 输入 → ENTRY → LIST 最近", "门户模块"],
      ["P-010", "多维表格空间", "ID Banner → 成员 ACTION → TABLE", "身份概览"],
      ["P-011", "模板中心", "MODAL：分类 → 搜索 → CARD 网格", "模态目录"],
      ["P-012", "视频会议首页", "ENTRY 宫格 → EMPTY", "入口空态"],
      ["P-013", "工作台", "NOTE/Banner → ENTRY → CARD 推荐 → CARD 应用", "门户模块"],
      ["P-014", "审批中心", "对象 LIST → DESC → TABLE 记录 → ACTION", "主从详情"],
      ["P-015", "通讯录", "分类 LIST → 面包屑 → 成员 LIST", "主从列表"],
      ["P-016", "产品套餐", "METRIC/QUOTA → 价格 CARD → 对比入口", "配额商业化"],
      ["P-017", "任务列表", "树/分组 → TOOL → 高密度 TABLE", "数据管理"],
      ["P-018", "知识文档加载中", "文档树 → ARTICLE → 局部 Loading", "阅读内容"],
      ["P-019", "知识文档", "文档树 → ARTICLE + 页内目录 → 嵌入 TABLE", "正文嵌入"],
      ["P-020", "应用中心", "搜索/分类 TOOL → 方案 CARD → 应用 CARD", "卡片目录"],
      ["P-021", "项目模板介绍", "HERO → 产品截图 → 图文能力节", "介绍内容"],
      ["P-022", "管理后台概览", "ID/METRIC + ENTRY + CHART/LEGEND｜QUOTA + LIST", "8+4 混合概览"],
      ["P-023", "成员与部门", "对象导航 → METRIC → TOOL → TABLE → 分页", "指标表格"],
      ["P-024", "角色管理空态", "对象 LIST → EMPTY + CTA", "主从空态"],
      ["P-025", "单位管理介绍", "HERO → 能力节 → FAQ → 对比 TABLE", "介绍内容"],
      ["P-026", "用户组空态", "Tab → TOOL → TABLE shell + EMPTY", "保留结构空态"],
      ["P-027", "字段管理", "Tab → 分类折叠 → TOOL/TABLE", "分组表格"],
      ["P-028", "人事套件介绍", "HERO → 交错图文 CARD", "介绍内容"],
      ["P-029", "会议室管理空态", "组织 LIST → TOOL → TABLE shell + EMPTY", "主从空态"],
      ["P-030", "应用管理", "TOOL → 已安装 TABLE → 推荐 TABLE", "多表格分区"],
      ["P-031", "工作台设置空态", "Tab → EMPTY + 新增 ACTION", "居中引导"],
      ["P-032", "定制工作台介绍", "HERO → 能力节 → 案例 CARD", "介绍内容"],
      ["P-033", "我的产品空态", "NOTE → TOOL → TABLE shell + EMPTY", "保留结构空态"],
      ["P-034", "权益数据", "NOTE 套餐 → QUOTA 卡片矩阵", "配额矩阵"],
      ["P-035", "发票申请", "Tab → NOTE → TABLE/EMPTY → FORM → ACTION", "表格表单任务"],
      ["P-036", "存储概览", "QUOTA 总量 → TOOL → CHART/LEGEND → RANK", "趋势排名"],
      ["P-037", "存储清理", "大 CARD/LIST → 单项 ACTION", "操作卡列表"],
      ["P-038", "成员权限", "分组 ENTRY → 升级 NOTE → 能力 ENTRY", "分组入口"],
      ["P-039", "账号安全", "HERO → 安全能力 CARD", "介绍内容"],
      ["P-040", "链接安全", "筛选 → CHART/LEGEND + RANK/EMPTY → TOOL → TABLE/EMPTY", "图表日志"],
      ["P-041", "日志审计", "居中 ENTRY 卡片", "入口目录"],
      ["P-042", "数据概览", "分组 KPI 卡片矩阵", "指标矩阵"],
      ["P-043", "成员活跃数据", "Tab → TOOL → 2 列 CHART/LEGEND 矩阵", "图表矩阵"],
      ["P-044", "会议数据", "Tab → TOOL → KPI → RANK/EMPTY → CHART/EMPTY", "多层分析"],
      ["P-045", "企业信息", "ID → DESC 两列属性 → 编辑/危险 ACTION", "纯信息详情"],
      ["P-046", "项目计划表示例", "CANVAS/TABLE：分组树 + 人员 + 日期", "二维数据表"],
      ["P-047", "指标追踪示例", "KPI 4 列 → CHART/LEGEND 6+6", "KPI 双图"],
      ["P-048", "企业知识库", "Tab → TOOL → TABLE → 分页", "数据管理"],
      ["P-049", "OKR 设置", "SET 分组 → DESC → Switch/编辑", "分组设置"]
    ]
  };
})();
