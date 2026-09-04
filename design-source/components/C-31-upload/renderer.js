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
    if (props.variant === "file-list") runtime.assert(["uploading", "success", "error"].indexOf(props.state) >= 0 && props.interactive === false, "C-31 file-list requires uploading/success/error and interactive=false");
    if (props.state === "disabled") runtime.assert(["button", "drag", "picture-card"].indexOf(props.variant) >= 0 && props.interactive === false, "C-31 disabled requires a non-interactive button, drag, or picture-card upload entry");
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
    var queuedDetails = Object.create(null);
    var timer = 0;
    function queue(action, detail) {
      queued[action] = true;
      if (detail) queuedDetails[action] = detail;
      global.clearTimeout(timer);
      timer = global.setTimeout(function () {
        Object.keys(queued).forEach(function (name) {
          runtime.emit(root, "b2b:upload-" + name, Object.assign({ variant: props.variant, action: name, name: props.name }, queuedDetails[name] || {}));
        });
        queued = Object.create(null);
        queuedDetails = Object.create(null);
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
    function isNativeChooserTrigger(target) {
      var trigger = target && target.closest && target.closest("[data-upload-start]");
      var demo = trigger && trigger.closest("[data-upload-demo]");
      return Boolean(trigger && demo && demo.closest("[data-component-renderer='upload']") && demo.querySelector("[data-upload-input]"));
    }
    function isDisabledUploadEntry(target) {
      var entry = target && target.closest && target.closest("[data-upload-drop], .upload-picture, .upload-choice button");
      return Boolean(entry && (entry.disabled || entry.getAttribute("aria-disabled") === "true" || entry.classList.contains("is-disabled")));
    }
    function activate(event) {
      var action = actionFromTarget(event.target);
      if (action && !(action === "start" && (isNativeChooserTrigger(event.target) || isDisabledUploadEntry(event.target)))) {
        var localFile = event.target && event.target.closest && event.target.closest("[data-upload-local]");
        queue(action, localFile ? { source: "local-file" } : null);
      }
    }
    function keydown(event) { if ((event.key === "Enter" || event.key === " ") && actionFromTarget(event.target)) activate(event); }
    function drop(event) {
      if (event.target.closest && event.target.closest("[data-upload-drop]")) {
        var files = event.dataTransfer && event.dataTransfer.files;
        if (!isDisabledUploadEntry(event.target)) queue("start", files && files.length ? { source: "local-file" } : null);
      }
    }
    function change(event) {
      if (event.target.closest && event.target.closest("[data-upload-input]") && !isDisabledUploadEntry(event.target)) queue("start", { source: "local-file" });
    }
    root.addEventListener("click", activate);
    root.addEventListener("keydown", keydown);
    root.addEventListener("drop", drop);
    root.addEventListener("change", change);
    return function cleanup() { global.clearTimeout(timer); root.removeEventListener("click", activate); root.removeEventListener("keydown", keydown); root.removeEventListener("drop", drop); root.removeEventListener("change", change); };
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
      if (props.interactive && props.variant !== "file-list" && !root.querySelector("[data-upload-input]")) errors.push("C-31 interactive upload requires a native file input");
      if (props.state === "disabled") {
        if (root.querySelector("[data-upload-input], [data-upload-start]")) errors.push("C-31 disabled upload entry must not expose a native upload trigger");
        if (props.variant === "drag") {
          var drop = root.querySelector("[data-upload-drop]");
          if (!drop || drop.getAttribute("aria-disabled") !== "true" || drop.tabIndex !== -1) errors.push("C-31 disabled drag requires disabled ARIA and keyboard semantics");
        }
        if (props.variant === "picture-card" && !root.querySelector(".upload-picture:disabled[aria-disabled='true']")) errors.push("C-31 disabled picture-card requires a disabled native trigger");
      }
      if (root.querySelectorAll("[data-upload-status][role='status']").length !== 1) errors.push("C-31 requires one live status region");
      if (root.getAttribute("data-component-interaction-source") !== "shared") errors.push("C-31 must use the shared canonical interaction source");
      return errors;
    }
  });
})(window);
