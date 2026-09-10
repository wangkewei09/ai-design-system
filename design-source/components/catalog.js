(function registerComponentContracts() {
  "use strict";
  var D = window.B2BDesignSource;

  function list(value) {
    return value.split("|");
  }

  var motionReferences = {
    "C-01": {
      source: "Arco Design Vue · Button",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/button/style/index.less",
      rule: "按钮本体仅过渡文字、背景、边框与焦点阴影；Hover、Active 和切换态均不得产生 translate、scale 或布局位移。"
    },
    "C-02": {
      source: "Arco Design Vue · Button",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/button/style/index.less",
      rule: "Hover 只过渡文字、背景、边框与焦点阴影；禁止 translate、scale 或任何布局位移。"
    },
    "C-03": {
      source: "Arco Design Vue · Button / Link",
      url: "https://github.com/arco-design/arco-design-vue/tree/main/packages/web-vue/components",
      rule: "Button_Text 只过渡文字与交互背景，Button_Link 只过渡文字颜色，Link 在 Hover 显示下划线；所有类型均不位移。"
    },
    "C-04": {
      source: "Arco Design Vue · Button / Tooltip / Dropdown",
      url: "https://github.com/arco-design/arco-design-vue/tree/main/packages/web-vue/components",
      rule: "图标按钮仅过渡背景、边框、图标色与焦点阴影；Tooltip 独立淡入，菜单展开后触发按钮保持强调视觉，所有几何位置稳定。"
    },
    "C-05": {
      source: "Arco Design Vue · Button",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/button/style/index.less",
      rule: "全圆角按钮复用基础按钮的 Hover、Active、Focus 与 Disabled 过渡，不增加位移、缩放或营销装饰动效。"
    },
    "C-07": {
      source: "Arco Design Vue · Button / Trigger / Dropdown",
      url: "https://github.com/arco-design/arco-design-vue/tree/main/packages/web-vue/components",
      rule: "按钮本体只过渡背景、颜色与阴影且不位移；子操作通过透明度与纵向位移展开；Hover 只展示 Tooltip，Click 才展开操作。"
    },
    "C-06": {
      source: "Arco Design Vue · Button Group",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/button/style/index.less",
      rule: "相邻区段圆角归零并保留 1px 语义分隔；主动作与菜单触发器始终同高、同基线。"
    },
    "C-08": {
      source: "Arco Design Vue · Dropdown",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/dropdown/style/index.less",
      rule: "触发器不位移；浮层独立淡入与轻微缩放，支持点击或移入展开、点击外部与 Escape 收起。"
    },
    "C-11": {
      source: "Arco Design Vue · Checkbox",
      url: "https://github.com/arco-design/arco-design-vue/blob/main/packages/web-vue/components/checkbox/style/index.less",
      rule: "勾选与半选图形从中心缩放出现，使用 overshoot 缓动；Hover 只更新边框与背景，控件几何尺寸不发生位移。"
    },
    "C-31": {
      source: "Arco Design Vue · Upload",
      url: "https://arco.design/vue/component/upload",
      rule: "选择或拖入文件后以有限进度反馈上传状态；文件类型图标保持静止，进度完成后切换为预览、下载和删除操作，取消与失败均提供明确恢复路径。"
    },
    "C-39": {
      source: "Arco Design Vue · Popconfirm",
      url: "https://arco.design/vue/component/popconfirm",
      rule: "点击触发器切换气泡；取消、确认、点击外部与 Escape 均收起并恢复焦点。浮层独立淡入与轻微缩放，确认加载时保持卡片宽度稳定。"
    },
    "C-42": {
      source: "Arco Design Vue · Tag",
      url: "https://arco.design/vue/component/tag",
      rule: "可关闭标签以淡出、轻微缩放和宽度收拢完成离场；可选择标签通过 aria-pressed 同步选中态；新增标签以有限缩放淡入，所有状态保持行高与相邻布局连续。"
    },
    "C-43": {
      source: "Arco Design Vue · Timeline",
      url: "https://arco.design/vue/component/timeline",
      rule: "节点与连接线保持稳定几何，时间轴内容只读展示；仅独立折叠控件响应操作，折叠项以透明度、纵向位移和真实高度过渡展开，加载节点持续旋转。"
    }
  };

  var configs = D.componentContractConfigs || [];

  var completedThrough = 51;
  var inProgressId = "";

  configs.forEach(function (cfg, index) {
    var source = D.evidence.find(function (item) { return item.id === cfg[0]; });
    var originalComponent = cfg[0] === "C-52";
    var sourceTitle = originalComponent ? cfg[1] : source.file.replace(/\.png$/i, "");
    var pendingCurrentReview = cfg[0] === "C-10" || originalComponent;
    D.components.push({
      id: cfg[0],
      name: sourceTitle,
      semanticName: originalComponent ? cfg[1] : source.name,
      sourceTitle: sourceTitle,
      englishName: cfg[1],
      category: originalComponent ? "AI" : source.category,
      sources: originalComponent ? [] : [cfg[0]],
      purpose: cfg[2],
      preview: cfg[3],
      anatomy: list(cfg[4]),
      variants: list(cfg[5]),
      sizes: list(cfg[6]),
      states: list(cfg[7]),
      evidenceNotes: cfg[8],
      tokens: list(cfg[9]),
      behavior: cfg[2] + " " + cfg[8],
      accessibility: ["具备可访问名称", "Focus-visible 清晰可见", "状态不只依赖颜色", "键盘可完成主要操作"],
      usage: {
        allowed: [cfg[2]],
        prohibited: ["纯装饰使用", "没有定义行为的伪交互", "脱离组件契约自行拼接近似样式"]
      },
      responsive: "桌面按源图规格复刻；窄屏保留核心任务，未有直接证据的变化标记 provisional。",
      futureMapping: "暂不启用（原生 HTML/CSS/JS 作为实现真相）",
      motionReference: motionReferences[cfg[0]] || null,
      confidence: originalComponent ? "provisional" : source.confidence,
      restoration: {
        sequence: index + 1,
        status: pendingCurrentReview ? "in-progress" : (index + 1 <= completedThrough ? "completed" : (cfg[0] === inProgressId ? "in-progress" : "queued")),
        checks: !pendingCurrentReview && index + 1 <= completedThrough ? {
          inventory: true,
          visual: true,
          motion: true,
          desktop: true,
          mobileKeyboard: true
        } : {
          inventory: false,
          visual: false,
          motion: false,
          desktop: false,
          mobileKeyboard: false
        }
      },
      auditStatus: pendingCurrentReview ? "in-progress" : (index + 1 <= completedThrough ? "implemented" : (cfg[0] === inProgressId ? "in-progress" : "queued"))
    });
  });

  D.componentRestoration = {
    method: ["逐张源图盘点", "全量视觉复刻", "Arco 对应动效", "桌面截图对比", "移动与键盘验收"],
    acceptance: "五项检查全部通过后才标记 completed，并将下一组件切换为 in-progress。",
    items: D.components.filter(function(item){return item.id !== "C-52";}).map(function (item) {
      return {
        id: item.id,
        title: item.name,
        sequence: item.restoration.sequence,
        status: item.restoration.status,
        checks: item.restoration.checks
      };
    })
  };

  D.components.forEach(function (item) {
    D.registerComponent(item.id, { contract: item });
  });
})();
