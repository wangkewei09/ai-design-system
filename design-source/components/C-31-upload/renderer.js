(function registerUploadRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var adapter = global.B2B.components.canonicalAdapter;
  var VARIANTS = ["button", "drag", "picture-card", "file-list"];
  var SIZES = ["compact", "standard"];
  var STATES = ["default", "uploading", "success", "error", "disabled"];
  var FILE_TYPES = ["auto", "default", "multimedia", "music", "img", "folder", "text", "ppt", "video", "pdf", "link", "excel", "word", "zip", "visio", "code"];

  function sourceOptions(props) {
    runtime.assert(VARIANTS.indexOf(props.variant) >= 0, "C-31 upload.variant is unsupported");
    runtime.assert(SIZES.indexOf(props.size) >= 0, "C-31 upload.size is unsupported");
    runtime.assert(STATES.indexOf(props.state) >= 0, "C-31 upload.state is unsupported");
    runtime.assert(typeof props.label === "string" && props.label.trim(), "C-31 upload.label must be a non-empty string");
    runtime.assert(typeof props.description === "string" && props.description.trim(), "C-31 upload.description must be a non-empty string");
    runtime.assert(typeof props.name === "string" && props.name.trim(), "C-31 upload.name must be a non-empty string");
    runtime.assert(FILE_TYPES.indexOf(props.fileType) >= 0, "C-31 upload.fileType is unsupported");
    runtime.assert(Number.isInteger(props.progress) && props.progress >= 0 && props.progress <= 100, "C-31 upload.progress must be an integer from 0 to 100");
    runtime.assert(typeof props.loaded === "string" && props.loaded.trim(), "C-31 upload.loaded must be a non-empty string");
    runtime.assert(typeof props.interactive === "boolean", "C-31 upload.interactive must be boolean");
    if (props.variant === "drag") runtime.assert(props.size === "standard", "C-31 drag source supports only standard size");
    if (props.variant === "button") runtime.assert(props.size === "standard", "C-31 button source supports only standard size");
    if (props.variant === "drag" || props.variant === "picture-card") runtime.assert(props.state !== "disabled", "C-31 " + props.variant + " has no disabled source state");
    if (props.variant === "file-list") runtime.assert(["uploading", "success", "error"].indexOf(props.state) >= 0 && props.interactive === false, "C-31 file-list requires uploading/success/error and interactive=false");
    if (props.state === "disabled") runtime.assert(props.variant === "button" && props.interactive === false, "C-31 disabled is source-backed only for a non-interactive button trigger");
    if (props.state === "uploading") runtime.assert(props.progress < 100, "C-31 uploading progress must be below 100");
    if (props.state === "success") runtime.assert(props.progress === 100, "C-31 success progress must equal 100");
    return {
      variant: props.variant,
      size: props.size,
      state: props.state,
      label: props.label,
      description: props.description,
      name: props.name,
      fileType: props.fileType === "auto" ? undefined : props.fileType,
      progress: props.progress,
      loaded: props.loaded,
      interactive: props.interactive
    };
  }

  function bindProductionBridge(root, props) {
    root.setAttribute("data-component-interaction-source", "shared");
    var queued = Object.create(null);
    var timer = 0;
    function queue(action) {
      queued[action] = true;
      global.clearTimeout(timer);
      timer = global.setTimeout(function () {
        Object.keys(queued).forEach(function (name) { runtime.emit(root, "b2b:upload-" + name, { variant: props.variant, action: name, name: props.name }); });
        queued = Object.create(null);
      }, 0);
    }
    function actionFromTarget(target) {
      if (!target || !target.closest) return "";
      if (target.closest("[data-upload-start], [data-upload-drop]")) return "start";
      if (target.closest("[data-upload-cancel], [data-upload-card-cancel]")) return "cancel";
      if (target.closest("[data-upload-retry], [data-upload-picture-retry], [data-upload-card-retry]")) return "retry";
      if (target.closest("[data-upload-delete], [data-upload-picture-remove], [data-upload-card-delete], [data-upload-large-delete]")) return "remove";
      if (target.closest("[data-upload-preview], [data-upload-card-preview]")) return "preview";
      if (target.closest("[data-upload-download]")) return "download";
      return "";
    }
    function activate(event) { var action = actionFromTarget(event.target); if (action) queue(action); }
    function keydown(event) { if ((event.key === "Enter" || event.key === " ") && actionFromTarget(event.target)) activate(event); }
    function drop(event) { if (event.target.closest && event.target.closest("[data-upload-drop]")) queue("start"); }
    root.addEventListener("click", activate);
    root.addEventListener("keydown", keydown);
    root.addEventListener("drop", drop);
    return function cleanup() { global.clearTimeout(timer); root.removeEventListener("click", activate); root.removeEventListener("keydown", keydown); root.removeEventListener("drop", drop); };
  }

  adapter.define({
    id: "C-31",
    name: "upload",
    styles: ["C-31-upload/styles.css"],
    defaults: { variant: "file-list", size: "standard", state: "success", label: "上传文件", description: "Only supports: JPG, PNG, PDF, the max file size is 10MB", name: "design-system.zip", fileType: "auto", progress: 100, loaded: "9.5 MB", interactive: false },
    rawProps: true,
    render: function render(props, H) { return H.sourceUpload(sourceOptions(props)); },
    bind: bindProductionBridge,
    update: function update() { runtime.assert(false, "C-31 upload does not support update(); destroy and recreate the instance"); },
    validate: function validate(root, props) {
      var errors = []; sourceOptions(props);
      if (!root.matches(".upload-demo[data-upload-demo]")) errors.push("C-31 must preserve sourceUpload root anatomy");
      if (props.variant === "button" && !root.querySelector(".upload-choice")) errors.push("C-31 button trigger anatomy missing");
      if (props.variant === "drag" && !root.querySelector("[data-upload-drop]")) errors.push("C-31 drag anatomy missing");
      if (props.variant === "picture-card" && !root.querySelector(".upload-wall")) errors.push("C-31 picture-card anatomy missing");
      if (props.variant === "file-list" && root.querySelectorAll("[data-upload-file]").length !== 1) errors.push("C-31 file-list must render exactly one caller-owned file");
      if (root.querySelectorAll("[data-upload-status][role='status']").length !== 1) errors.push("C-31 requires one live status region");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-31 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
