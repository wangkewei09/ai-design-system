(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var sourcePlaceholder = H.sourcePlaceholder;
        return row("使用规则", [
          cell("局部小容器无内容可显示", sourcePlaceholder({ variant: "default", icon: "image" }))
        ], "正常应显示内容但因某种原因无法显示时使用；不替代页面级空状态") + row("控件类型 · 类型总览", [
          cell("加载失败占位符", sourcePlaceholder({ variant: "failure", icon: "broken_image" })),
          cell("默认图片占位符", sourcePlaceholder({ variant: "default", icon: "image" }))
        ]) + row("加载失败占位符", [
          cell("无法预览", '<div class="placeholder-preview-card"><div class="source-placeholder is-failure">' + icon("broken_image") + '</div><strong>123.pdf</strong><span>Load failure</span></div>'),
          cell("上传文件失败", '<div class="placeholder-file-row"><div class="source-placeholder is-failure">' + icon("description") + "</div><span><strong>123.pdf</strong><small>无法预览</small></span></div>")
        ], "用于预览图加载失败、上传文件失败等异常场景") + row("默认图片占位符", [
          cell("偶现无图片", '<div class="placeholder-product"><div class="source-placeholder is-default">' + icon("image") + '</div><span>Product name Product name…</span><button>Menu</button></div>'),
          cell("列表缩略图", '<div class="placeholder-list">' + [1,2,3].map(function () { return '<div class="placeholder-product"><div class="source-placeholder is-default">' + icon("image") + '</div><span>Product name Product name…</span><button>Menu</button></div>'; }).join("") + "</div>")
        ], "仅适用于偶现的无图片场景") + row("通用样式规则 · 尺寸", [
          cell("默认 36px", '<div class="placeholder-size-row">' + ["image","description","person","insert_drive_file"].map(function (name) { return '<div class="source-placeholder is-default" style="--placeholder-size:36px">' + icon(name) + "</div>"; }).join("") + "</div>"),
          cell("随容器自定义", '<div class="placeholder-size-row"><div class="source-placeholder is-default" style="--placeholder-size:24px">' + icon("image") + '</div><div class="source-placeholder is-default" style="--placeholder-size:48px">' + icon("image") + '</div><div class="source-placeholder is-default" style="--placeholder-size:64px">' + icon("image") + "</div></div>")
        ]) + row("通用样式规则 · 颜色与自定义", [
          cell("N400 / 常规背景", sourcePlaceholder({ variant: "default", icon: "image" })),
          cell("品牌自定义", sourcePlaceholder({ variant: "custom", icon: "image" }))
        ], "默认图标色 N400；允许按品牌和容器背景自定义，但保持无内容语义");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var placeholderVariants = ["default", "failure", "custom"];
  var placeholderLabels = { default: "默认资源", failure: "加载失败", custom: "品牌自定义" };
  function resolveSelection(selection) {
    return {
      category: selection.variant === "failure" ? "异常占位" : "资源占位",
      label: placeholderLabels[selection.variant] + " · " + selection.size + "px",
      description: "默认使用图片图标，加载失败使用无背景的破图图标；品牌自定义可选择其他图标，统一保持灰色。",
      interaction: "静态语义组件；role=img 与 aria-label 描述缺失资源。",
      props: { variant: selection.variant, icon: selection.variant === "custom" ? selection.icon : selection.variant === "failure" ? "broken_image" : "image", size: Number(selection.size), label: placeholderLabels[selection.variant] },
      parameterKeys: selection.variant === "custom" ? ["variant", "icon", "size", "label"] : ["variant", "size", "label"]
    };
  }
  var docsConfig = {
    id: "C-38", title: "Placeholder 占位符",
    introduction: "在局部资源缺失或加载失败时维持容器结构。生产 Renderer 只映射 default、failure、custom 三类真实源码能力。",
    categories: [{ name: "资源占位", description: "默认与品牌自定义形态维持图片或文件位置。" }, { name: "异常占位", description: "failure 明确表达资源加载或预览失败。" }],
    variants: placeholderVariants.map(function (variant) { return { key: variant, label: placeholderLabels[variant], category: variant === "failure" ? "异常占位" : "资源占位" }; }),
    controlsEyebrow: "全部合法变体", controlsHeading: "组合类型、尺寸与资源图标",
    controlGroups: [
      { key: "variant", label: "类型", options: placeholderVariants.map(function (value) { return { value: value, label: placeholderLabels[value] }; }) },
      { key: "size", label: "尺寸", options: ["24", "36", "48", "64"].map(function (value) { return { value: value, label: value + "px" }; }) },
      { key: "icon", label: "品牌图标", visibleWhen: function (selection) { return selection.variant === "custom"; }, options: ["image", "broken_image", "description", "person"].map(function (value) { return { value: value, label: value }; }) }
    ],
    initialSelection: { variant: "default", size: "36", icon: "person" }, variantCoverage: placeholderVariants.slice(),
    resolveSelection: resolveSelection, events: [], slotSelector: "#placeholder-slot"
  };
  function mountSpecimen(scope) {
    if (!docsApi) return Promise.resolve([]); var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-38"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-38"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-38"]');
    if (!card) return Promise.resolve([]); var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision; var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-38"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig)); var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-38", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
