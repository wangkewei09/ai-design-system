(function registerImagePreviewRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-37 renderer requires components/runtime/core.js");

  var variants = ["single", "gallery", "inline"];
  var states = ["default", "zoomed"];

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-37 variant");
    runtime.assertEnum(props.state, states, "C-37 state");
    runtime.assert(Number.isInteger(props.current), "C-37 current must be an integer");
    runtime.assert(props.current >= 1 && props.current <= 6, "C-37 current must be between 1 and 6");
    runtime.assert(props.variant !== "single" || props.current === 1, "C-37 single requires current=1");
  }

  function sourceOptions(props) {
    if (props.variant === "single") {
      return { mode: "modal", current: 1, total: 1, navigation: false, count: false, state: props.state };
    }
    return {
      mode: props.variant === "inline" ? "inline" : "modal",
      current: props.current,
      total: 6,
      navigation: true,
      count: true,
      state: props.state
    };
  }

  function currentPage(root) {
    var label = root.querySelector(":scope > small");
    return label ? Number((label.textContent.match(/\d+/) || [1])[0]) : 1;
  }

  function bindProductionBridge(root, props) {
    var toolbar = root.querySelector(".image-toolbar");
    var count = root.querySelector(":scope > small");
    var labels = {
      zoom_out: "缩小图片",
      zoom_in: "放大图片",
      fit_screen: "切换适配视图",
      rotate_left: "向左旋转图片",
      download: "下载图片"
    };
    root.dataset.variant = props.variant;
    root.dataset.state = props.state;
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", props.variant === "single" ? "单图预览" : props.variant === "gallery" ? "多图预览" : "嵌入式图片预览");
    toolbar.setAttribute("role", "group");
    toolbar.setAttribute("aria-label", "图片预览工具栏");
    toolbar.querySelectorAll("button").forEach(function (button) {
      var icon = button.querySelector(".b2b-icon");
      var action = icon && icon.textContent.trim();
      if (labels[action]) button.setAttribute("aria-label", labels[action]);
    });
    if (count) count.setAttribute("aria-live", "polite");

    var previous = {
      scale: Number(root.dataset.scale || 1),
      rotation: Number(root.dataset.rotation || 0),
      current: currentPage(root)
    };
    var lastAction = null;
    var scheduled = false;

    function flush() {
      scheduled = false;
      var next = {
        scale: Number(root.dataset.scale || 1),
        rotation: Number(root.dataset.rotation || 0),
        current: currentPage(root)
      };
      if (next.scale !== previous.scale || next.rotation !== previous.rotation) {
        runtime.emit(root, "b2b:image-preview-transform", {
          variant: props.variant,
          action: lastAction,
          scale: next.scale,
          rotation: next.rotation
        });
      }
      if (next.current !== previous.current) {
        runtime.emit(root, "b2b:image-preview-page-change", {
          variant: props.variant,
          action: lastAction,
          current: next.current,
          total: 6
        });
      }
      previous = next;
      lastAction = null;
    }

    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-scale", "data-rotation"] });

    function onClick(event) {
      var button = event.target.closest("button");
      if (!button || !root.contains(button)) return;
      var icon = button.querySelector(".b2b-icon");
      lastAction = button.classList.contains("image-prev") ? "previous" : button.classList.contains("image-next") ? "next" : icon ? icon.textContent.trim() : null;
      if (lastAction === "download") {
        global.queueMicrotask(function () {
          runtime.emit(root, "b2b:image-preview-download-request", { variant: props.variant, current: currentPage(root) });
        });
      }
      if (button.classList.contains("image-preview-close")) {
        global.queueMicrotask(function () {
          runtime.emit(root, "b2b:image-preview-close-request", { variant: props.variant, current: currentPage(root) });
        });
      }
    }
    root.addEventListener("click", onClick);

    return function cleanup() {
      observer.disconnect();
      root.removeEventListener("click", onClick);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-37",
    name: "imagePreview",
    styles: ["C-37-image-preview/styles.css"],
    defaults: { variant: "gallery", current: 2, state: "default" },
    render: function render(props, H) {
      assertProps(props);
      return H.imagePreviewSpec(sourceOptions(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-37 image preview does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var toolbar = root.querySelector(".image-toolbar");
      var placeholder = root.querySelector(".image-placeholder");
      var count = root.querySelector(":scope > small");
      var pagers = root.querySelectorAll(":scope > .image-prev, :scope > .image-next");
      var close = root.querySelector(":scope > .image-preview-close");
      if (!root.matches(".image-preview-stage.source-image-preview")) errors.push("C-37 root must preserve source image-preview anatomy");
      if (!toolbar || !placeholder || toolbar.querySelectorAll("button").length !== 5) errors.push("C-37 placeholder or toolbar anatomy is incomplete");
      if (root.getAttribute("role") !== "region" || !root.getAttribute("aria-label")) errors.push("C-37 preview region semantics are incomplete");
      if (toolbar && (toolbar.getAttribute("role") !== "group" || !toolbar.getAttribute("aria-label"))) errors.push("C-37 toolbar semantics are incomplete");
      if (toolbar && Array.from(toolbar.querySelectorAll("button")).some(function (button) { return !button.getAttribute("aria-label"); })) errors.push("C-37 toolbar controls require accessible names");
      if (props.variant === "single") {
        if (pagers.length || count || !close || !root.classList.contains("is-modal")) errors.push("C-37 single anatomy mismatch");
      } else {
        if (pagers.length !== 2 || !count || currentPage(root) < 1 || currentPage(root) > 6) errors.push("C-37 gallery paging anatomy mismatch");
        if (count && !/\d+\s*\/\s*6/.test(count.textContent)) errors.push("C-37 gallery count mismatch");
        if (props.variant === "gallery" && (!close || !root.classList.contains("is-modal"))) errors.push("C-37 gallery modal anatomy mismatch");
        if (props.variant === "inline" && (close || !root.classList.contains("is-inline"))) errors.push("C-37 inline anatomy mismatch");
      }
      if (props.state === "zoomed" && !root.classList.contains("is-zoomed")) errors.push("C-37 zoomed state mismatch");
      return errors;
    }
  });
})(window);
