(function registerPaginationRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-15 renderer requires components/runtime/core.js");

  var variants = ["default-pagination", "small-pagination", "minimal"];

  function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-15 variant");
    runtime.assert(isPositiveInteger(props.current), "C-15 current must be a positive integer");
    runtime.assert(isPositiveInteger(props.totalPages), "C-15 totalPages must be a positive integer");
    runtime.assert(props.current <= props.totalPages, "C-15 current cannot exceed totalPages");
    runtime.assert(Array.isArray(props.pages), "C-15 pages must be an array");
    runtime.assert(props.pages.length <= 5, "C-15 pages supports at most five visible page numbers");
    runtime.assert(typeof props.totalText === "string" && props.totalText.trim(), "C-15 totalText cannot be empty");

    var previous = 0;
    props.pages.forEach(function (page, index) {
      runtime.assert(isPositiveInteger(page), "C-15 pages[" + index + "] must be a positive integer");
      runtime.assert(page <= props.totalPages, "C-15 pages[" + index + "] cannot exceed totalPages");
      runtime.assert(page > previous, "C-15 pages must be unique and strictly ascending");
      previous = page;
    });

    if (props.variant === "minimal") {
      runtime.assert(props.pages.length === 0, "C-15 minimal requires pages=[]");
      runtime.assert(!props.startEllipsis && !props.endEllipsis, "C-15 minimal does not accept ellipsis controls");
      runtime.assert(!props.showTotal, "C-15 minimal requires showTotal=false");
      runtime.assert(!props.showPageSize, "C-15 minimal requires showPageSize=false");
      runtime.assert(!props.showJumper, "C-15 minimal requires showJumper=false because its current page is already editable");
      return;
    }

    runtime.assert(props.pages.length > 0, "C-15 numbered variants require visible pages");
    runtime.assert(props.pages.indexOf(props.current) >= 0, "C-15 current must remain visible in pages");
    runtime.assert(props.startEllipsis === (props.pages[0] > 1), "C-15 startEllipsis must match the visible page window");
    runtime.assert(props.endEllipsis === (props.pages[props.pages.length - 1] < props.totalPages), "C-15 endEllipsis must match the visible page window");
  }

  function sourceProps(props) {
    return {
      current: props.current,
      totalPages: props.totalPages,
      pages: props.pages.slice(),
      small: props.variant === "small-pagination",
      minimal: props.variant === "minimal",
      pageSize: props.showPageSize,
      jumper: props.showJumper,
      total: props.showTotal,
      totalText: props.totalText,
      startEllipsis: props.startEllipsis,
      endEllipsis: props.endEllipsis
    };
  }

  function visiblePages(root) {
    return Array.from(root.querySelectorAll(".page-button[data-page]")).map(function (button) {
      return Number(button.dataset.page);
    });
  }

  function pageSnapshot(root) {
    var size = root.querySelector("[data-page-size]");
    return {
      current: Number(root.dataset.currentPage),
      pages: visiblePages(root),
      pageSize: size ? size.dataset.pageSizeValue : null
    };
  }

  function bindProductionBridge(root, props) {
    root.dataset.variant = props.variant;
    var previous = pageSnapshot(root);
    var pending = { source: "programmatic", action: "unknown" };
    var scheduled = false;

    function recordAction(event) {
      var target = event.target;
      var actionTarget = target.closest("[data-page], [data-page-nav], [data-page-jump], [data-page-jump-input], [data-page-size] [data-select-option]");
      if (!actionTarget) return;
      if (event.type === "focusout" && !actionTarget.hasAttribute("data-pagination-current-input")) return;
      if (actionTarget.hasAttribute("data-page")) pending.action = "page";
      else if (actionTarget.hasAttribute("data-page-nav")) pending.action = actionTarget.dataset.pageNav;
      else if (actionTarget.hasAttribute("data-page-jump")) pending.action = Number(actionTarget.dataset.pageJump) < 0 ? "jump-backward" : "jump-forward";
      else if (actionTarget.hasAttribute("data-pagination-current-input")) pending.action = "minimal-input";
      else if (actionTarget.hasAttribute("data-page-jump-input")) pending.action = "jumper";
      else pending.action = "page-size";
      pending.source = event.type === "focusout" ? "blur" : event.type === "keydown" || event.detail === 0 ? "keyboard" : "pointer";
    }

    function flush() {
      scheduled = false;
      var next = pageSnapshot(root);
      if (next.current !== previous.current) {
        runtime.emit(root, "b2b:pagination-change", {
          variant: props.variant,
          current: next.current,
          totalPages: Number(root.dataset.totalPages),
          pages: next.pages.slice(),
          startEllipsis: Boolean(root.querySelector('[data-page-jump="-5"]:not([hidden])')),
          endEllipsis: Boolean(root.querySelector('[data-page-jump="5"]:not([hidden])')),
          action: pending.action,
          source: pending.source
        });
      }
      if (next.pageSize !== previous.pageSize) {
        runtime.emit(root, "b2b:pagination-page-size-change", {
          variant: props.variant,
          pageSize: next.pageSize,
          source: pending.source
        });
      }
      previous = next;
      pending = { source: "programmatic", action: "unknown" };
    }

    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "aria-current", "disabled", "data-current-page", "data-page", "data-page-size-value"]
    });
    root.addEventListener("click", recordAction);
    root.addEventListener("keydown", recordAction);
    root.addEventListener("focusout", recordAction);
    return function cleanup() {
      observer.disconnect();
      root.removeEventListener("click", recordAction);
      root.removeEventListener("keydown", recordAction);
      root.removeEventListener("focusout", recordAction);
    };
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-15",
    name: "pagination",
    styles: ["C-15-pagination/styles.css", "C-23-select/styles.css", "shared/regression.css"],
    defaults: {
      variant: "default-pagination",
      current: 6,
      totalPages: 20,
      pages: [4, 5, 6, 7, 8],
      showTotal: true,
      showPageSize: true,
      showJumper: true,
      totalText: "共 1000 条",
      startEllipsis: true,
      endEllipsis: true
    },
    render: function render(props, H) {
      assertProps(props);
      return H.paginationSpec(sourceProps(props));
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-15 pagination does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      var errors = [];
      var minimal = props.variant === "minimal";
      var hasPageSize = props.showPageSize;
      var hasJumper = props.showJumper;
      var current = Number(root.dataset.currentPage);
      var pageButtons = root.querySelectorAll(".page-button[data-page]");
      var renderedPages = visiblePages(root);
      var derivedStartEllipsis = !minimal && renderedPages.length > 0 && renderedPages[0] > 1;
      var derivedEndEllipsis = !minimal && renderedPages.length > 0 && renderedPages[renderedPages.length - 1] < props.totalPages;
      var active = root.querySelectorAll('.page-button[data-page][aria-current="page"]');
      var previous = root.querySelector('[data-page-nav="prev"]');
      var next = root.querySelector('[data-page-nav="next"]');
      var live = root.querySelector(".pagination-live[aria-live='polite']");
      if (!root.matches(".pagination-spec[data-pagination]")) errors.push("C-15 root must preserve paginationSpec anatomy");
      if (root.dataset.variant !== props.variant) errors.push("C-15 variant metadata mismatch");
      if (!isPositiveInteger(current) || current > props.totalPages || Number(root.dataset.totalPages) !== props.totalPages) errors.push("C-15 current or totalPages metadata mismatch");
      if (!previous || !next || !live || !root.querySelector("nav")) errors.push("C-15 navigation, boundary controls or live region is incomplete");
      if (Boolean(root.querySelector(".pagination-total")) !== props.showTotal) errors.push("C-15 total visibility mismatch");
      if (props.showTotal && root.querySelector(".pagination-total").textContent !== props.totalText) errors.push("C-15 totalText mismatch");
      if (root.classList.contains("is-small") !== (props.variant === "small-pagination")) errors.push("C-15 small variant class mismatch");
      if (root.classList.contains("is-minimal") !== minimal) errors.push("C-15 minimal variant class mismatch");
      if (pageButtons.length !== (minimal ? 0 : props.pages.length)) errors.push("C-15 numbered page anatomy count mismatch");
      if (active.length !== (minimal ? 0 : 1)) errors.push("C-15 aria-current page count mismatch");
      if (!minimal && Number(active[0] && active[0].dataset.page) !== current) errors.push("C-15 aria-current does not match current page");
      if (Boolean(root.querySelector('[data-page-jump="-5"]:not([hidden])')) !== derivedStartEllipsis) errors.push("C-15 start ellipsis mismatch");
      if (Boolean(root.querySelector('[data-page-jump="5"]:not([hidden])')) !== derivedEndEllipsis) errors.push("C-15 end ellipsis mismatch");
      if (previous && previous.disabled !== (current === 1)) errors.push("C-15 previous boundary disabled mismatch");
      if (next && next.disabled !== (current === props.totalPages)) errors.push("C-15 next boundary disabled mismatch");
      if (Boolean(root.querySelector("[data-page-size]")) !== hasPageSize) errors.push("C-15 page-size anatomy mismatch");
      if (Boolean(root.querySelector(".pagination-jump [data-page-jump-input]")) !== hasJumper) errors.push("C-15 jumper anatomy mismatch");
      var minimalInput = root.querySelector("[data-pagination-current-input]");
      if (Boolean(minimalInput) !== minimal) errors.push("C-15 minimal current-page input mismatch");
      if (minimalInput && (minimalInput.getAttribute("role") !== "spinbutton" || minimalInput.getAttribute("aria-valuemin") !== "1" || Number(minimalInput.getAttribute("aria-valuemax")) !== props.totalPages || Number(minimalInput.getAttribute("aria-valuenow")) !== current)) errors.push("C-15 minimal input ARIA mismatch");
      if (!minimal) {
        var orderedParts = Array.from(root.children).filter(function (child) { return !child.classList.contains("pagination-live"); });
        var expectedParts = [];
        if (props.showTotal) expectedParts.push("pagination-total");
        expectedParts.push("NAV");
        if (props.showPageSize) expectedParts.push("pagination-size");
        if (props.showJumper) expectedParts.push("pagination-jump");
        var actualParts = orderedParts.map(function (child) { return child.tagName === "NAV" ? "NAV" : child.className; });
        if (JSON.stringify(actualParts) !== JSON.stringify(expectedParts)) errors.push("C-15 visible controls must preserve total, navigation, page-size, jumper order");
      }
      return errors;
    }
  });
})(window);
