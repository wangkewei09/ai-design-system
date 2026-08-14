(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var imagePreviewSpec = H.imagePreviewSpec;
        return row("使用规则与设计原则", [
          cell("完整、清晰展示并提供直觉反馈", imagePreviewSpec({}))
        ], "需要展示、预览图片时使用；每项操作必须产生明确反馈") + row("组成要素", [
          cell("缩略图 / 预览窗口 / 图片 / 基础操作 / 自定义操作 / 关闭", '<div class="image-preview-anatomy">' + imagePreviewSpec({}) + '<ol><li>缩略图</li><li>预览窗口</li><li>预览图片</li><li>基础操作</li><li>自定义操作</li><li>关闭按钮</li></ol></div>')
        ]) + row("控件类型 · 缩略图", [
          cell("矩形", '<button class="source-thumbnail is-rect" data-image-open>' + icon("image") + "</button>"),
          cell("圆角矩形", '<button class="source-thumbnail is-rounded" data-image-open>' + icon("image") + "</button>"),
          cell("圆形", '<button class="source-thumbnail is-circle" data-image-open>' + icon("person") + "</button>")
        ], "按照原图长宽等比缩放；形状按场景选择") + row("控件类型 · 带有操作的缩略图", [
          cell("Hover 显示居中操作和 Mask", '<button class="source-thumbnail is-operation" data-image-open>' + icon("image") + '<span><i>' + icon("visibility") + '</i><i>' + icon("delete") + "</i></span></button>"),
          cell("操作常驻", '<button class="source-thumbnail is-operation is-always" data-image-open>' + icon("image") + '<span><i>' + icon("visibility") + '</i><i>' + icon("download") + "</i></span></button>")
        ]) + row("控件类型 · 预览窗口", [
          cell("Modal · 80% Black 遮罩", '<div class="preview-window-demo is-modal">' + imagePreviewSpec({ mode: "modal" }) + "</div>", "is-wide"),
          cell("Native 独立窗口", '<div class="preview-window-demo is-native"><header><i></i><i></i><i></i><span>Image Preview</span></header>' + imagePreviewSpec({ mode: "native" }) + "</div>", "is-wide")
        ]) + row("预览操作", [
          cell("上一张 / 下一张 / 计数", imagePreviewSpec({})),
          cell("缩小 / 放大 / 比例 / 适配 / 翻转 / 下载", imagePreviewSpec({ navigation: false })),
          cell("三组操作用分割线分区", '<div class="preview-toolbar-breakdown"><button>' + icon("chevron_left") + '</button><button>' + icon("chevron_right") + '</button><i></i><button>' + icon("zoom_out") + '</button><span>40%</span><button>' + icon("zoom_in") + '</button><i></i><button>' + icon("rotate_left") + '</button><button>' + icon("download") + "</button></div>")
        ], "Modal 的关闭按钮必选，其它操作可选；Native 的窗口关闭必选") + row("交互说明 · 缩略图操作", [
          cell("Expandable", '<button class="source-thumbnail is-rounded" data-image-open>' + icon("zoom_in") + "</button>"),
          cell("Hover", '<button class="source-thumbnail is-rounded is-hover" data-image-open>' + icon("zoom_in") + "</button>"),
          cell("Press", '<button class="source-thumbnail is-rounded is-pressed" data-image-open>' + icon("zoom_in") + "</button>"),
          cell("Disabled", '<button class="source-thumbnail is-rounded" disabled>' + icon("image") + "</button>"),
          cell("With operation", '<button class="source-thumbnail is-operation is-always" data-image-open>' + icon("image") + '<span><i>' + icon("visibility") + "</i></span></button>")
        ], "可预览图片 Hover 光标为放大；操作按钮提供 Hover、Press、Disabled") + row("交互说明 · 打开、关闭预览窗口", [
          cell("点击缩略图打开 / 遮罩或关闭按钮退出", '<div class="image-open-demo" data-image-demo><button class="source-thumbnail is-rounded" data-image-open>' + icon("image") + '</button><div class="image-demo-overlay" hidden data-image-overlay>' + imagePreviewSpec({}) + "</div></div>"),
          cell("Native 遵循操作系统窗口交互", '<div class="preview-window-demo is-native"><header><i></i><i></i><i></i></header>' + imagePreviewSpec({ mode: "native" }) + "</div>")
        ]) + row("交互说明 · 操作状态", [
          cell("Normal", imagePreviewSpec({ state: "normal" })), cell("Hover", imagePreviewSpec({ state: "hover" })), cell("Press", imagePreviewSpec({ state: "pressed" })), cell("Disabled", imagePreviewSpec({ state: "disabled", disabled: true }))
        ], "浮层和 Native 按钮均覆盖 Hover、Press、Disabled") + row("预览图片前后导航", [
          cell("常规翻页 · 显示 2/7", imagePreviewSpec({ current: 2, total: 7 })),
          cell("图片总量未知 · 不显示总数", imagePreviewSpec({ count: false }))
        ], "可通过左右箭头按钮和键盘方向键导航") + row("预览图片缩放", [
          cell("每次 ±10%", imagePreviewSpec({ navigation: false })),
          cell("适配屏幕 / 1:1 切换", imagePreviewSpec({ navigation: false, state: "fit" })),
          cell("超出可视区后拖拽或滚动", imagePreviewSpec({ navigation: false, state: "zoomed" }))
        ], "图片打开时先按适配规则确定默认大小；手动缩放可超出图片区域") + row("快捷键", [
          cell("← / → 前后导航", '<div class="shortcut-row"><kbd>←</kbd><kbd>→</kbd><span>Navigate</span></div>'),
          cell("↓ / ↑ 或 Cmd+滚轮缩放", '<div class="shortcut-row"><kbd>↓</kbd><kbd>↑</kbd><span>Zoom</span></div>'),
          cell("Esc 关闭", '<div class="shortcut-row"><kbd>Esc</kbd><span>Close</span></div>')
        ]) + row("尺寸、适配规则 · 浮层", [
          cell("四周安全区 72px", '<div class="preview-safe-area">' + imagePreviewSpec({}) + '<span>72px</span></div>', "is-wide"),
          cell("无法 1:1 时等比缩放，一边填满区域", imagePreviewSpec({ state: "fit" })),
          cell("可 1:1 时居中展示", imagePreviewSpec({ state: "one-to-one" }))
        ]) + row("尺寸、适配规则 · Native", [
          cell("默认 720×490 / 图片居中 1:1", '<div class="preview-native-size"><div class="preview-window-demo is-native"><header><i></i><i></i><i></i></header>' + imagePreviewSpec({ mode: "native", navigation: false }) + "</div><span>720 × 490</span></div>", "is-wide")
        ]);
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantOptions = [
    { value: "single", label: "Single 单图" },
    { value: "gallery", label: "Gallery 多图" },
    { value: "inline", label: "Inline 嵌入式" }
  ];
  var variantCategories = { single: "单图预览", gallery: "多图预览", inline: "嵌入式预览" };
  var variantDescriptions = {
    single: "单张图片的 Modal 预览，只保留工具栏与关闭请求，不显示分页。",
    gallery: "多图 Modal 预览，保留前后翻页、当前位置、工具栏和关闭请求。",
    inline: "嵌入页面内容区域的多图预览，保留分页和工具栏，不创建关闭按钮。"
  };

  function invalidSelectionReason(selection) {
    if (selection.variant === "single" && selection.current !== "1") return "Single 只允许第 1 张；请先把当前位置切换为 1";
    return "";
  }

  function resolveSelection(selection) {
    var error = invalidSelectionReason(selection);
    if (error) throw new Error(error);
    var current = Number(selection.current);
    return {
      category: variantCategories[selection.variant],
      label: variantOptions.find(function (item) { return item.value === selection.variant; }).label + " · " + (selection.state === "zoomed" ? "Zoomed" : "Default") + (selection.variant === "single" ? "" : " · " + current + "/6"),
      description: variantDescriptions[selection.variant] + " Hover / Pressed 通过真实按钮操作到达；源码未实现的 Loading / Error / 全局 Disabled 不公开为 props。",
      interaction: selection.variant === "single"
        ? "操作缩放、适配、旋转、下载与关闭；每次真实结果只转发一个公开 b2b:* 事件。"
        : "点击或键盘激活分页与工具栏；当前位置、AI 代码和参数会跟随 b2b:image-preview-page-change 同步。",
      props: { variant: selection.variant, current: current, state: selection.state },
      parameterKeys: ["variant", "current", "state"]
    };
  }

  var docsConfig = {
    id: "C-37",
    title: "Image Preview 图片预览",
    introduction: "用于查看单图、多图或嵌入式图片预览。Renderer 直接调用 H.imagePreviewSpec()，负责源码 anatomy、样式、工具栏、分页、焦点与 ARIA，并把真实交互结果转发为公开事件。",
    categories: [
      { name: "单图预览", description: "Modal 舞台用于单张图片，保留工具栏和关闭请求，不显示分页。" },
      { name: "多图预览", description: "Modal 舞台显示 1—6 的当前位置，并提供前后翻页与关闭请求。" },
      { name: "嵌入式预览", description: "在页面内容区直接展示多图舞台，不生成 Modal 关闭按钮。" }
    ],
    variants: variantOptions.map(function (item) { return { key: item.value, label: item.label, category: variantCategories[item.value] }; }),
    controlsEyebrow: "全部变体与真实交互",
    controlsHeading: "按维度选择，操作真实 Image Preview",
    controlGroups: [
      { key: "variant", label: "类型", options: variantOptions },
      { key: "current", label: "当前位置", options: [1, 2, 3, 4, 5, 6].map(function (value) { return { value: String(value), label: String(value) }; }) },
      { key: "state", label: "初始视图", note: "Hover / Pressed 请直接操作工具栏", options: [{ value: "default", label: "Default" }, { value: "zoomed", label: "Zoomed" }] }
    ],
    initialSelection: { variant: "gallery", current: "2", state: "default" },
    variantCoverage: variantOptions.map(function (item) { return item.value; }),
    isSelectionAllowed: function (selection) { return !invalidSelectionReason(selection); },
    invalidSelectionReason: invalidSelectionReason,
    resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection) {
      if (name !== "b2b:image-preview-page-change") return selection;
      selection.current = String(event.detail.current);
      return selection;
    },
    events: ["b2b:image-preview-transform", "b2b:image-preview-page-change", "b2b:image-preview-close-request", "b2b:image-preview-download-request"],
    slotSelector: "#image-preview-slot"
  };

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-37"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-37"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-37"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-37"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) {
      return current === docsRevision ? result : [];
    });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-37", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
