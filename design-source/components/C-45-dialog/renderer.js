(function registerDialogRenderer(global) {
  "use strict";
  var components = global.B2B.components;
  var runtime = components.runtime;
  var variants = ["confirmation", "notification", "success", "warning", "error", "destructive", "form", "task", "choice", "settings", "preferences", "subscription"];
  var sizes = ["small", "medium", "large", "extra-large"];
  var placements = ["center", "top"];
  var fieldKeys = ["label", "value", "placeholder"];
  var taskKeys = ["label", "checked"];
  var switchKeys = ["label", "description", "checked", "disabled", "loading"];
  var subscriptionKeys = ["label", "detail", "initial", "subscribed", "actionLabel", "subscribedLabel"];
  var defaults = {
    variant: "confirmation", title: "确认操作？", body: "完成后将立即生效。", description: "", size: "small",
    placement: "center", scrollable: false, open: false, closable: true,
    closeOnBackdrop: true, closeOnEscape: true, confirmLabel: "确认", cancelLabel: "取消", alternativeLabel: null,
    confirmLoading: false, confirmDisabled: false, fields: [], items: [], choices: [], selectedChoice: 0,
    tabs: [], activeTab: 0, permissions: [], selectedPermission: "", switches: [], subscriptions: [], searchPlaceholder: "搜索"
  };

  function assertStringArray(items, label, allowEmpty) {
    runtime.assert(Array.isArray(items), label + " must be an array");
    if (!allowEmpty) runtime.assert(items.length > 0, label + " cannot be empty");
    items.forEach(function (item, index) { runtime.assert(typeof item === "string" && item.trim(), label + "[" + index + "] must be a non-empty string"); });
  }

  function assertItems(items, keys, label) {
    runtime.assert(Array.isArray(items), label + " must be an array");
    items.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), label + "[" + index + "] must be an object");
      var unknown = Object.keys(item).filter(function (key) { return keys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, label + "[" + index + "] received unsupported fields: " + unknown.join(", "));
      runtime.assert(typeof item.label === "string" && item.label.trim(), label + "[" + index + "].label is required");
    });
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-45 variant");
    runtime.assertEnum(props.size, sizes, "C-45 size");
    runtime.assertEnum(props.placement, placements, "C-45 placement");
    ["title", "body", "description", "confirmLabel", "searchPlaceholder"].forEach(function (name) { runtime.assert(typeof props[name] === "string", "C-45 " + name + " must be a string"); });
    runtime.assert(props.title.trim() && props.confirmLabel.trim() && props.searchPlaceholder.trim(), "C-45 title, confirmLabel and searchPlaceholder cannot be empty");
    ["cancelLabel", "alternativeLabel"].forEach(function (name) { runtime.assert(props[name] === null || typeof props[name] === "string" && props[name].trim(), "C-45 " + name + " must be null or a non-empty string"); });
    ["open", "closable", "closeOnBackdrop", "closeOnEscape", "scrollable", "confirmLoading", "confirmDisabled"].forEach(function (name) { runtime.assert(typeof props[name] === "boolean", "C-45 " + name + " must be boolean"); });
    runtime.assert(Number.isInteger(props.selectedChoice) && props.selectedChoice >= 0, "C-45 selectedChoice must be a non-negative integer");
    runtime.assert(Number.isInteger(props.activeTab) && props.activeTab >= 0, "C-45 activeTab must be a non-negative integer");
    assertItems(props.fields, fieldKeys, "C-45 fields");
    assertItems(props.items, taskKeys, "C-45 items");
    assertItems(props.switches, switchKeys, "C-45 switches");
    assertItems(props.subscriptions, subscriptionKeys, "C-45 subscriptions");
    assertStringArray(props.choices, "C-45 choices", true);
    assertStringArray(props.tabs, "C-45 tabs", true);
    assertStringArray(props.permissions, "C-45 permissions", true);
    props.switches.forEach(function (item, index) {
      runtime.assert(typeof item.description === "string", "C-45 switches[" + index + "].description must be a string");
      ["checked", "disabled", "loading"].forEach(function (key) { runtime.assert(typeof item[key] === "boolean", "C-45 switches[" + index + "]." + key + " must be boolean"); });
      runtime.assert(!(item.disabled && item.loading), "C-45 switches[" + index + "] cannot be disabled and loading together");
    });
    props.subscriptions.forEach(function (item, index) {
      ["detail", "initial", "actionLabel", "subscribedLabel"].forEach(function (key) { runtime.assert(typeof item[key] === "string" && item[key].trim(), "C-45 subscriptions[" + index + "]." + key + " is required"); });
      runtime.assert(typeof item.subscribed === "boolean", "C-45 subscriptions[" + index + "].subscribed must be boolean");
    });
    runtime.assert(props.variant === "form" ? props.fields.length > 0 : props.fields.length === 0, "C-45 fields belong only to variant=form");
    runtime.assert(props.variant === "task" ? props.items.length > 0 : props.items.length === 0, "C-45 items belong only to variant=task");
    var choiceVariant = ["choice", "settings", "preferences"].indexOf(props.variant) >= 0;
    runtime.assert(choiceVariant ? props.choices.length >= 2 && props.selectedChoice < props.choices.length : props.choices.length === 0, "C-45 choices belong to choice/settings/preferences and require a valid selectedChoice");
    runtime.assert(props.variant === "settings" ? props.tabs.length >= 2 && props.activeTab < props.tabs.length : props.tabs.length === 0, "C-45 tabs belong only to variant=settings and require a valid activeTab");
    runtime.assert(props.variant === "preferences" ? props.permissions.length > 0 && props.permissions.indexOf(props.selectedPermission) >= 0 && props.switches.length > 0 : props.permissions.length === 0 && props.switches.length === 0 && props.selectedPermission === "", "C-45 permission props belong only to variant=preferences");
    runtime.assert(props.variant === "subscription" ? props.subscriptions.length > 0 : props.subscriptions.length === 0, "C-45 subscriptions belong only to variant=subscription");
  }

  function shell(props) {
    var H = global.B2BDesignSource.componentFactories || global.B2BDesignSource.componentSpecimenHelpers;
    var template = document.createElement("template");
    template.innerHTML = H.sourceDialogShell(Object.assign({}, props, { hasFooter: true })).trim();
    var root = template.content.firstElementChild;
    root.setAttribute("data-component-reference", "C-45");
    root.setAttribute("data-component-renderer", "dialog");
    root.setAttribute("data-dialog-variant", props.variant);
    return root;
  }

  function createText(tag, text, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
  }

  runtime.define({
    id: "C-45",
    name: "dialog",
    styles: [
      "shared/base.css", "shared/popup-layout.css", "C-01-button-overview/styles.css", "C-02-basic-button/styles.css",
      "C-04-icon-button/styles.css", "C-08-dropdown-menu/styles.css", "C-11-checkbox/styles.css", "C-21-input/styles.css",
      "C-22-radio/styles.css", "C-23-select/styles.css", "C-27-switch/styles.css", "C-32-avatar/styles.css",
      "C-33-badge/styles.css", "C-41-tabs/styles.css", "C-44-tooltip/styles.css", "C-45-dialog/styles.css"
    ],
    create: function (input) {
      var props = runtime.resolveProps("C-45", input, defaults);
      assertProps(props);
      var root = shell(props);
      var children = [];
      var localCleanups = [];
      var restoreFocus = null;
      var syncOverflow = function () {};
      var scheduleOverflow = function () {};

      function destroyChildren() {
        localCleanups.splice(0).forEach(function (cleanup) { cleanup(); });
        children.splice(0).forEach(function (instance) { instance.destroy(); });
        syncOverflow = function () {};
        scheduleOverflow = function () {};
      }

      function child(api, childProps, slot) {
        var instance = api.create(childProps);
        instance.mount(slot);
        children.push(instance);
        return instance;
      }

      function addChoice(content, label) {
        child(components.radio, {
          variant: "基础单选", labels: props.choices, values: [], selected: props.selectedChoice, layout: "vertical",
          long: false, size: "medium", disabled: false, groupLabel: label
        }, content);
      }

      function composeContent(content) {
        if (props.variant === "form") props.fields.forEach(function (field) {
          var wrapper = document.createElement("label");
          wrapper.className = "dialog-composed-field";
          wrapper.appendChild(createText("strong", field.label));
          content.appendChild(wrapper);
          child(components.input, { variant: "基础输入框", size: "medium", state: "default", label: field.label, value: field.value || "", placeholder: field.placeholder || "请输入", clearable: false, counter: false, maxLength: 20, borderless: false, password: false, prefixIcon: null, suffixIcon: null, infoTooltip: null, min: 0, max: 10, step: 1, prefixAddon: null, suffixAddon: null, composite: null, auto: false }, wrapper);
        });
        if (props.variant === "task") {
          var taskFrame = document.createElement("div");
          taskFrame.className = "dialog-task-frame";
          content.appendChild(taskFrame);
          child(components.checkbox, { variant: "group", label: "任务列表", value: "tasks", description: null, selectAllLabel: "全选", items: props.items.map(function (item, index) { return { value: "task-" + index, label: item.label, checked: Boolean(item.checked), mixed: false, disabled: false, error: false, errorMessage: null }; }), checked: false, mixed: false, disabled: false, error: false, errorMessage: null, orientation: "vertical", compact: false }, taskFrame);
        }
        if (props.variant === "choice") {
          var choice = document.createElement("section");
          choice.className = "dialog-choice-content";
          choice.appendChild(createText("strong", props.description || props.title));
          content.appendChild(choice);
          addChoice(choice, props.title);
        }
        if (props.variant === "settings") {
          var settings = document.createElement("div");
          settings.className = "dialog-settings-content";
          content.appendChild(settings);
          var panel = document.createElement("section");
          panel.className = "dialog-settings-panel";
          panel.appendChild(createText("strong", props.body || props.description || props.title));
          addChoice(panel, props.title + "选项");
          var tabsInstance = child(components.tabs, { variant: "line", size: "small", items: props.tabs.map(function (label, index) { return { id: "setting-" + index, label: label, content: index === props.activeTab ? panel : "", disabled: false, badge: null, closable: false }; }), activeId: "setting-" + props.activeTab, ariaLabel: props.title, activation: "automatic", addable: false, scrollable: false, overflowItems: [] }, settings);
          function moveSettingsPanel() {
            var activePanel = tabsInstance.element.querySelector(".source-tab-panel:not([hidden])");
            if (activePanel && panel.parentElement !== activePanel) activePanel.appendChild(panel);
          }
          tabsInstance.element.addEventListener("b2b:tabs-change", moveSettingsPanel);
          localCleanups.push(function () { tabsInstance.element.removeEventListener("b2b:tabs-change", moveSettingsPanel); });
        }
        if (props.variant === "preferences") {
          var preferences = document.createElement("div");
          preferences.className = "dialog-translation-content";
          content.appendChild(preferences);
          var choiceSection = document.createElement("section");
          choiceSection.className = "dialog-preference-section";
          choiceSection.appendChild(createText("strong", props.body || "显示方式"));
          preferences.appendChild(choiceSection);
          addChoice(choiceSection, props.title + "显示方式");
          var permissionSection = document.createElement("section");
          permissionSection.className = "dialog-preference-section";
          permissionSection.appendChild(createText("strong", "权限"));
          preferences.appendChild(permissionSection);
          child(components.select, { variant: "基础单选", items: props.permissions, selected: [props.selectedPermission], multiple: false, open: false, placeholder: "请选择权限", clearable: false, searchable: false, creatable: false, query: "", size: "small", state: "default", position: "bottom-left" }, permissionSection);
          var switchList = document.createElement("section");
          switchList.className = "dialog-switch-list";
          preferences.appendChild(switchList);
          props.switches.forEach(function (item) {
            var row = document.createElement("div");
            row.className = "dialog-switch-row";
            var copy = document.createElement("span");
            copy.appendChild(createText("strong", item.label));
            copy.appendChild(createText("small", item.description));
            row.appendChild(copy);
            switchList.appendChild(row);
            var state = (item.checked ? "on" : "off") + (item.loading ? "-loading" : item.disabled ? "-disabled" : "-normal");
            child(components.switch, { variant: "base", state: state, size: "small", label: item.label }, row);
          });
        }
        if (props.variant === "subscription") {
          var subscriptions = document.createElement("div");
          subscriptions.className = "dialog-subscription-content";
          content.appendChild(subscriptions);
          var search = child(components.input, { variant: "带图标输入框", size: "medium", state: "default", label: props.searchPlaceholder, value: "", placeholder: props.searchPlaceholder, clearable: true, counter: false, maxLength: 100, borderless: false, password: false, prefixIcon: "search", suffixIcon: null, infoTooltip: null, min: 0, max: 10, step: 1, prefixAddon: null, suffixAddon: null, composite: null, auto: false }, subscriptions);
          var list = document.createElement("div");
          list.className = "dialog-subscription-list";
          subscriptions.appendChild(list);
          props.subscriptions.forEach(function (item) {
            var row = document.createElement("div");
            row.className = "dialog-subscription-row";
            row.dataset.dialogSearchItem = "";
            row.dataset.searchText = (item.label + " " + item.detail).toLowerCase();
            list.appendChild(row);
            child(components.avatar, { variant: "text", text: item.initial, image: null, fallback: item.initial, icon: null, size: 32, label: item.label, shape: "round", loading: false, status: "online", items: [], maxVisible: 5, expanded: false }, row);
            var copy = document.createElement("span");
            copy.className = "dialog-subscription-copy";
            copy.appendChild(createText("strong", item.label));
            copy.appendChild(createText("small", item.detail));
            row.appendChild(copy);
            child(components.basicButton, { label: item.subscribed ? item.subscribedLabel : item.actionLabel, variant: "secondary-blue", size: "medium", width: "default", icon: item.subscribed ? "check" : null, disabled: false, loading: false }, row);
          });
          function filter(event) {
            var query = String(event.detail && event.detail.value || "").trim().toLowerCase();
            list.querySelectorAll("[data-dialog-search-item]").forEach(function (row) { row.hidden = Boolean(query) && row.dataset.searchText.indexOf(query) < 0; });
          }
          search.element.addEventListener("b2b:input-change", filter);
          localCleanups.push(function () { search.element.removeEventListener("b2b:input-change", filter); });
        }
      }

      function compose() {
        destroyChildren();
        var closeSlot = root.querySelector("[data-dialog-close-slot]");
        var content = root.querySelector("[data-dialog-content-slot]");
        var cancelSlot = root.querySelector("[data-dialog-cancel-slot]");
        var alternativeSlot = root.querySelector("[data-dialog-alternative-slot]");
        var confirmSlot = root.querySelector("[data-dialog-confirm-slot]");
        if (props.closable) child(components.iconButton, { variant: "Button_Icon", icon: "close", label: "关闭", size: 32, disabled: false, tooltip: false, items: [] }, closeSlot).element.setAttribute("data-dialog-action", "close");
        if (props.cancelLabel) child(components.basicButton, { variant: "secondary-gray", label: props.cancelLabel, size: "medium", width: "default", icon: null, disabled: false, loading: false }, cancelSlot).element.setAttribute("data-dialog-action", "cancel");
        if (props.alternativeLabel) child(components.basicButton, { variant: "secondary-gray", label: props.alternativeLabel, size: "medium", width: "default", icon: null, disabled: false, loading: false }, alternativeSlot).element.setAttribute("data-dialog-action", "alternative");
        child(components.basicButton, { variant: props.variant === "destructive" ? "danger" : "primary", label: props.confirmLabel, size: "medium", width: "default", icon: null, disabled: props.confirmDisabled, loading: props.confirmLoading }, confirmSlot).element.setAttribute("data-dialog-action", "confirm");
        composeContent(content);
        setupOverflowState();
      }

      function setupOverflowState() {
        var main = root.querySelector("main");
        var content = root.querySelector("[data-dialog-content-slot]");
        var frame = 0;
        syncOverflow = function () {
          var overflowing = Boolean(props.scrollable && root.open && main.scrollHeight > main.clientHeight + 1);
          root.classList.toggle("is-overflowing", overflowing);
        };
        scheduleOverflow = function () {
          if (frame) global.cancelAnimationFrame(frame);
          frame = global.requestAnimationFrame(function () { frame = 0; syncOverflow(); });
        };
        var observer = global.ResizeObserver ? new global.ResizeObserver(scheduleOverflow) : null;
        if (observer) {
          observer.observe(main);
          observer.observe(content);
        }
        global.addEventListener("resize", scheduleOverflow);
        scheduleOverflow();
        localCleanups.push(function () {
          if (observer) observer.disconnect();
          if (frame) global.cancelAnimationFrame(frame);
          global.removeEventListener("resize", scheduleOverflow);
          root.classList.remove("is-overflowing");
        });
      }

      function syncBodyLock() {
        document.body.classList.toggle("is-dialog-open", Boolean(document.querySelector("dialog.source-dialog-composed[open]")));
      }

      function focusables() {
        return Array.from(root.querySelectorAll("button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[tabindex]:not([tabindex='-1'])")).filter(function (node) { return !node.hidden && node.getClientRects().length; });
      }

      function setOpen(open, source, emit, restore) {
        var changed = Boolean(root.open) !== Boolean(open);
        if (open && !root.open) {
          restoreFocus = document.activeElement;
          root.showModal();
          syncBodyLock();
          syncOverflow();
          scheduleOverflow();
          var first = focusables()[0];
          if (first) first.focus();
        }
        if (!open && root.open) {
          root.close();
          syncBodyLock();
          syncOverflow();
          if (restore !== false && restoreFocus && restoreFocus.focus) restoreFocus.focus();
        }
        props.open = Boolean(open);
        if (changed && emit !== false) runtime.emit(root, "b2b:dialog-open-change", { open: Boolean(open), source: source, variant: props.variant });
      }

      function action(event) {
        var target = event.target.closest("[data-dialog-action]");
        if (!target || !root.contains(target)) return;
        var name = target.dataset.dialogAction;
        runtime.emit(root, "b2b:dialog-action", { action: name, variant: props.variant });
        setOpen(false, name, true, true);
      }

      function backdrop(event) {
        if (event.target === root && props.closeOnBackdrop) {
          runtime.emit(root, "b2b:dialog-action", { action: "backdrop", variant: props.variant });
          setOpen(false, "backdrop", true, true);
        }
      }

      function cancel(event) {
        if (!props.closeOnEscape) { event.preventDefault(); return; }
        event.preventDefault();
        runtime.emit(root, "b2b:dialog-action", { action: "escape", variant: props.variant });
        setOpen(false, "escape", true, true);
      }

      function trapFocus(event) {
        if (event.key !== "Tab" || !root.open) return;
        var targets = focusables();
        if (!targets.length) { event.preventDefault(); root.focus(); return; }
        var first = targets[0], last = targets[targets.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }

      return runtime.createInstance(root, {
        onMount: function () {
          compose();
          root.addEventListener("click", action);
          root.addEventListener("click", backdrop);
          root.addEventListener("cancel", cancel);
          root.addEventListener("keydown", trapFocus);
          if (props.open) setOpen(true, "api", false, false);
          return function () {
            if (root.open) setOpen(false, "destroy", false, true);
            destroyChildren();
            root.removeEventListener("click", action);
            root.removeEventListener("click", backdrop);
            root.removeEventListener("cancel", cancel);
            root.removeEventListener("keydown", trapFocus);
            syncBodyLock();
          };
        },
        update: function (next) {
          var candidate = Object.assign({}, props, next || {});
          assertProps(candidate);
          var mounted = Boolean(root.parentElement);
          if (root.open) setOpen(false, "update", false, false);
          destroyChildren();
          var replacement = shell(candidate);
          Array.from(root.attributes).forEach(function (attribute) { root.removeAttribute(attribute.name); });
          Array.from(replacement.attributes).forEach(function (attribute) { root.setAttribute(attribute.name, attribute.value); });
          root.replaceChildren.apply(root, Array.from(replacement.childNodes));
          Object.keys(props).forEach(function (key) { delete props[key]; });
          Object.assign(props, candidate);
          if (mounted) compose();
          if (props.open) setOpen(true, "update", true, false);
        },
        validate: function () {
          var errors = [];
          assertProps(props);
          if (!root.matches("dialog.source-native-dialog.source-dialog-composed[data-dialog-variant='" + props.variant + "']")) errors.push("C-45 modal shell anatomy missing");
          if (root.getAttribute("aria-modal") !== "true") errors.push("C-45 aria-modal must be true");
          var titleId = root.getAttribute("aria-labelledby");
          if (!titleId || !root.querySelector("#" + titleId)) errors.push("C-45 accessible title ownership missing");
          var expectedActions = 1 + (props.cancelLabel ? 1 : 0) + (props.alternativeLabel ? 1 : 0);
          if (root.querySelectorAll("footer [data-component-reference='C-02']").length !== expectedActions) errors.push("C-45 action Renderer count mismatch");
          if (props.closable && root.querySelectorAll("[data-dialog-close-slot] [data-component-reference='C-04']").length !== 1) errors.push("C-45 must compose one real C-04 close Renderer");
          if (root.querySelector("[data-dialog-close-slot] [role='tooltip'],[data-dialog-close-slot] .button-tooltip")) errors.push("C-45 close action must not render Tooltip");
          if (props.variant === "form" && root.querySelectorAll("[data-dialog-content-slot] [data-component-reference='C-21']").length !== props.fields.length) errors.push("C-45 form child Renderer count mismatch");
          if (props.variant === "task" && (root.querySelectorAll("[data-dialog-content-slot] > .dialog-task-frame").length !== 1 || root.querySelectorAll(".dialog-task-frame > [data-component-reference='C-11']").length !== 1)) errors.push("C-45 task frame or child Renderer missing");
          if (props.variant === "choice" && root.querySelectorAll("[data-dialog-content-slot] [data-component-reference='C-22']").length !== 1) errors.push("C-45 choice child Renderer missing");
          if (props.variant === "settings" && (root.querySelectorAll("[data-component-reference='C-41']").length !== 1 || root.querySelectorAll("[data-component-reference='C-22']").length !== 1)) errors.push("C-45 settings composition mismatch");
          if (props.variant === "preferences" && (root.querySelectorAll("[data-component-reference='C-22']").length !== 1 || root.querySelectorAll("[data-component-reference='C-23']").length !== 1 || root.querySelectorAll("[data-component-reference='C-27']").length !== props.switches.length)) errors.push("C-45 preferences composition mismatch");
          if (props.variant === "subscription" && (root.querySelectorAll("[data-dialog-content-slot] [data-component-reference='C-21']").length !== 1 || root.querySelectorAll("[data-component-reference='C-32']").length !== props.subscriptions.length || root.querySelectorAll(".dialog-subscription-row [data-component-reference='C-02']").length !== props.subscriptions.length)) errors.push("C-45 subscription composition mismatch");
          children.forEach(function (instance) { var audit = instance.validate(); if (!audit.valid) errors.push(instance.definition.id + " child invalid: " + audit.errors.join("; ")); });
          return errors;
        }
      });
    }
  });
})(window);
