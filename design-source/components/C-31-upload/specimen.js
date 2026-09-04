(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function renderSpecimen() {
    var icon = H.icon;
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var fileTypeIcon = H.fileTypeIcon;
    var uploadFileSpec = H.uploadFileSpec;
    var uploadDropSpec = H.uploadDropSpec;
    var uploadChoice = H.uploadChoice;
    var sourceUpload = H.sourceUpload;

    function uploadDemo(trigger) {
      return '<div class="upload-demo" data-upload-demo>' + trigger + '<div class="upload-demo-list" data-upload-list></div><span class="upload-demo-status" data-upload-status role="status" aria-live="polite"></span></div>';
    }

    function fileStack(items, className) {
      return '<div class="upload-file-stack' + (className ? " " + className : "") + '">' + items.join("") + "</div>";
    }

    function changeFile() {
      return '<button class="upload-change-file" type="button" data-upload-change>Change File</button>';
    }

    function pictureTrigger(state, interactive, compact) { return H.uploadPictureTrigger({ state: state, interactive: interactive, compact: compact }); }
    function pictureTile(state, label) { return H.uploadPictureTile({ state: state, label: label }); }

    function pictureMore(count) {
      return '<button class="upload-picture-more" type="button" data-upload-picture-more aria-label="查看更多图片" aria-expanded="false">+' + count + "</button>";
    }

    function previewAttachment(options) {
      var opts = options || {};
      var state = opts.state || "complete";
      var media = opts.image
        ? '<span class="upload-preview-image" aria-hidden="true"></span>'
        : '<span class="upload-preview-file">' + fileTypeIcon("pdf") + "</span>";
      var progress = state === "uploading" ? '<span class="upload-preview-progress"><i style="width:' + (opts.progress || 48) + '%"></i></span>' : "";
      var overlay = state === "error" && opts.image ? '<span class="upload-preview-placeholder">' + icon("broken_image") + "</span>" : "";
      var actions = state === "uploading"
        ? '<button type="button" data-upload-card-cancel aria-label="取消上传">' + icon("close") + "</button>"
        : state === "error"
          ? '<button type="button" data-upload-card-retry aria-label="重试上传">' + icon("refresh") + '</button><button type="button" data-upload-card-delete aria-label="删除附件">' + icon("delete") + "</button>"
          : '<button type="button" data-upload-card-preview aria-label="预览附件">' + icon("visibility") + '</button><button type="button" data-upload-card-delete aria-label="删除附件">' + icon("delete") + "</button>";
      return '<article class="upload-preview-card is-' + state + (opts.image ? " has-image" : "") + '" data-upload-preview-card>' +
        '<div class="upload-preview-media">' + media + overlay + progress + "</div>" +
        '<footer><span class="upload-preview-file-type">' + fileTypeIcon("pdf") + '</span><strong>Attachment name</strong><span class="upload-preview-actions">' + actions + "</span></footer>" +
      "</article>";
    }

    function previewStateRow(label, content) {
      return '<section class="upload-preview-state-row"><strong>' + label + '</strong><div class="upload-preview-set">' + content + "</div></section>";
    }

    function fileTypeOverview() {
      var types = [
        ["default", "通用文件", "未知格式", "--b2b-blue-600"],
        ["multimedia", "多媒体", "MIX", "--b2b-blue-600"],
        ["music", "音频", "MP3 · WAV", "--b2b-purple-600"],
        ["img", "图片", "PNG · JPG", "--b2b-green-500"],
        ["folder", "文件夹", "FOLDER", "--b2b-yellow-500"],
        ["text", "文本", "TXT · MD", "--b2b-neutral-400"],
        ["ppt", "演示文稿", "PPT · PPTX", "--b2b-orange-500"],
        ["video", "视频", "MP4 · MOV", "--b2b-purple-600"],
        ["pdf", "PDF", "PDF", "--b2b-red-600"],
        ["link", "链接", "URL · WEBLOC", "--b2b-blue-600"],
        ["excel", "电子表格", "XLS · XLSX · CSV", "--b2b-green-500"],
        ["word", "文档", "DOC · DOCX", "--b2b-blue-600"],
        ["zip", "压缩包", "ZIP · RAR · 7Z", "--b2b-blue-600"],
        ["visio", "流程图", "VSD · VSDX", "--b2b-purple-600"],
        ["code", "代码", "HTML · JS · TS", "--b2b-blue-600"]
      ];
      return '<div class="upload-file-type-grid" role="list" aria-label="上传文件类型图标">' + types.map(function (item) {
        return '<div class="upload-file-type-item" role="listitem" data-color-token="' + item[3] + '" title="' + item[3] + '">' + fileTypeIcon(item[0]) + '<span><strong>' + item[1] + '</strong><small>' + item[2] + "</small></span></div>";
      }).join("") + "</div>";
    }

    return row("使用规则", [
      cell("选择并上传文件", sourceUpload({ variant: "button", state: "default", interactive: true }))
    ], "上传前校验类型、数量和大小；上传后校验内容、重复和网络错误") +
      row("组成要素", [
        cell("上传触发区域 / 辅助说明 / 附件", '<div class="upload-anatomy">' + uploadChoice({}) + uploadFileSpec({ name: "Attachment name.pdf" }) + '<ol><li>上传触发区域</li><li>辅助说明文本（可选）</li><li>附件</li></ol></div>')
      ]) +
      row("控件类型 · 类型总览", [
        cell("选择上传", sourceUpload({ variant: "button", state: "default", description: "Only supports: JPG, PNG, PDF" })),
        cell("拖拽上传", sourceUpload({ variant: "drag", state: "default" })),
        cell("图片墙上传", sourceUpload({ variant: "picture-card", state: "success", name: "product-cover.png" }))
      ]) +
      row("文件类型图标 · 全量", [
        cell("全部类型（15）", fileTypeOverview())
      ], "底色直接绑定基础色 Token：blue-600 / purple-600 / green-500 / orange-500 / red-600 / yellow-500 / neutral-400") +
      row("选择上传", [
        cell("Default", uploadDemo(uploadChoice({ interactive: true }))),
        cell("File reading / Cancel upload", uploadFileSpec({ state: "reading", progress: 30, name: "Attachment name.pdf" })),
        cell("Error", uploadChoice({ error: true })),
        cell("Uploading", uploadChoice({}) + fileStack([
          uploadFileSpec({ state: "error", name: "Attachment name.pdf" }),
          uploadFileSpec({ state: "uploading", progress: 72, name: "Attachment name.pdf" })
        ])),
        cell("Complete", uploadChoice({ disabled: true, description: "Only supports: JPG, PNG, PDF, the max file count is 2" }) + fileStack([
          uploadFileSpec({ name: "Attachment name.pdf" }),
          uploadFileSpec({ name: "Attachment name.pdf" })
        ])),
        cell("Complete + Change File", uploadFileSpec({ name: "Attachment name.pdf" }) + changeFile())
      ], "达到数量上限后禁用上传按钮；单附件隐藏入口时提供更换文件") +
      row("拖拽上传", [
        cell("Default", uploadDemo(uploadDropSpec({ interactive: true })), "upload-drop-state-cell"),
        cell("Hover / Drag", uploadDropSpec({ state: "hover" }), "upload-drop-state-cell"),
        cell("Uploading", uploadDropSpec({}) + fileStack([
          uploadFileSpec({ state: "error", name: "Attachment name.pdf" }),
          uploadFileSpec({ state: "uploading", progress: 72, name: "Attachment name.pdf" })
        ]), "upload-drop-state-cell"),
        cell("Complete", uploadDropSpec({ state: "complete" }) + fileStack([
          uploadFileSpec({ name: "Attachment name.pdf" }),
          uploadFileSpec({ name: "Attachment name.pdf" })
        ]), "upload-drop-state-cell"),
        cell("Complete + Change File", uploadFileSpec({ name: "Attachment name.pdf" }) + changeFile(), "upload-drop-state-cell")
      ], "整个拖拽框为热区；达到上限后禁用，继续拖入时通过弹窗说明") +
      row("图片墙上传", [
        cell("Default", '<div class="upload-demo" data-upload-demo><div class="upload-wall"><div class="upload-demo-list upload-wall-list" data-upload-list></div>' + pictureTrigger("default", true) + '</div><span class="upload-demo-status" data-upload-status role="status" aria-live="polite"></span></div>'),
        cell("Hover", '<div class="upload-wall">' + pictureTrigger("hover") + "</div>"),
        cell("Error", '<div class="upload-wall">' + pictureTrigger("error") + "</div>"),
        cell("Uploading", '<div class="upload-wall">' + pictureTile("complete") + pictureTile("uploading") + pictureTile("error") + pictureTrigger("default", false, true) + "</div>"),
        cell("Complete / +N", '<div class="upload-wall">' + pictureTile("complete") + pictureTile("complete") + pictureTile("complete") + pictureTile("complete") + pictureMore(3) + pictureTrigger("default", false, true) + "</div>")
      ], "图片等比压缩并居中填充；达到上限隐藏入口，超出部分收纳为 +N") +
      row("特殊上传场景 · 拖拽区域隐藏", [
        cell("Default", '<div class="upload-hidden-zone" data-hidden-upload-zone><p>富文本编辑区域</p><div>拖拽附件到此处上传</div></div>'),
        cell("Drag", '<div class="upload-hidden-zone is-dragging"><p>富文本编辑区域</p><div>释放以上传附件</div></div>')
      ], "仅在用户拖入文件时显示提示，错误使用弹窗反馈") +
      row("特殊上传场景 · 导入功能", [
        cell("下载模板 / 上传 / 数据校验", '<div class="upload-import" data-upload-demo><header><strong>导入数据</strong><button type="button" data-upload-template>下载模板</button></header>' + uploadDropSpec({ interactive: true }) + '<div class="upload-demo-list" data-upload-list></div><div class="danger-callout">' + icon("warning") + '<button type="button" data-upload-download-error>2 条数据校验失败，可下载错误文件</button></div><span class="upload-demo-status" data-upload-status role="status" aria-live="polite"></span></div>')
      ]) +
      row("特殊上传场景 · 异步上传", [
        cell("上传面板可折叠", '<aside class="upload-async" data-upload-async><header><strong>Uploading 2/3</strong><button data-upload-collapse>' + icon("expand_more") + '</button><button data-upload-close>' + icon("close") + '</button></header><div>' + uploadFileSpec({ state: "uploading", name: "Shenzhen R&D Center.docx" }) + uploadFileSpec({ state: "error", name: "Team Logo.png" }) + uploadFileSpec({ name: "Introduction.ppt" }) + "</div></aside>")
      ], "超过 3 秒的多文件任务使用右下角异步面板；关闭上传中面板需二次确认") +
      row("通用样式规则 · 无预览附件", [
        cell("Uploading · 40 / 60px", '<div class="upload-size-pair">' + uploadFileSpec({ state: "uploading", progress: 0, name: "Attachment name.pdf" }) + uploadFileSpec({ state: "uploading", progress: 48, small: true, name: "Attachment name.pdf" }) + "</div>"),
        cell("Complete · 40 / 60px", '<div class="upload-size-pair">' + uploadFileSpec({ name: "Attachment name.pdf" }) + uploadFileSpec({ small: true, name: "Attachment name.pdf" }) + "</div>"),
        cell("Hover · 40 / 60px", '<div class="upload-size-pair">' + uploadFileSpec({ state: "hover", name: "Attachment name.pdf" }) + uploadFileSpec({ state: "hover", small: true, name: "Attachment name.pdf" }) + "</div>"),
        cell("Error · 40 / 60px", '<div class="upload-size-pair">' + uploadFileSpec({ state: "error", name: "Attachment name.pdf" }) + uploadFileSpec({ state: "error", small: true, name: "Attachment name.pdf" }) + "</div>")
      ], "附件名称最多两行；操作按钮不超过 4 个，默认可在 Hover 时显示") +
      row("通用样式规则 · 有预览附件", [
        cell("全状态", '<div class="upload-preview-state-list">' +
          previewStateRow("Uploading", previewAttachment({ state: "uploading" }) + previewAttachment({ state: "uploading", image: true }) + pictureTile("uploading")) +
          previewStateRow("Complete", previewAttachment({}) + previewAttachment({ image: true }) + pictureTile("complete")) +
          previewStateRow("Hover", previewAttachment({ state: "hover" }) + previewAttachment({ state: "hover", image: true }) + pictureTile("hover")) +
          previewStateRow("Error", previewAttachment({ state: "error" }) + previewAttachment({ state: "error", image: true }) + pictureTile("error")) +
        "</div>", "is-wide upload-preview-state-cell")
      ], "图片默认 80px；点击操作区以外区域可预览") +
      row("其他附件类型", [
        cell("链接附件 / 超大预览附件", '<div class="upload-other-attachments"><button type="button" data-upload-preview>' + icon("attach_file") + "Deng Yi's CV 2013-2015.jpg</button><button type=\"button\" data-upload-preview>" + icon("attach_file") + "Deng Yi's CV 2013-2015.jpg</button><figure><span></span><figcaption>" + icon("attach_file") + "Attachment.pdf" + '<i><button type="button" data-upload-preview aria-label="预览文件">' + icon("visibility") + '</button><button type="button" data-upload-download aria-label="下载文件">' + icon("download") + '</button><button type="button" data-upload-large-delete aria-label="删除文件">' + icon("delete") + "</button></i></figcaption></figure></div>")
      ]) +
      row("尺寸说明", [
        cell("附件 40px / 60px", '<div class="upload-size-stack">' + uploadFileSpec({ small: true, name: "Attachment name.pdf" }) + uploadFileSpec({ name: "Attachment name.pdf" }) + "</div>"),
        cell("图片 80px", '<div class="upload-wall">' + pictureTile("complete") + "</div>"),
        cell("拖拽区 552×156px", uploadDropSpec({}))
      ], "拖拽区上下间距使用 4N、左右 padding 40px；极限左右 padding 12px");
  }

  var docsApi = D.componentApiDocs;
  var docsRevision = 0;
  var variantLabels = { button: "选择上传", drag: "拖拽上传", "picture-card": "图片墙上传", "file-list": "文件列表" };
  var fileTypeValues = ["auto", "default", "multimedia", "music", "img", "folder", "text", "ppt", "video", "pdf", "link", "excel", "word", "zip", "visio", "code"];
  var fileTypeLabels = {
    auto: "Auto", default: "Default", multimedia: "Multimedia", music: "Music",
    img: "Image", folder: "Folder", text: "Text", ppt: "PPT", video: "Video",
    pdf: "PDF", link: "Link", excel: "Excel", word: "Word", zip: "ZIP", visio: "Visio", code: "Code"
  };
  var fileTypeNames = {
    auto: "attachment.dat", default: "attachment.dat", multimedia: "media.mix", music: "audio.mp3",
    img: "product-cover.png", folder: "documents.folder", text: "notes.md", ppt: "presentation.pptx",
    video: "demo.mp4", pdf: "attachment.pdf", link: "reference.webloc", excel: "report.xlsx",
    word: "document.docx", zip: "design-system.zip", visio: "flow.vsdx", code: "snippet.ts"
  };
  var fileTypeOptions = fileTypeValues.map(function (value) { return { value: value, label: fileTypeLabels[value] }; });
  function normalizeSelection(selection, changedKey) {
    if (selection.variant !== "file-list") selection.size = "standard";
    if (selection.variant === "file-list") {
      if (["uploading", "success", "error"].indexOf(selection.state) < 0) selection.state = "success";
      selection.interactive = "false";
    }
    if (selection.state === "disabled") {
      selection.size = "standard";
      selection.interactive = "false";
    }
    return selection;
  }
  function isSelectionAllowed(selection) {
    if (selection.variant !== "file-list" && selection.size !== "standard") return false;
    if (selection.variant === "file-list" && (["uploading", "success", "error"].indexOf(selection.state) < 0 || selection.interactive !== "false")) return false;
    if (selection.state === "disabled" && (selection.variant === "file-list" || selection.interactive !== "false")) return false;
    return true;
  }
  function invalidSelectionReason(selection) {
    if (selection.variant !== "file-list" && selection.size !== "standard") return "按钮、拖拽与图片墙均只有固定的源码几何；Compact 仅适用于文件列表";
    if (selection.variant === "file-list") return "文件列表只展示 uploading / success / error，且不作为上传触发器";
    if (selection.state === "disabled") return "Disabled 仅适用于 Button、Drag 与 Picture card，且会关闭本地选择入口";
    return "该组合不在公开 Contract 中";
  }
  function resolveSelection(selection) {
    var progress = selection.state === "success" ? 100 : selection.state === "uploading" ? 64 : 0;
    var name = fileTypeNames[selection.fileType] || fileTypeNames.auto;
    var sizeLabel = selection.variant === "file-list" ? selection.size : selection.variant === "picture-card" ? "80px" : "standard";
    var fileDescription = selection.state === "default"
      ? "待选择文件（" + (fileTypeLabels[selection.fileType] || "Auto") + "）；本地选择后显示真实名称、大小与状态。"
      : "当前文件 " + name + "（" + (fileTypeLabels[selection.fileType] || "Auto") + "），进度 " + progress + "% 。";
    return {
      category: selection.variant === "file-list" ? "上传结果" : selection.variant === "picture-card" ? "图片上传" : "上传入口",
      label: variantLabels[selection.variant] + " · " + selection.state + " · " + sizeLabel,
      description: fileDescription + (selection.variant === "picture-card" ? "图片墙 tile 固定为 80px，辅助说明不是尺寸变体。" : selection.variant === "file-list" ? "文件列表支持 Standard 与 Compact 两种行高。" : "该上传入口只提供 Standard 几何。") + "四种变体均由 H.sourceUpload() 输出；受控初始展示只渲染调用方文件，本地选择可追加多个文件。",
      interaction: selection.state === "disabled" ? "Disabled 阻止点击、Enter / Space 与拖放新增文件；Drag 从 Tab 顺序移除，且不会派发 upload-start。" : selection.interactive === "false" ? "Controlled 仅展示调用方文件与状态，不提供本地文件选择入口。" : "点击、Enter / Space 打开本地文件选择器，拖拽文件直接加入列表；移除与其它文件操作事件各转发一次。",
      props: {
        variant: selection.variant, size: selection.size, state: selection.state,
        label: variantLabels[selection.variant],
        description: selection.variant === "drag" ? "Only pictures can be uploaded, support format: JPG, PNG, JPEG" : "Only supports: JPG, PNG, PDF, the max file size is 10MB",
        name: name, fileType: selection.fileType, progress: progress,
        loaded: selection.state === "uploading" ? "6.4 MB / 9.5 MB" : "9.5 MB",
        interactive: selection.interactive === "true"
      },
      parameterKeys: ["variant", "size", "state", "label", "description", "name", "fileType", "progress", "loaded", "interactive"]
    };
  }
  var docsConfig = {
    id: "C-31", title: "Upload 上传",
    introduction: "通过按钮、拖拽或图片墙提交文件，并以文件列表反馈上传结果。Renderer 严格校验公开数据后只调用 H.sourceUpload()；生产预览使用本地 FileList，展示样例继续由共享 interaction 驱动。",
    categories: [
      { name: "上传入口", description: "按钮和拖拽入口用于选择文件，Hover / Drag / Focus 通过真实操作到达；Disabled 会阻止新增文件。" },
      { name: "图片上传", description: "图片墙复用冻结后的触发器和图片 tile anatomy；Disabled 会禁用选择入口。" },
      { name: "上传结果", description: "文件列表展示调用方文件或本地选择文件的名称、大小与状态。" }
    ],
    variants: [
      { key: "button", label: "Button", category: "上传入口" }, { key: "drag", label: "Drag", category: "上传入口" },
      { key: "picture-card", label: "Picture card", category: "图片上传" }, { key: "file-list", label: "File list", category: "上传结果" }
    ],
    controlsEyebrow: "全部合法变体与交互", controlsHeading: "组合类型、尺寸、状态、文件类型和交互能力",
    controlGroups: [
      { key: "variant", label: "类型", options: [{ value: "button", label: "Button" }, { value: "drag", label: "Drag" }, { value: "picture-card", label: "Picture card" }, { value: "file-list", label: "File list" }] },
      { key: "size", label: "文件行尺寸", note: "仅 File list 支持 Standard 与 Compact；图片墙 tile 固定为 80px，辅助说明不是尺寸变体。", visibleWhen: function (selection) { return selection.variant === "file-list"; }, options: [{ value: "standard", label: "Standard" }, { value: "compact", label: "Compact" }] },
      { key: "state", label: "状态", note: "Hover / Dragging / Focus 请操作组件", options: [{ value: "default", label: "Default" }, { value: "uploading", label: "Uploading" }, { value: "success", label: "Success" }, { value: "error", label: "Error" }, { value: "disabled", label: "Disabled" }] },
      { key: "fileType", label: "文件类型", options: fileTypeOptions },
      { key: "interactive", label: "交互", options: [{ value: "true", label: "Interactive" }, { value: "false", label: "Controlled" }] }
    ],
    initialSelection: { variant: "button", size: "standard", state: "default", fileType: "auto", interactive: "true" },
    variantCoverage: ["button", "drag", "picture-card", "file-list"], normalizeSelection: normalizeSelection, isSelectionAllowed: isSelectionAllowed, invalidSelectionReason: invalidSelectionReason, resolveSelection: resolveSelection,
    syncSelectionFromEvent: function (name, event, selection) {
      if (event && event.detail && event.detail.source === "local-file") return null;
      if (name === "b2b:upload-start" && !(event && event.detail && event.detail.source === "local-file")) selection.state = "uploading";
      if (name === "b2b:upload-retry") selection.state = "uploading";
      if (name === "b2b:upload-cancel" || name === "b2b:upload-remove") selection.state = "default";
      return normalizeSelection(selection);
    },
    events: ["b2b:upload-start", "b2b:upload-cancel", "b2b:upload-retry", "b2b:upload-remove", "b2b:upload-preview", "b2b:upload-download"], slotSelector: "#upload-slot"
  };
  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-31"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-31"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-31"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview"); if (!preview) return Promise.resolve([]);
    docsRevision += 1; var current = docsRevision; var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-31"]');
    if (old) { docsApi.destroy(old); old.remove(); }
    preview.hidden = true; preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig)); var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) { return current === docsRevision ? result : []; });
  }
  document.addEventListener("b2b:specimens-rendered", function (event) { mountSpecimen(event.detail && event.detail.root ? event.detail.root : document); });
  D.registerComponent("C-31", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
