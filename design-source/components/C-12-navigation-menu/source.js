(function registerNavigationMenuCanonicalSource(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  var H = global.B2BDesignSource && global.B2BDesignSource.componentFactories;
  if (!runtime) throw new Error("C-12 source requires components/runtime/core.js");
  if (!H) throw new Error("C-12 source requires shared canonical component factories");

  var VARIANTS = ["top-horizontal-web", "side-web-expanded", "side-web-collapsed", "side-desktop", "side-desktop-tree", "no-background"];
  var TOP_VARIANT = "top-horizontal-web";
  var WEB_VARIANTS = ["side-web-expanded", "side-web-collapsed"];
  var DESKTOP_VARIANTS = ["side-desktop", "side-desktop-tree", "no-background"];

  function text(value) { return value == null ? "" : String(value); }
  function own(object, key) { return Object.prototype.hasOwnProperty.call(object, key); }
  function clampWidth(value) { return Math.max(220, Math.min(440, Math.round(Number(value) || 220))); }
  function enabled(items) { return items.filter(function (item) { return !item.disabled; }); }
  function plainObject(value) { return value && Object.prototype.toString.call(value) === "[object Object]"; }
  function assertFields(value, fields, path) {
    runtime.assert(plainObject(value), path + " must be an object");
    var unknown = Object.keys(value).filter(function (key) { return fields.indexOf(key) < 0; });
    runtime.assert(!unknown.length, path + " received unsupported fields: " + unknown.join(", "));
  }
  function sourceElement(markup) {
    var template = global.document.createElement("template");
    template.innerHTML = String(markup).trim();
    var element = template.content.firstElementChild;
    runtime.assert(element, "C-12 canonical composition did not create an element");
    return element;
  }
  function focusPopupNode(node) {
    if (!node) return;
    try { node.focus({ preventScroll: true }); }
    catch (error) { node.focus(); }
  }

  var navigationMenuSource = {
    create: function createNavigationMenu(inputProps) {
      /* C-12 accepts caller data only. Renderer presets are documentation
       * specimens and must never leak their demo items/actions into the
       * production API. */
      var props = Object.assign({
        variant: TOP_VARIANT,
        items: [],
        activeId: null,
        expandedIds: [],
        brand: { label: "项目中心", icon: "deployed_code" },
        actions: [],
        width: 220,
        ariaLabel: "导航菜单",
        moreOpen: false
      }, inputProps || {});
      runtime.assertEnum(props.variant, VARIANTS, "C-12 variant");
      runtime.assert(Array.isArray(props.items) && props.items.length > 0, "C-12 requires at least one navigation item");
      runtime.assert(Array.isArray(props.expandedIds), "C-12 expandedIds must be an array");
      runtime.assert(Array.isArray(props.actions), "C-12 actions must be an array");
      runtime.assert(props.activeId === null || typeof props.activeId === "string", "C-12 activeId must be a string or null");
      runtime.assert(props.expandedIds.every(function (id) { return typeof id === "string" && id.trim(); }), "C-12 expandedIds must contain non-empty strings");
      runtime.assert(typeof props.moreOpen === "boolean", "C-12 moreOpen must be boolean");
      runtime.assert(typeof props.ariaLabel === "string" && props.ariaLabel.trim(), "C-12 ariaLabel must be a non-empty string");

      var isTop = props.variant === TOP_VARIANT;
      var isSide = !isTop;
      var isWeb = WEB_VARIANTS.indexOf(props.variant) >= 0;
      var isDesktop = DESKTOP_VARIANTS.indexOf(props.variant) >= 0;
      var isTree = props.variant === "side-desktop-tree" || props.variant === "no-background";
      var isNoBackground = props.variant === "no-background";
      var isCollapsed = props.variant === "side-web-collapsed";
      var maxDepth = isDesktop ? 4 : 3;
      var baseId = runtime.uid("c12-navigation");
      var itemById = Object.create(null);
      var itemButtonById = Object.create(null);
      var nodeById = Object.create(null);
      var expandedIds = props.expandedIds.map(text);
      var activeId = props.activeId == null ? null : text(props.activeId);
      var cleanup = [];
      var timers = [];
      var frames = [];
      var resizeObserver = null;
      var destroyed = false;
      runtime.assert(typeof props.width === "number" && Number.isFinite(props.width) && props.width >= 220 && props.width <= 440, "C-12 width must be a number from 220 to 440");
      var width = clampWidth(props.width);
      var flyoutSourceId = null;
      var flyoutPinned = false;
      var flyoutCloseTimer = null;
      var suppressFlyoutFocus = false;
      var resizeDrag = null;
      var scrollbarDrag = null;
      var scrollbarHideTimer = null;
      var lastInputMethod = "pointer";
      var autoOverflowIds = [];
      var topMenu = null;
      var topMenuPortalMounted = false;
      var topMenuBound = false;
      var actionMenuEntries = [];
      var actionMenuPortalsMounted = false;
      var actionMenuListenersActive = false;
      var actionMenuSequence = 0;
      runtime.assert(!own(inputProps || {}, "actions") || isTop, "C-12 actions are supported only by top-horizontal-web");
      runtime.assert(!own(inputProps || {}, "width") || isDesktop, "C-12 width is supported only by Desktop variants");
      runtime.assert(!own(inputProps || {}, "brand") || isTop || isWeb || isDesktop, "C-12 brand is supported by all navigation variants");
      runtime.assert(!own(inputProps || {}, "moreOpen") || isTop, "C-12 moreOpen is supported only by top-horizontal-web");

      assertFields(props.brand, ["label", "icon", "logoSrc", "logoAlt", "href", "ariaLabel"], "C-12.brand");
      runtime.assert(typeof props.brand.label === "string" && props.brand.label.trim(), "C-12.brand.label must be a non-empty string");
      ["icon", "logoSrc", "logoAlt", "href", "ariaLabel"].forEach(function (key) {
        runtime.assert(props.brand[key] === undefined || typeof props.brand[key] === "string", "C-12.brand." + key + " must be a string");
      });
      runtime.assert(!(props.brand.icon && props.brand.logoSrc), "C-12.brand.icon and logoSrc are mutually exclusive");

      props.actions.forEach(function (action, actionIndex) {
        var path = "C-12.actions[" + actionIndex + "]";
        assertFields(action, ["id", "kind", "label", "icon", "text", "image", "fallback", "badge", "disabled"], path);
        runtime.assert(typeof action.id === "string" && action.id.trim(), path + ".id must be a non-empty string");
        runtime.assertEnum(action.kind, ["icon-button", "button", "avatar"], path + ".kind");
        runtime.assert(typeof action.label === "string" && action.label.trim(), path + ".label must be a non-empty string");
        runtime.assert(action.disabled === undefined || typeof action.disabled === "boolean", path + ".disabled must be boolean");
        runtime.assert(action.badge === undefined || action.badge === null || typeof action.badge === "string" || typeof action.badge === "number" || typeof action.badge === "boolean", path + ".badge has an invalid type");
        if (action.kind === "icon-button") runtime.assert(typeof action.icon === "string" && action.icon.trim(), path + ".icon is required for icon-button");
        if (action.kind === "button") runtime.assert(action.icon === undefined || typeof action.icon === "string" && action.icon.trim(), path + ".icon must be a non-empty string");
        if (action.kind === "avatar") {
          runtime.assert(action.icon === undefined, path + ".icon is not supported by avatar");
          runtime.assert(action.image === undefined || typeof action.image === "string" && action.image.trim(), path + ".image must be a non-empty URL string");
          runtime.assert(action.text === undefined || typeof action.text === "string", path + ".text must be a string");
          runtime.assert(action.fallback === undefined || typeof action.fallback === "string" && action.fallback.trim(), path + ".fallback must be a non-empty string");
          runtime.assert(Boolean(action.image || action.text || action.fallback), path + " requires image, text, or fallback");
        } else {
          runtime.assert(action.text === undefined && action.image === undefined && action.fallback === undefined, path + " avatar fields require kind=avatar");
        }
      });
      runtime.assert(new Set(props.actions.map(function (action) { return action.id; })).size === props.actions.length, "C-12 action ids must be unique");

      function normalizeActionItems(source, depth, path) {
        runtime.assert(depth <= 3, path + " supports at most three action-menu levels");
        var actionIds = Object.create(null);
        function visit(list, currentDepth, currentPath) {
          runtime.assert(currentDepth <= 3, currentPath + " supports at most three action-menu levels");
          return list.map(function (action, actionIndex) {
            var actionPath = currentPath + "[" + actionIndex + "]";
            assertFields(action, ["id", "label", "icon", "danger", "disabled", "children"], actionPath);
            runtime.assert(typeof action.id === "string" && action.id.trim(), actionPath + ".id must be a non-empty string");
            runtime.assert(!actionIds[action.id], actionPath + ".id must be unique within its row action menu");
            actionIds[action.id] = true;
            runtime.assert(typeof action.label === "string" && action.label.trim(), actionPath + ".label must be a non-empty string");
            runtime.assert(action.icon === undefined || typeof action.icon === "string" && action.icon.trim(), actionPath + ".icon must be a non-empty string");
            runtime.assert(action.danger === undefined || typeof action.danger === "boolean", actionPath + ".danger must be boolean");
            runtime.assert(action.disabled === undefined || typeof action.disabled === "boolean", actionPath + ".disabled must be boolean");
            runtime.assert(action.children === undefined || Array.isArray(action.children), actionPath + ".children must be an array");
            var children = Array.isArray(action.children) ? visit(action.children, currentDepth + 1, actionPath + ".children") : [];
            runtime.assert(!children.length || !action.danger, actionPath + " submenu owners cannot be danger actions");
            return {
              id: action.id,
              label: action.label,
              icon: text(action.icon || ""),
              danger: Boolean(action.danger),
              disabled: Boolean(action.disabled),
              children: children
            };
          });
        }
        return visit(source, depth, path);
      }

      function normalizeItems(source, depth, path) {
        runtime.assert(depth <= maxDepth, "C-12 " + props.variant + " supports at most " + maxDepth + " levels");
        return source.map(function (raw, index) {
          var item = raw;
          var itemPath = path === "root" ? "C-12.items[" + index + "]" : path + ".children[" + index + "]";
          assertFields(item, ["id", "label", "icon", "badge", "disabled", "children", "actionItems"], itemPath);
          runtime.assert(typeof item.id === "string" && item.id.trim(), itemPath + ".id must be a non-empty string");
          runtime.assert(typeof item.label === "string" && item.label.trim(), itemPath + ".label must be a non-empty string");
          runtime.assert(item.icon === undefined || typeof item.icon === "string" && item.icon.trim(), itemPath + ".icon must be a non-empty string");
          runtime.assert(item.badge === undefined || item.badge === null || typeof item.badge === "string" || typeof item.badge === "number", itemPath + ".badge has an invalid type");
          runtime.assert(item.disabled === undefined || typeof item.disabled === "boolean", itemPath + ".disabled must be boolean");
          runtime.assert(item.children === undefined || Array.isArray(item.children), itemPath + ".children must be an array");
          runtime.assert(item.actionItems === undefined || Array.isArray(item.actionItems), itemPath + ".actionItems must be an array");
          var id = item.id;
          var label = item.label;
          runtime.assert(!itemById[id], "C-12 item ids must be unique: " + id);
          var children = Array.isArray(item.children) ? normalizeItems(item.children, depth + 1, id) : [];
          var actionItems = Array.isArray(item.actionItems) ? normalizeActionItems(item.actionItems, 1, itemPath + ".actionItems") : [];
          var normalized = {
            id: id,
            label: label,
            icon: text(item.icon || (depth === 1 ? "desktop_windows" : "")),
            badge: own(item, "badge") ? text(item.badge) : "",
            disabled: Boolean(item.disabled),
            actionItems: actionItems,
            children: children,
            depth: depth,
            parentId: path === "root" ? null : path
          };
          itemById[id] = normalized;
          return normalized;
        });
      }

      var items = normalizeItems(props.items, 1, "root");
      runtime.assert(enabled(items).length > 0, "C-12 requires at least one enabled top-level item");
      function firstEnabledLeaf(source) {
        var result = null;
        source.some(function (item) {
          if (item.disabled) return false;
          if (!item.children.length) { result = item; return true; }
          result = firstEnabledLeaf(item.children);
          return Boolean(result);
        });
        return result;
      }
      var fallbackActive = firstEnabledLeaf(items);
      runtime.assert(fallbackActive, "C-12 requires at least one enabled leaf item");
      var requestedItem = activeId && itemById[activeId];
      if (!requestedItem || requestedItem.disabled || requestedItem.children.length) activeId = fallbackActive.id;
      if (isTop) runtime.assert(items.every(function (item) { return !item.children.length; }), "C-12 top-horizontal-web items must be one level");
      runtime.assert(expandedIds.every(function (id) { return itemById[id] && itemById[id].children.length; }), "C-12 expandedIds must reference expandable items");

      function scheduleFrame(callback) {
        var frame = global.requestAnimationFrame(function () {
          frames = frames.filter(function (id) { return id !== frame; });
          if (!destroyed) callback();
        });
        frames.push(frame);
      }
      function scheduleTimer(callback, delay) {
        var timer = global.setTimeout(function () {
          timers = timers.filter(function (id) { return id !== timer; });
          if (!destroyed) callback();
        }, delay);
        timers.push(timer);
      }

      function brandNode(compact) {
        var brand = props.brand || {};
        var anchor = runtime.element("a", { className: "nav-brand", href: text(brand.href || "#overview"), "aria-label": text(brand.ariaLabel || "返回产品首页") });
        if (brand.logoSrc) anchor.appendChild(runtime.element("img", { className: "nav-brand-logo", src: text(brand.logoSrc), alt: text(brand.logoAlt || "") }));
        else anchor.appendChild(runtime.icon(text(brand.icon || "deployed_code")));
        if (!compact) anchor.appendChild(runtime.element("strong", { text: text(brand.label || "项目中心") }));
        return anchor;
      }

      function badgeNode(value) {
        if (value === undefined || value === null || value === false || value === "") return null;
        var dot = value === true;
        var label = dot ? "" : text(value);
        if (label.length > 3 || Number(label) > 999) label = "…";
        var badge = sourceElement(H.sourceBadge({
          variant: dot ? "dot" : "character",
          color: "red",
          appearance: "fill-stroke",
          size: dot ? 8 : 14,
          text: label,
          icon: "",
          cornerShape: "triangle"
        }));
        badge.setAttribute("data-component-reference", "C-33");
        badge.setAttribute("aria-hidden", "true");
        return badge;
      }

      function withActionBadge(control, action) {
        var badge = badgeNode(action && action.badge);
        if (!badge) return control;
        return runtime.element("span", { className: "badge-runtime-host navigation-action-badge-host" }, [control, badge]);
      }

      function makeTopAction(action, index) {
        var id = action.id;
        var label = action.label;
        if (action.kind === "avatar") {
          var avatar = sourceElement(H.sourceAvatar({
            variant: action.image ? "image" : "text",
            text: action.text || action.fallback || "?",
            fallback: action.fallback || action.text || "?",
            image: action.image || null,
            size: 32,
            label: label,
            shape: "round",
            loading: false
          }));
          avatar.setAttribute("data-navigation-action", id);
          if (action.disabled) avatar.disabled = true;
          return withActionBadge(avatar, action);
        }
        if (action.kind === "button") {
          var basicButton = sourceElement(H.sourceBasicButton({ label: label, variant: "primary", size: "medium", width: "default", icon: action.icon || null, disabled: Boolean(action.disabled), loading: false }));
          basicButton.setAttribute("data-component-reference", "C-02");
          basicButton.setAttribute("data-navigation-action", id);
          return withActionBadge(basicButton, action);
        }
        var iconControl = sourceElement(H.sourceIconButton({ variant: "Button_Icon", icon: action.icon, label: label, size: 32, disabled: Boolean(action.disabled), items: [] }));
        iconControl.setAttribute("data-component-reference", "C-04");
        var iconButton = iconControl.querySelector("button");
        iconButton.setAttribute("data-navigation-action", id);
        iconButton.setAttribute("aria-describedby", baseId + "-action-tooltip-" + (index + 1));
        var tooltip = iconControl.querySelector("[role='tooltip']");
        if (tooltip) tooltip.id = baseId + "-action-tooltip-" + (index + 1);
        return withActionBadge(iconControl, action);
      }

      function orderedTopActions() {
        var kindOrder = { button: 0, "icon-button": 1, avatar: 2 };
        return props.actions.map(function (action, index) {
          return { action: action, index: index };
        }).sort(function (left, right) {
          return kindOrder[left.action.kind] - kindOrder[right.action.kind] || left.index - right.index;
        });
      }

      function makeTopActionOverflow() {
        if (!props.actions.length) return null;
        var orderedActions = orderedTopActions();
        var overflow = sourceElement(H.sourceIconButton({
          variant: "menu trigger",
          icon: "more_horiz",
          label: "更多操作",
          size: 32,
          expanded: false,
          items: orderedActions.map(function (entry) { var action = entry.action; return { label: action.label, icon: action.icon || (action.kind === "avatar" ? "person" : "bolt"), disabled: action.disabled }; })
        }));
        overflow.classList.add("top-navigation-actions-overflow");
        overflow.setAttribute("data-component-reference", "C-04");
        overflow.setAttribute("data-navigation-action-root", "");
        Array.from(overflow.querySelectorAll("[data-popup-panel] > .demo-menu-item")).forEach(function (menuItem, index) {
          menuItem.dataset.navigationAction = orderedActions[index].action.id;
        });
        actionMenuEntries.push({
          root: overflow,
          trigger: overflow.querySelector("[data-popup-trigger]"),
          panel: overflow.querySelector("[data-popup-panel]"),
          ownerId: null,
          portal: false
        });
        return overflow;
      }

      function dispatch(name, detail) { runtime.emit(root, name, detail); }

      function syncTopIndicator(immediate) {
        if (!isTop) return;
        var list = root.querySelector(".top-navigation-tabs");
        var active = list && list.querySelector(":scope > .top-nav-tab.is-active:not([hidden]), :scope > .top-nav-more > .top-nav-tab.is-active");
        if (!list || !active || !active.isConnected) return;
        var listRect = list.getBoundingClientRect();
        var activeRect = active.getBoundingClientRect();
        list.style.setProperty("--top-nav-indicator-x", Math.round(activeRect.left - listRect.left + list.scrollLeft) + "px");
        list.style.setProperty("--top-nav-indicator-width", Math.round(activeRect.width) + "px");
        list.style.setProperty("--top-nav-indicator-opacity", "1");
        if (immediate) {
          list.classList.remove("is-indicator-ready");
          scheduleFrame(function () { list.classList.add("is-indicator-ready"); });
        } else list.classList.add("is-indicator-ready");
      }

      function positionTopMenu() {
        var trigger = root.querySelector("[data-top-nav-more] > .top-nav-tab");
        var menu = topMenu;
        if (!trigger || !menu || menu.hidden) return;
        var triggerRect = trigger.getBoundingClientRect();
        var viewportGap = 16;
        var gap = 4;
        menu.style.setProperty("--top-nav-menu-left", Math.round(triggerRect.left) + "px");
        menu.style.setProperty("--top-nav-menu-top", Math.round(triggerRect.bottom + gap) + "px");
        var menuRect = menu.getBoundingClientRect();
        var left = Math.min(Math.max(viewportGap, triggerRect.left), global.innerWidth - menuRect.width - viewportGap);
        var top = triggerRect.bottom + gap;
        if (top + menuRect.height > global.innerHeight - viewportGap && triggerRect.top - menuRect.height - gap >= viewportGap) {
          top = triggerRect.top - menuRect.height - gap;
          menu.style.transformOrigin = "bottom left";
        } else menu.style.transformOrigin = "top left";
        menu.style.setProperty("--top-nav-menu-left", Math.round(Math.max(viewportGap, left)) + "px");
        menu.style.setProperty("--top-nav-menu-top", Math.round(Math.max(viewportGap, top)) + "px");
      }

      function setMoreOpen(open, focusFirst, reason) {
        var more = root.querySelector("[data-top-nav-more]");
        var trigger = more && more.querySelector(":scope > .top-nav-tab");
        var menu = topMenu;
        if (!trigger || !menu) return;
        var wasOpen = trigger.getAttribute("aria-expanded") === "true" && !menu.hidden;
        trigger.setAttribute("aria-expanded", String(open));
        var arrow = trigger.querySelector(".b2b-icon");
        if (arrow) arrow.textContent = open ? "expand_less" : "expand_more";
        menu.hidden = !open;
        menu.setAttribute("aria-hidden", String(!open));
        menu.classList.toggle("is-open", open);
        if (open) {
          positionTopMenu();
          if (focusFirst) {
            var first = menu.querySelector("[role='menuitem']:not(:disabled)");
            focusPopupNode(first);
          }
        }
        if (wasOpen !== open) dispatch("b2b:navigation-more-open", { open: open, reason: reason || "api" });
      }

      function activate(id, reason, focus) {
        id = text(id);
        var item = itemById[id];
        if (!item || item.disabled || item.children.length) return false;
        activeId = id;
        Object.keys(itemButtonById).forEach(function (itemId) {
          var button = itemButtonById[itemId];
          var selected = itemId === id;
          button.classList.toggle("is-active", selected);
          button.classList.toggle("is-active-path", false);
          button.removeAttribute("aria-current");
          if (selected) button.setAttribute("aria-current", "page");
          if (isTop) {
            button.setAttribute("aria-selected", String(selected));
            button.tabIndex = selected ? 0 : -1;
          }
        });
        var cursor = item;
        while (cursor && cursor.parentId && itemButtonById[cursor.parentId]) {
          itemButtonById[cursor.parentId].classList.add("is-active-path");
          cursor = itemById[cursor.parentId];
        }
        if (isTop) {
          var moreButton = root.querySelector("[data-top-nav-more] > .top-nav-tab");
          if (moreButton) moreButton.classList.toggle("is-active", topOverflowed(id));
          if (topMenu) topMenu.querySelectorAll("[data-navigation-more-id]").forEach(function (moreItem) { moreItem.classList.toggle("is-selected", moreItem.dataset.navigationMoreId === id); });
          if (moreButton) setMoreOpen(false, false, reason || "api");
          syncTopIndicator(false);
        }
        if (focus && itemButtonById[id]) focusPopupNode(topOverflowed(id) ? root.querySelector("[data-top-nav-more] > .top-nav-tab") : itemButtonById[id]);
        dispatch("b2b:navigation-change", { id: id, item: item, reason: reason || "api" });
        return true;
      }

      function makeTop() {
        var nav = runtime.element("nav", {
          id: baseId,
          className: "top-navigation",
          "aria-label": props.ariaLabel,
          "data-top-navigation": "",
          "data-component-reference": "C-12",
          "data-component-renderer": "navigationMenu",
          "data-variant": props.variant
        });
        nav.appendChild(brandNode(false));
        var list = runtime.element("div", { className: "top-navigation-tabs", role: "tablist", "aria-label": props.ariaLabel });
        items.forEach(function (item) {
          var selected = item.id === activeId;
          var button = runtime.element("button", {
            className: "top-nav-tab" + (selected ? " is-active" : ""),
            type: "button",
            role: "tab",
            "aria-selected": String(selected),
            "aria-disabled": item.disabled ? "true" : null,
            tabIndex: selected ? 0 : -1,
            disabled: item.disabled,
            title: item.label,
            "data-navigation-id": item.id
          }, runtime.element("span", { text: item.label }));
          itemButtonById[item.id] = button;
          list.appendChild(button);
        });
        {
          var moreRoot = runtime.element("div", { className: "top-nav-more", "data-top-nav-more": "", hidden: true });
          var moreActive = topOverflowed(activeId);
          var moreTrigger = runtime.element("button", { className: "top-nav-tab" + (moreActive ? " is-active" : ""), type: "button", "aria-haspopup": "menu", "aria-expanded": "false", "aria-controls": baseId + "-more-menu", "aria-label": "更多导航" }, [runtime.element("span", { text: "More" }), runtime.icon("expand_more")]);
          var menu = sourceElement(H.sourceDropdownMenu({ items: [], static: false, panelOnly: true, role: "menu", componentReference: false }));
          menu.classList.add("top-nav-menu");
          menu.id = baseId + "-more-menu";
          menu.setAttribute("aria-hidden", "true");
          menu.hidden = true;
          topMenu = menu;
          moreRoot.appendChild(moreTrigger);
          moreRoot.appendChild(menu);
          list.appendChild(moreRoot);
        }
        list.appendChild(runtime.element("span", { className: "top-nav-indicator", "aria-hidden": "true" }));
        nav.appendChild(list);
        var actions = runtime.element("div", { className: "top-navigation-actions" });
        var directActions = runtime.element("div", { className: "top-navigation-actions-direct" });
        orderedTopActions().forEach(function (entry) { directActions.appendChild(makeTopAction(entry.action, entry.index)); });
        actions.appendChild(directActions);
        var actionOverflow = makeTopActionOverflow();
        if (actionOverflow) actions.appendChild(actionOverflow);
        nav.appendChild(actions);
        return nav;
      }

      function topOverflowed(id) { return autoOverflowIds.indexOf(id) >= 0; }

      function rebuildTopMenu() {
        if (!isTop) return;
        var moreRoot = root.querySelector("[data-top-nav-more]");
        var menu = topMenu;
        if (!moreRoot || !menu) return;
        var menuItems = [];
        autoOverflowIds.forEach(function (id) {
          var item = itemById[id];
          if (!item) return;
          menuItems.push({ id: id, label: item.label, icon: item.icon, auxiliary: item.badge, disabled: item.disabled, selected: id === activeId });
        });
        var canonicalMenu = sourceElement(H.sourceDropdownMenu({
          items: menuItems.map(function (item) { return { label: item.label, icon: item.icon || null, auxiliary: item.auxiliary || null, disabled: item.disabled, selected: item.selected, role: "menuitem" }; }),
          static: false,
          panelOnly: true,
          role: "menu",
          componentReference: false
        }));
        canonicalMenu.classList.add("top-nav-menu");
        canonicalMenu.id = menu.id || baseId + "-more-menu";
        Array.from(canonicalMenu.querySelectorAll(":scope > .demo-menu-item")).forEach(function (button, index) {
          var item = menuItems[index];
          button.dataset.navigationMoreId = item.id;
          button.setAttribute("data-auto-overflow-item", "");
        });
        var trigger = moreRoot.querySelector(":scope > .top-nav-tab");
        var wasOpen = trigger && trigger.getAttribute("aria-expanded") === "true" && !menu.hidden;
        canonicalMenu.hidden = !wasOpen || !menuItems.length;
        canonicalMenu.setAttribute("aria-hidden", String(canonicalMenu.hidden));
        canonicalMenu.classList.toggle("is-open", !canonicalMenu.hidden);
        if (topMenuBound) unbindTopMenu(menu);
        menu.replaceWith(canonicalMenu);
        menu = canonicalMenu;
        topMenu = canonicalMenu;
        if (topMenuPortalMounted) bindTopMenu(topMenu);
        moreRoot.hidden = !autoOverflowIds.length;
        var moreActive = topOverflowed(activeId);
        trigger.classList.toggle("is-active", moreActive);
        trigger.tabIndex = moreActive ? 0 : -1;
        if (moreRoot.hidden) {
          trigger.setAttribute("aria-expanded", "false");
          var hiddenArrow = trigger.querySelector(".b2b-icon");
          if (hiddenArrow) hiddenArrow.textContent = "expand_more";
          menu.hidden = true;
          menu.setAttribute("aria-hidden", "true");
          menu.classList.remove("is-open");
        }
        if (!menu.hidden) positionTopMenu();
      }

      function syncTopOverflow() {
        if (!isTop) return;
        var list = root.querySelector(".top-navigation-tabs");
        var moreRoot = root.querySelector("[data-top-nav-more]");
        if (!list || !moreRoot) return;
        autoOverflowIds = [];
        items.forEach(function (item) { itemButtonById[item.id].hidden = false; });
        moreRoot.hidden = true;
        if (list.scrollWidth > list.clientWidth + 1) {
          moreRoot.hidden = false;
          for (var index = items.length - 1; index >= 0 && list.scrollWidth > list.clientWidth + 1; index -= 1) {
            itemButtonById[items[index].id].hidden = true;
            autoOverflowIds.unshift(items[index].id);
          }
        }
        rebuildTopMenu();
        syncTopIndicator(false);
      }

      function makeActionMenu(item, surface) {
        if (!item.actionItems.length) return null;
        function canonicalActionItems(actions) {
          return actions.map(function (action) {
            return {
              label: action.label,
              icon: action.icon || null,
              danger: action.danger,
              disabled: action.disabled,
              role: "menuitem",
              open: false,
              children: canonicalActionItems(action.children)
            };
          });
        }
        var wrap = sourceElement(H.sourceIconButton({
          variant: "menu trigger",
          icon: "more_horiz",
          label: "更多操作",
          size: 24,
          tooltip: false,
          expanded: false,
          items: canonicalActionItems(item.actionItems)
        }));
        wrap.classList.add("side-nav-action-wrap");
        wrap.setAttribute("data-component-reference", "C-04");
        wrap.setAttribute("data-navigation-action-root", "");
        var trigger = wrap.querySelector("[data-popup-trigger]");
        var menu = wrap.querySelector("[data-popup-panel]");
        if (trigger) {
          trigger.classList.add("side-nav-action");
        }
        if (menu) menu.classList.add("side-nav-action-menu");
        function bindActionItems(panel, actions) {
          Array.from(panel.children).filter(function (child) { return child.classList && child.classList.contains("demo-menu-item"); }).forEach(function (menuItem, index) {
            var action = actions[index];
            if (!action) return;
            menuItem.dataset.navigationOwnerId = item.id;
            menuItem.dataset.navigationActionId = action.id;
            if (action.children.length) menuItem.dataset.navigationSubmenuAction = action.id;
            else menuItem.dataset.navigationItemAction = action.id;
            var childPanel = menuItem.querySelector(":scope > .submenu-panel");
            if (childPanel) bindActionItems(childPanel, action.children);
          });
        }
        bindActionItems(menu, item.actionItems);
        var entry = { root: wrap, trigger: trigger, panel: menu, ownerId: item.id, surface: surface || "root", portal: false, bound: false };
        actionMenuEntries.push(entry);
        if (actionMenuPortalsMounted) mountActionMenuPortal(entry);
        return wrap;
      }

      function createSideNode(item, treeMode) {
        var hasChildren = item.children.length > 0;
        var expanded = expandedIds.indexOf(item.id) >= 0;
        var node = runtime.element("div", { className: "side-nav-node is-level-" + item.depth + (expanded ? " is-expanded" : ""), "data-navigation-node": item.id });
        var button = runtime.element("button", {
          className: "side-nav-item" + (item.id === activeId ? " is-active" : "") + (item.actionItems.length ? " has-action" : ""),
          type: "button",
          disabled: item.disabled,
          "data-navigation-id": item.id,
          "data-nav-key": item.id,
          "data-side-nav-expand": hasChildren ? "" : null,
          "aria-expanded": hasChildren ? String(expanded) : null,
          "aria-current": item.id === activeId ? "page" : null
        });
        if (treeMode) {
          button.appendChild(runtime.icon(hasChildren && expanded ? "arrow_drop_down" : "arrow_right", "side-nav-tree-toggle" + (hasChildren ? "" : " is-placeholder")));
          button.appendChild(runtime.icon(item.icon || "view_sidebar", "side-nav-tree-icon"));
        } else if (item.depth === 1) button.appendChild(runtime.icon(item.icon || "desktop_windows"));
        button.appendChild(runtime.element("span", { className: "side-nav-label", title: item.label, text: item.label }));
        if (item.badge) button.appendChild(runtime.element("span", { className: "side-nav-badge", text: item.badge }));
        if (hasChildren && !treeMode) button.appendChild(runtime.icon(expanded ? "expand_less" : "expand_more", "side-nav-arrow"));
        itemButtonById[item.id] = button;
        nodeById[item.id] = node;
        node.appendChild(button);
        var action = makeActionMenu(item, "root");
        if (action) node.appendChild(action);
        if (hasChildren) {
          var children = runtime.element("div", { className: "side-nav-children", hidden: !expanded });
          item.children.forEach(function (child) { children.appendChild(createSideNode(child, treeMode)); });
          node.appendChild(children);
        }
        return node;
      }

      function scrollbar(variant) {
        return runtime.element("div", { className: "scrollbar-track side-nav-scrollbar-track is-" + variant, "data-scrollbar-track": "", "data-axis": "vertical" }, runtime.element("button", { className: "scrollbar-thumb", type: "button", role: "scrollbar", "data-scrollbar-thumb": "", "aria-orientation": "vertical", "aria-label": "导航滚动条", "aria-valuemin": "0", "aria-valuemax": "0", "aria-valuenow": "0", "aria-valuetext": "0 / 0", disabled: true }));
      }

      function makeWeb() {
        var nav = runtime.element("nav", {
          id: baseId,
          className: "side-web-navigation" + (isCollapsed ? " is-collapsed" : "") + (isNoBackground ? " is-no-background" : ""),
          "aria-label": props.ariaLabel,
          "data-side-web-nav": "",
          "data-scrollbar-spec": "",
          "data-component-reference": "C-12",
          "data-component-renderer": "navigationMenu",
          "data-variant": props.variant
        });
        nav.style.setProperty("--side-web-width", isCollapsed ? "64px" : "240px");
        nav.appendChild(makeSideHeader());
        var list = runtime.element("div", { className: "side-web-list", "data-scrollbar-viewport": "", tabIndex: 0, "aria-label": props.ariaLabel + "菜单" });
        items.forEach(function (item) { list.appendChild(createSideNode(item, false)); });
        nav.appendChild(list);
        nav.appendChild(scrollbar("web"));
        nav.appendChild(makeSideFooter());
        nav.appendChild(makeFlyout());
        return nav;
      }

      function makeSideHeader() {
        var header = runtime.element("div", { className: "side-navigation-header" });
        header.appendChild(brandNode(false));
        return header;
      }

      function makeSideFooter() {
        var footer = runtime.element("div", { className: "side-navigation-footer" });
        footer.appendChild(runtime.element("button", {
          className: "side-navigation-collapse b2b-button is-subtle is-h32",
          type: "button",
          "data-side-nav-collapse": "",
          "aria-expanded": String(!isCollapsed),
          "aria-label": isCollapsed ? "展开导航" : "收缩导航"
        }, [runtime.icon("menu_open"), runtime.element("span", { className: "side-navigation-collapse-label", text: isCollapsed ? "展开导航" : "收缩导航" })]));
        return footer;
      }

      function makeFlyout() {
        var flyout = runtime.element("div", { className: "side-nav-flyout", "data-side-nav-flyout": "", hidden: true });
        flyout.appendChild(runtime.element("strong", { text: "" }));
        flyout.appendChild(runtime.element("div", { className: "side-nav-flyout-list", "data-side-nav-flyout-list": "" }));
        return flyout;
      }

      function makeDesktop() {
        var nav = runtime.element("nav", {
          id: baseId,
          className: "side-desktop-navigation" + (isTree ? " is-tree" : "") + (isNoBackground ? " is-no-background" : ""),
          "aria-label": props.ariaLabel,
          "data-side-desktop-nav": "",
          "data-scrollbar-spec": "",
          "data-width": width,
          "data-component-reference": "C-12",
          "data-component-renderer": "navigationMenu",
          "data-variant": props.variant
        });
        nav.style.setProperty("--side-desktop-width", width + "px");
        nav.appendChild(makeSideHeader());
        var list = runtime.element("div", { className: "side-desktop-list", "data-scrollbar-viewport": "", tabIndex: 0, "aria-label": props.ariaLabel + "菜单" });
        items.forEach(function (item) { list.appendChild(createSideNode(item, isTree)); });
        nav.appendChild(list);
        nav.appendChild(scrollbar("desktop"));
        nav.appendChild(makeSideFooter());
        nav.appendChild(runtime.element("button", { className: "side-desktop-resizer", type: "button", "data-nav-resizer": "", role: "separator", "aria-orientation": "vertical", "aria-valuemin": "220", "aria-valuemax": "440", "aria-valuenow": width, "aria-label": "拖动或使用方向键调整导航宽度" }));
        nav.appendChild(makeFlyout());
        return nav;
      }

      var root = isTop ? makeTop() : (isWeb ? makeWeb() : makeDesktop());

      function actionMenuEntry(node) {
        return actionMenuEntries.find(function (entry) {
          return entry.root && entry.root.contains(node) || entry.panel && entry.panel.contains(node);
        }) || null;
      }

      function directMenuItems(panel) {
        return Array.from(panel && panel.children || []).filter(function (child) {
          return child.classList && child.classList.contains("demo-menu-item") && !child.disabled && child.getAttribute("aria-disabled") !== "true";
        });
      }

      function closeSubmenus(scope) {
        if (!scope) return;
        scope.querySelectorAll("[data-submenu-owner]").forEach(function (owner) {
          owner.setAttribute("aria-expanded", "false");
          var panel = owner.querySelector(":scope > .submenu-panel");
          if (panel) panel.setAttribute("aria-hidden", "true");
        });
      }

      function setSubmenuOpen(owner, open, focusFirst) {
        if (!owner || !owner.hasAttribute("data-submenu-owner") || owner.getAttribute("aria-disabled") === "true") return false;
        var panel = owner.querySelector(":scope > .submenu-panel");
        if (!panel) return false;
        var parentPanel = owner.parentElement;
        directMenuItems(parentPanel).forEach(function (sibling) {
          if (sibling === owner || !sibling.hasAttribute("data-submenu-owner")) return;
          sibling.setAttribute("aria-expanded", "false");
          var siblingPanel = sibling.querySelector(":scope > .submenu-panel");
          if (siblingPanel) siblingPanel.setAttribute("aria-hidden", "true");
        });
        owner.setAttribute("aria-expanded", String(open));
        panel.setAttribute("aria-hidden", String(!open));
        if (!open) closeSubmenus(panel);
        if (open) {
          panel.style.top = "-4px";
          panel.style.right = "auto";
          panel.style.left = "calc(100% + 4px)";
          var ownerRect = owner.getBoundingClientRect();
          var panelRect = panel.getBoundingClientRect();
          if (panelRect.right > global.innerWidth - 12) {
            if (ownerRect.left - panelRect.width - 4 >= 12) {
              panel.style.right = "calc(100% + 4px)";
              panel.style.left = "auto";
            } else {
              panel.style.right = "auto";
              panel.style.left = Math.round(global.innerWidth - 12 - ownerRect.left - panelRect.width) + "px";
            }
          }
        }
        if (open && focusFirst) focusPopupNode(directMenuItems(panel)[0]);
        return true;
      }

      function positionActionMenu(entry) {
        if (!entry || !entry.trigger || !entry.panel || entry.panel.hidden || entry.trigger.getAttribute("aria-expanded") !== "true") return;
        var triggerRect = entry.trigger.getBoundingClientRect();
        var gap = 4;
        var viewportGap = 12;
        entry.panel.style.setProperty("--navigation-action-menu-left", Math.round(triggerRect.right) + "px");
        entry.panel.style.setProperty("--navigation-action-menu-top", Math.round(entry.ownerId ? triggerRect.top : triggerRect.bottom + gap) + "px");
        var panelRect = entry.panel.getBoundingClientRect();
        var opensBesideRow = entry.ownerId !== null;
        var left = opensBesideRow ? triggerRect.right + gap : triggerRect.right - panelRect.width;
        if (opensBesideRow && left + panelRect.width > global.innerWidth - viewportGap && triggerRect.left - panelRect.width - gap >= viewportGap) left = triggerRect.left - panelRect.width - gap;
        left = Math.min(Math.max(viewportGap, left), global.innerWidth - panelRect.width - viewportGap);
        var top = opensBesideRow ? triggerRect.top : triggerRect.bottom + gap;
        if (opensBesideRow) top = Math.min(Math.max(viewportGap, top), global.innerHeight - panelRect.height - viewportGap);
        else if (top + panelRect.height > global.innerHeight - viewportGap && triggerRect.top - panelRect.height - gap >= viewportGap) top = triggerRect.top - panelRect.height - gap;
        entry.panel.style.transformOrigin = opensBesideRow && left >= triggerRect.right ? "top left" : "top right";
        entry.panel.style.setProperty("--navigation-action-menu-left", Math.round(Math.max(viewportGap, left)) + "px");
        entry.panel.style.setProperty("--navigation-action-menu-top", Math.round(Math.max(viewportGap, top)) + "px");
      }

      function bindTopMenu(menu) {
        if (!menu || topMenuBound) return;
        menu.addEventListener("click", onClick);
        menu.addEventListener("keydown", onKeydown);
        menu.addEventListener("pointerdown", onPointerDown);
        topMenuBound = true;
      }

      function unbindTopMenu(menu) {
        if (!menu || !topMenuBound) return;
        menu.removeEventListener("click", onClick);
        menu.removeEventListener("keydown", onKeydown);
        menu.removeEventListener("pointerdown", onPointerDown);
        topMenuBound = false;
      }

      function mountTopMenuPortal() {
        if (!isTop || !topMenu || topMenuPortalMounted) return;
        global.document.body.appendChild(topMenu);
        topMenuPortalMounted = true;
        bindTopMenu(topMenu);
      }

      function destroyTopMenuPortal() {
        if (!topMenu) return;
        unbindTopMenu(topMenu);
        if (topMenuPortalMounted && topMenu.parentNode) topMenu.remove();
        topMenuPortalMounted = false;
      }

      function mountActionMenuPortals() {
        actionMenuPortalsMounted = true;
        actionMenuEntries.forEach(mountActionMenuPortal);
      }

      function mountActionMenuPortal(entry) {
        if (!entry || entry.portal || !entry.trigger || !entry.panel) return;
        actionMenuSequence += 1;
        var panelId = baseId + "-action-menu-" + actionMenuSequence;
        entry.trigger.setAttribute("aria-controls", panelId);
        entry.panel.id = panelId;
        entry.panel.classList.add("navigation-action-menu-portal");
        entry.panel.setAttribute("data-source-dropdown-menu", "");
        entry.panel.hidden = true;
        entry.panel.setAttribute("aria-hidden", "true");
        global.document.body.appendChild(entry.panel);
        entry.portal = true;
        if (actionMenuListenersActive) bindActionMenuEntry(entry);
      }

      function bindActionMenuEntry(entry) {
        if (!entry || !entry.panel || entry.bound) return;
        entry.panel.addEventListener("click", onClick);
        entry.panel.addEventListener("keydown", onKeydown);
        entry.panel.addEventListener("pointerover", onActionMenuPointerOver);
        entry.panel.addEventListener("pointerdown", onPointerDown);
        entry.bound = true;
      }

      function unbindActionMenuEntry(entry) {
        if (!entry || !entry.panel || !entry.bound) return;
        entry.panel.removeEventListener("click", onClick);
        entry.panel.removeEventListener("keydown", onKeydown);
        entry.panel.removeEventListener("pointerover", onActionMenuPointerOver);
        entry.panel.removeEventListener("pointerdown", onPointerDown);
        entry.bound = false;
      }

      function pruneDetachedFlyoutActionMenus() {
        for (var index = actionMenuEntries.length - 1; index >= 0; index -= 1) {
          var entry = actionMenuEntries[index];
          if (entry.surface !== "flyout" || entry.root.isConnected) continue;
          unbindActionMenuEntry(entry);
          if (entry.panel && entry.panel.parentNode) entry.panel.remove();
          actionMenuEntries.splice(index, 1);
        }
      }

      function destroyActionMenuPortals() {
        actionMenuEntries.forEach(function (entry) {
          unbindActionMenuEntry(entry);
          if (entry.panel && entry.panel.parentNode) entry.panel.remove();
          entry.portal = false;
        });
        actionMenuPortalsMounted = false;
      }

      function scrollbarParts() {
        if (isTop) return null;
        return {
          viewport: root.querySelector("[data-scrollbar-viewport]"),
          track: root.querySelector("[data-scrollbar-track]"),
          thumb: root.querySelector("[data-scrollbar-thumb]")
        };
      }

      function cancelScrollbarHide() {
        if (!scrollbarHideTimer) return;
        global.clearTimeout(scrollbarHideTimer);
        timers = timers.filter(function (id) { return id !== scrollbarHideTimer; });
        scrollbarHideTimer = null;
      }

      function showScrollbarTransient() {
        if (isTop || destroyed) return;
        cancelScrollbarHide();
        root.classList.add("is-scrollbar-active");
        scrollbarHideTimer = global.setTimeout(function () {
          timers = timers.filter(function (id) { return id !== scrollbarHideTimer; });
          scrollbarHideTimer = null;
          if (!scrollbarDrag) root.classList.remove("is-scrollbar-active");
        }, 640);
        timers.push(scrollbarHideTimer);
      }

      function syncScrollbarFocusVisibility() {
        if (isTop) return;
        root.classList.toggle("is-scrollbar-focus-visible", lastInputMethod === "keyboard" && root.contains(global.document.activeElement));
      }

      function updateScrollbar() {
        var parts = scrollbarParts();
        if (!parts || !parts.viewport || !parts.track || !parts.thumb) return;
        var trackLength = parts.track.clientHeight;
        var viewportLength = parts.viewport.clientHeight;
        var contentLength = parts.viewport.scrollHeight;
        var scrollRange = Math.max(0, contentLength - viewportLength);
        var thumbLength = Math.max(24, Math.min(trackLength, Math.round(trackLength * viewportLength / Math.max(contentLength, 1))));
        var thumbRange = Math.max(0, trackLength - thumbLength);
        var scrollValue = Math.max(0, Math.min(scrollRange, parts.viewport.scrollTop));
        var thumbOffset = scrollRange ? Math.round(thumbRange * scrollValue / scrollRange) : 0;
        parts.thumb.style.height = thumbLength + "px";
        parts.thumb.style.transform = "translateY(" + thumbOffset + "px)";
        parts.thumb.disabled = scrollRange === 0;
        parts.thumb.setAttribute("aria-valuemin", "0");
        parts.thumb.setAttribute("aria-valuemax", String(Math.round(scrollRange)));
        parts.thumb.setAttribute("aria-valuenow", String(Math.round(scrollValue)));
        parts.thumb.setAttribute("aria-valuetext", Math.round(scrollValue) + " / " + Math.round(scrollRange));
      }

      function scrollFromTrack(event, track) {
        var parts = scrollbarParts();
        if (!parts || !parts.viewport || !track || parts.thumb.disabled) return;
        var rect = track.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(rect.height, 1)));
        parts.viewport.scrollTop = (parts.viewport.scrollHeight - parts.viewport.clientHeight) * ratio;
        updateScrollbar();
        showScrollbarTransient();
      }

      function setExpanded(id, open, reason) {
        id = text(id);
        var item = itemById[id];
        var button = itemButtonById[id];
        var node = nodeById[id];
        if (!item || !button || !node || !item.children.length) return false;
        var children = node.querySelector(":scope > .side-nav-children");
        button.setAttribute("aria-expanded", String(open));
        node.classList.toggle("is-expanded", open);
        if (children) children.hidden = !open;
        var arrow = button.querySelector(".side-nav-arrow");
        if (arrow) arrow.textContent = open ? "expand_less" : "expand_more";
        var treeArrow = button.querySelector(".side-nav-tree-toggle:not(.is-placeholder)");
        if (treeArrow) treeArrow.textContent = open ? "arrow_drop_down" : "arrow_right";
        expandedIds = expandedIds.filter(function (value) { return value !== id; });
        if (open) expandedIds.push(id);
        scheduleFrame(updateScrollbar);
        dispatch("b2b:navigation-expand", { id: id, expanded: open, reason: reason || "api" });
        return true;
      }

      function positionFlyout() {
        var flyout = root.querySelector("[data-side-nav-flyout]");
        var source = itemButtonById[flyoutSourceId];
        if (!flyout || !source || flyout.hidden) return;
        var navRect = root.getBoundingClientRect();
        var itemRect = source.getBoundingClientRect();
        flyout.style.setProperty("--side-nav-flyout-left", Math.round(navRect.right + 4) + "px");
        flyout.style.setProperty("--side-nav-flyout-top", Math.round(itemRect.top) + "px");
        var rect = flyout.getBoundingClientRect();
        var left = navRect.right + 4;
        if (left + rect.width > global.innerWidth - 16 && navRect.left - rect.width - 4 >= 16) {
          left = navRect.left - rect.width - 4;
          flyout.style.transformOrigin = "right top";
        } else flyout.style.transformOrigin = "left top";
        var top = Math.max(16, Math.min(itemRect.top, global.innerHeight - rect.height - 16));
        flyout.style.setProperty("--side-nav-flyout-left", Math.round(Math.max(16, left)) + "px");
        flyout.style.setProperty("--side-nav-flyout-top", Math.round(top) + "px");
      }

      function cloneFlyoutNode(item) {
        function containsActive(candidate) {
          if (candidate.id === activeId) return true;
          return candidate.children.some(containsActive);
        }
        var selected = item.id === activeId;
        var activePath = !selected && item.children.some(containsActive);
        var node = runtime.element("div", { className: "side-nav-node is-level-" + item.depth + (activePath ? " is-expanded" : "") });
        var button = runtime.element("button", { className: "side-nav-item" + (selected ? " is-active" : "") + (activePath ? " is-active-path" : "") + (item.actionItems.length ? " has-action" : ""), type: "button", disabled: item.disabled, "data-navigation-flyout-id": item.id, "data-side-nav-expand": item.children.length ? "" : null, "aria-expanded": item.children.length ? String(activePath) : null, "aria-current": selected ? "page" : null }, runtime.element("span", { className: "side-nav-label", text: item.label }));
        if (item.badge) button.appendChild(runtime.element("span", { className: "side-nav-badge", text: item.badge }));
        if (item.children.length) button.appendChild(runtime.icon("chevron_right", "side-nav-arrow"));
        node.appendChild(button);
        var action = makeActionMenu(item, "flyout");
        if (action) node.appendChild(action);
        if (item.children.length) {
          var children = runtime.element("div", { className: "side-nav-children" });
          item.children.forEach(function (child) { children.appendChild(cloneFlyoutNode(child)); });
          node.appendChild(children);
        }
        return node;
      }

      function showFlyout(id, pinned, focusFirst) {
        if (!isSide || !root.classList.contains("is-collapsed")) return false;
        var item = itemById[id];
        var flyout = root.querySelector("[data-side-nav-flyout]");
        if (!item || !item.children.length || !flyout) return false;
        if (flyoutCloseTimer) global.clearTimeout(flyoutCloseTimer);
        flyoutCloseTimer = null;
        flyoutSourceId = id;
        flyoutPinned = Boolean(pinned);
        flyout.querySelector(":scope > strong").textContent = item.label;
        var list = flyout.querySelector("[data-side-nav-flyout-list]");
        list.replaceChildren();
        pruneDetachedFlyoutActionMenus();
        item.children.forEach(function (child) { list.appendChild(cloneFlyoutNode(child)); });
        itemButtonById[id].setAttribute("aria-expanded", "true");
        flyout.hidden = false;
        root.classList.add("is-flyout-open");
        flyout.classList.add("is-opening", "is-open");
        positionFlyout();
        scheduleFrame(function () { flyout.classList.remove("is-opening"); });
        if (focusFirst) {
          var first = flyout.querySelector(".side-nav-item:not(:disabled)");
          focusPopupNode(first);
        }
        return true;
      }

      function hideFlyout(force) {
        if (!force && flyoutPinned) return;
        if (flyoutCloseTimer) global.clearTimeout(flyoutCloseTimer);
        flyoutCloseTimer = null;
        var flyout = root.querySelector("[data-side-nav-flyout]");
        if (!flyout) return;
        setActionMenu(null, false, false);
        if (flyoutSourceId && itemButtonById[flyoutSourceId]) itemButtonById[flyoutSourceId].setAttribute("aria-expanded", "false");
        flyout.classList.remove("is-open", "is-opening");
        flyout.hidden = true;
        root.classList.remove("is-flyout-open");
        flyoutPinned = false;
        flyoutSourceId = null;
      }

      function setSideExpanded(expanded, reason) {
        if (!isSide) return;
        if (expanded) hideFlyout(true);
        root.classList.toggle("is-collapsed", !expanded);
        if (isWeb) root.style.setProperty("--side-web-width", expanded ? "240px" : "64px");
        if (isDesktop) root.style.setProperty("--side-desktop-width", expanded ? width + "px" : "64px");
        var collapse = root.querySelector("[data-side-nav-collapse]");
        if (collapse) {
          collapse.setAttribute("aria-expanded", String(expanded));
          collapse.setAttribute("aria-label", expanded ? "收缩导航" : "展开导航");
          var collapseLabel = collapse.querySelector(".side-navigation-collapse-label");
          if (collapseLabel) collapseLabel.textContent = expanded ? "收缩导航" : "展开导航";
        }
        Object.keys(itemButtonById).forEach(function (id) {
          var button = itemButtonById[id];
          if (!itemById[id].children.length) return;
          if (!expanded) {
            button.dataset.inlineExpanded = button.getAttribute("aria-expanded");
            button.setAttribute("aria-expanded", "false");
          } else if (own(button.dataset, "inlineExpanded")) {
            setExpanded(id, button.dataset.inlineExpanded === "true", reason);
            delete button.dataset.inlineExpanded;
          }
        });
        scheduleFrame(updateScrollbar);
        dispatch("b2b:navigation-collapse", { expanded: expanded, width: expanded ? (isWeb ? 240 : width) : 64, reason: reason || "api" });
      }

      function setDesktopWidth(nextWidth, reason) {
        if (!isDesktop) return;
        width = clampWidth(nextWidth);
        root.dataset.width = String(width);
        root.style.setProperty("--side-desktop-width", root.classList.contains("is-collapsed") ? "64px" : width + "px");
        var resizer = root.querySelector("[data-nav-resizer]");
        if (resizer) resizer.setAttribute("aria-valuenow", String(width));
        dispatch("b2b:navigation-resize", { width: width, reason: reason || "api" });
      }

      function visibleSideButtons(scope) {
        return Array.from((scope || root).querySelectorAll(".side-nav-item:not(:disabled)")).filter(function (button) { return button.offsetParent !== null; });
      }

      function onClick(event) {
        var scrollbarTrack = event.target.closest("[data-scrollbar-track]");
        if (scrollbarTrack && !event.target.closest("[data-scrollbar-thumb]")) {
          event.stopPropagation();
          scrollFromTrack(event, scrollbarTrack);
          return;
        }
        // C-12 owns its production interactions. Prevent the legacy specimen
        // delegation layer on ancestor nodes from applying the same state
        // transition a second time.
        event.stopPropagation();
        var action = event.target.closest("[data-navigation-action]");
        if (action) {
          dispatch("b2b:navigation-action", { id: action.dataset.navigationAction, reason: "pointer" });
          var actionOverflowEntry = actionMenuEntry(action);
          if (actionOverflowEntry) { setActionMenu(actionOverflowEntry, false, false); focusPopupNode(actionOverflowEntry.trigger); }
          return;
        }
        var submenuAction = event.target.closest("[data-navigation-submenu-action]");
        if (submenuAction) {
          setSubmenuOpen(submenuAction, submenuAction.getAttribute("aria-expanded") !== "true", false);
          return;
        }
        var itemAction = event.target.closest("[data-navigation-item-action]");
        if (itemAction) {
          dispatch("b2b:navigation-action", { id: itemAction.dataset.navigationItemAction, ownerId: itemAction.dataset.navigationOwnerId, reason: "pointer" });
          var itemActionEntry = actionMenuEntry(itemAction);
          if (itemActionEntry) { setActionMenu(itemActionEntry, false, false); focusPopupNode(itemActionEntry.trigger); }
          return;
        }
        var actionTrigger = event.target.closest("[data-navigation-action-root] [data-popup-trigger]");
        if (actionTrigger) { setActionMenu(actionMenuEntry(actionTrigger), actionTrigger.getAttribute("aria-expanded") !== "true", false); return; }
        var moreTrigger = event.target.closest("[data-top-nav-more] > .top-nav-tab");
        if (moreTrigger) { setMoreOpen(moreTrigger.getAttribute("aria-expanded") !== "true", false, "pointer"); return; }
        var moreItem = event.target.closest("[data-navigation-more-id]");
        if (moreItem) {
          var moreItemId = moreItem.dataset.navigationMoreId;
          if (itemById[moreItemId]) {
            activate(moreItemId, "pointer", false);
            setMoreOpen(false, false, "pointer");
            focusPopupNode(root.querySelector("[data-top-nav-more] > .top-nav-tab"));
          }
          return;
        }
        var collapse = event.target.closest("[data-side-nav-collapse]");
        if (collapse) { setSideExpanded(collapse.getAttribute("aria-expanded") !== "true", "pointer"); return; }
        var flyoutItem = event.target.closest("[data-navigation-flyout-id]");
        if (flyoutItem) {
          var flyoutId = flyoutItem.dataset.navigationFlyoutId;
          if (itemById[flyoutId].children.length) {
            var flyoutItemNode = flyoutItem.closest(".side-nav-node");
            var flyoutItemChildren = flyoutItemNode && flyoutItemNode.querySelector(":scope > .side-nav-children");
            var flyoutItemOpen = flyoutItem.getAttribute("aria-expanded") !== "true";
            flyoutItem.setAttribute("aria-expanded", String(flyoutItemOpen));
            if (flyoutItemNode) flyoutItemNode.classList.toggle("is-expanded", flyoutItemOpen);
            if (flyoutItemChildren) flyoutItemChildren.hidden = !flyoutItemOpen;
            dispatch("b2b:navigation-expand", { id: flyoutId, expanded: flyoutItemOpen, reason: "pointer" });
            return;
          }
          activate(flyoutId, "pointer", false);
          hideFlyout(true);
          return;
        }
        var button = event.target.closest("[data-navigation-id]");
        if (!button || button.disabled) return;
        var id = button.dataset.navigationId;
        var item = itemById[id];
        if (item.children.length) {
          if (isSide && root.classList.contains("is-collapsed") && item.depth === 1) {
            if (flyoutPinned && flyoutSourceId === id) hideFlyout(true); else showFlyout(id, true, false);
          } else setExpanded(id, button.getAttribute("aria-expanded") !== "true", "pointer");
        } else activate(id, "pointer", false);
      }

      function setActionMenu(actionEntryOrRoot, open, focusFirst) {
        var targetEntry = actionEntryOrRoot && actionEntryOrRoot.panel ? actionEntryOrRoot : actionMenuEntry(actionEntryOrRoot);
        actionMenuEntries.forEach(function (entry) {
          var candidateOpen = entry === targetEntry && open;
          var trigger = entry.trigger;
          var panel = entry.panel;
          if (!trigger || !panel) return;
          trigger.setAttribute("aria-expanded", String(candidateOpen));
          panel.hidden = !candidateOpen;
          panel.setAttribute("aria-hidden", String(!candidateOpen));
          entry.root.classList.toggle("is-open", candidateOpen);
          panel.classList.toggle("is-open", candidateOpen);
          var popupRoot = entry.root.querySelector("[data-popup-root]");
          if (popupRoot) popupRoot.classList.toggle("is-open", candidateOpen);
          if (!candidateOpen) closeSubmenus(panel);
          else positionActionMenu(entry);
          if (candidateOpen && focusFirst) {
            var first = directMenuItems(panel)[0];
            focusPopupNode(first);
          }
        });
      }

      function onKeydown(event) {
        lastInputMethod = "keyboard";
        syncScrollbarFocusVisibility();
        var scrollbarThumb = event.target.closest("[data-scrollbar-thumb]:not(:disabled)");
        if (scrollbarThumb && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].indexOf(event.key) >= 0) {
          event.preventDefault();
          event.stopPropagation();
          var parts = scrollbarParts();
          var maximum = Math.max(0, parts.viewport.scrollHeight - parts.viewport.clientHeight);
          var currentValue = parts.viewport.scrollTop;
          var page = parts.viewport.clientHeight;
          var forward = event.key === "ArrowDown" || event.key === "PageDown";
          var step = event.key === "PageUp" || event.key === "PageDown" ? page : 40;
          parts.viewport.scrollTop = event.key === "Home" ? 0 : (event.key === "End" ? maximum : currentValue + (forward ? step : -step));
          updateScrollbar();
          return;
        }
        // Keep the production keyboard state machine isolated from the legacy
        // shared specimen keyboard delegate.
        event.stopPropagation();
        var actionMenuTrigger = event.target.closest("[data-navigation-action-root] [data-popup-trigger]");
        if (actionMenuTrigger && ["ArrowDown", "Enter", " ", "Escape"].indexOf(event.key) >= 0) {
          event.preventDefault();
          setActionMenu(actionMenuEntry(actionMenuTrigger), event.key !== "Escape", event.key !== "Escape");
          return;
        }
        var actionMenuItem = event.target.closest(".navigation-action-menu-portal [role='menuitem']");
        if (actionMenuItem && ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End", "Escape", "Enter", " "].indexOf(event.key) >= 0) {
          event.preventDefault();
          var actionEntry = actionMenuEntry(actionMenuItem);
          var actionPanel = actionMenuItem.parentElement;
          var actionItems = directMenuItems(actionPanel);
          if (event.key === "Escape") { setActionMenu(actionEntry, false, false); focusPopupNode(actionEntry.trigger); return; }
          if (event.key === "ArrowRight" && actionMenuItem.hasAttribute("data-submenu-owner")) { setSubmenuOpen(actionMenuItem, true, true); return; }
          if (event.key === "ArrowLeft" && actionPanel.classList.contains("submenu-panel")) {
            var submenuOwner = actionPanel.parentElement;
            setSubmenuOpen(submenuOwner, false, false);
            focusPopupNode(submenuOwner);
            return;
          }
          if (event.key === "Enter" || event.key === " ") {
            if (actionMenuItem.hasAttribute("data-submenu-owner")) setSubmenuOpen(actionMenuItem, actionMenuItem.getAttribute("aria-expanded") !== "true", true);
            else {
              var keyboardActionId = actionMenuItem.dataset.navigationAction;
              var keyboardItemActionId = actionMenuItem.dataset.navigationItemAction;
              if (keyboardActionId) dispatch("b2b:navigation-action", { id: keyboardActionId, reason: "keyboard" });
              else if (keyboardItemActionId) dispatch("b2b:navigation-action", { id: keyboardItemActionId, ownerId: actionMenuItem.dataset.navigationOwnerId, reason: "keyboard" });
              setActionMenu(actionEntry, false, false);
              focusPopupNode(actionEntry.trigger);
            }
            return;
          }
          var actionIndex = actionItems.indexOf(actionMenuItem);
          var actionNext = event.key === "Home" ? 0 : (event.key === "End" ? actionItems.length - 1 : (event.key === "ArrowDown" ? (actionIndex + 1) % actionItems.length : (actionIndex - 1 + actionItems.length) % actionItems.length));
          focusPopupNode(actionItems[actionNext]);
          return;
        }
        var resizer = event.target.closest("[data-nav-resizer]");
        if (resizer && ["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(event.key) >= 0) {
          event.preventDefault();
          setDesktopWidth(event.key === "Home" ? 220 : (event.key === "End" ? 440 : width + (event.key === "ArrowRight" ? 20 : -20)), "keyboard");
          return;
        }
        var moreTrigger = event.target.closest("[data-top-nav-more] > .top-nav-tab");
        if (moreTrigger && ["ArrowDown", "Enter", " ", "Escape"].indexOf(event.key) >= 0) {
          event.preventDefault();
          if (event.key === "Escape") setMoreOpen(false, false, "keyboard"); else setMoreOpen(true, true, "keyboard");
          return;
        }
        var menuItem = event.target.closest(".top-nav-menu [role='menuitem']");
        if (menuItem && ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Enter", " "].indexOf(event.key) >= 0) {
          event.preventDefault();
          if (event.key === "Escape") { setMoreOpen(false, false, "keyboard"); focusPopupNode(root.querySelector("[data-top-nav-more] > .top-nav-tab")); return; }
          if (event.key === "Enter" || event.key === " ") { menuItem.click(); return; }
          var menuItems = enabled(Array.from(topMenu ? topMenu.querySelectorAll("[role='menuitem']") : []));
          var menuIndex = menuItems.indexOf(menuItem);
          var next = event.key === "Home" ? 0 : (event.key === "End" ? menuItems.length - 1 : (event.key === "ArrowDown" ? (menuIndex + 1) % menuItems.length : (menuIndex - 1 + menuItems.length) % menuItems.length));
          focusPopupNode(menuItems[next]);
          return;
        }
        var topTab = event.target.closest(".top-navigation-tabs .top-nav-tab");
        if (topTab && ["ArrowLeft", "ArrowRight", "Home", "End", "Enter", " "].indexOf(event.key) >= 0) {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); topTab.click(); return; }
          event.preventDefault();
          var tabs = Array.from(root.querySelectorAll(".top-navigation-tabs .top-nav-tab:not(:disabled)")).filter(function (tab) { return !tab.hidden && tab.offsetParent !== null; });
          var index = tabs.indexOf(topTab);
          var tabNext = event.key === "Home" ? 0 : (event.key === "End" ? tabs.length - 1 : (event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length));
          tabs[tabNext].focus();
          return;
        }
        var sideItem = event.target.closest(".side-nav-item:not(:disabled)");
        if (!sideItem || ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End", "Enter", " ", "Escape"].indexOf(event.key) < 0) return;
        event.preventDefault();
        var scope = sideItem.closest(".side-nav-flyout") || root;
        var buttons = visibleSideButtons(scope);
        var current = buttons.indexOf(sideItem);
        if (event.key === "Home") buttons[0].focus();
        else if (event.key === "End") buttons[buttons.length - 1].focus();
        else if (event.key === "ArrowDown") buttons[(current + 1) % buttons.length].focus();
        else if (event.key === "ArrowUp") buttons[(current - 1 + buttons.length) % buttons.length].focus();
        else if (event.key === "Escape" && scope !== root) {
          var sourceId = flyoutSourceId;
          hideFlyout(true);
          suppressFlyoutFocus = true;
          if (sourceId && itemButtonById[sourceId]) focusPopupNode(itemButtonById[sourceId]);
          scheduleFrame(function () { suppressFlyoutFocus = false; });
        }
        else if (event.key === "ArrowLeft" && scope !== root) {
          var currentFlyoutNode = sideItem.closest(".side-nav-node");
          var parentFlyoutChildren = currentFlyoutNode && currentFlyoutNode.parentElement && currentFlyoutNode.parentElement.closest(".side-nav-children");
          var parentFlyoutNode = parentFlyoutChildren && parentFlyoutChildren.parentElement;
          var parentFlyoutButton = parentFlyoutNode && parentFlyoutNode.querySelector(":scope > .side-nav-item");
          if (parentFlyoutButton) {
            parentFlyoutButton.setAttribute("aria-expanded", "false");
            parentFlyoutNode.classList.remove("is-expanded");
            parentFlyoutChildren.hidden = true;
            dispatch("b2b:navigation-expand", { id: parentFlyoutButton.dataset.navigationFlyoutId, expanded: false, reason: "keyboard" });
            focusPopupNode(parentFlyoutButton);
          } else {
            var arrowSourceId = flyoutSourceId;
            hideFlyout(true);
            suppressFlyoutFocus = true;
            if (arrowSourceId && itemButtonById[arrowSourceId]) focusPopupNode(itemButtonById[arrowSourceId]);
            scheduleFrame(function () { suppressFlyoutFocus = false; });
          }
        }
        else if (event.key === "ArrowRight" && scope !== root && sideItem.hasAttribute("data-side-nav-expand")) {
          var flyoutNode = sideItem.closest(".side-nav-node");
          var flyoutChildren = flyoutNode && flyoutNode.querySelector(":scope > .side-nav-children");
          sideItem.setAttribute("aria-expanded", "true");
          if (flyoutNode) flyoutNode.classList.add("is-expanded");
          if (flyoutChildren) flyoutChildren.hidden = false;
          dispatch("b2b:navigation-expand", { id: sideItem.dataset.navigationFlyoutId, expanded: true, reason: "keyboard" });
          var firstFlyoutChild = flyoutChildren && flyoutChildren.querySelector(":scope > .side-nav-node > .side-nav-item:not(:disabled)");
          if (firstFlyoutChild) focusPopupNode(firstFlyoutChild);
        }
        else if (event.key === "ArrowRight" && isSide && root.classList.contains("is-collapsed") && scope === root && sideItem.hasAttribute("data-side-nav-expand")) showFlyout(sideItem.dataset.navigationId, true, true);
        else if (event.key === "ArrowRight" && sideItem.hasAttribute("data-side-nav-expand")) sideItem.click();
        else if (event.key === "ArrowLeft" && sideItem.getAttribute("aria-expanded") === "true") sideItem.click();
        else if (event.key === "Enter" || event.key === " ") sideItem.click();
      }

      function onPointerOver(event) {
        if (!isSide || !root.classList.contains("is-collapsed")) return;
        event.stopPropagation();
        var button = event.target.closest("[data-scrollbar-viewport] > .side-nav-node > .side-nav-item");
        if (button && !root.contains(button)) button = null;
        if (!button) return;
        var item = itemById[button.dataset.navigationId];
        if (item && item.children.length) showFlyout(item.id, false, false); else hideFlyout(false);
      }
      function onActionMenuPointerOver(event) {
        if (flyoutCloseTimer) {
          global.clearTimeout(flyoutCloseTimer);
          flyoutCloseTimer = null;
        }
        var submenuOwner = event.target.closest("[data-submenu-owner]");
        if (!submenuOwner || !actionMenuEntry(submenuOwner)) return;
        setSubmenuOpen(submenuOwner, true, false);
      }
      function scheduleFlyoutClose() {
        if (flyoutPinned) return;
        if (flyoutCloseTimer) global.clearTimeout(flyoutCloseTimer);
        flyoutCloseTimer = global.setTimeout(function () { flyoutCloseTimer = null; hideFlyout(false); }, 180);
      }
      function onPointerLeave(event) {
        if (event.relatedTarget && (root.contains(event.relatedTarget) || actionMenuEntry(event.relatedTarget))) return;
        scheduleFlyoutClose();
      }
      function onFocusIn(event) {
        syncScrollbarFocusVisibility();
        if (!isSide || !root.classList.contains("is-collapsed")) return;
        if (suppressFlyoutFocus) return;
        if (event.target.closest("[data-side-nav-flyout]")) {
          if (flyoutCloseTimer) global.clearTimeout(flyoutCloseTimer);
          flyoutCloseTimer = null;
          return;
        }
        var button = event.target.closest("[data-scrollbar-viewport] > .side-nav-node > .side-nav-item");
        if (!button || !root.contains(button)) return;
        var item = itemById[button.dataset.navigationId];
        if (item && item.children.length) showFlyout(item.id, false, false);
        else hideFlyout(false);
      }
      function onFocusOut(event) {
        scheduleFrame(syncScrollbarFocusVisibility);
        if (!isSide || !root.classList.contains("is-collapsed")) return;
        if (event.relatedTarget && (root.contains(event.relatedTarget) || actionMenuEntry(event.relatedTarget))) return;
        scheduleFlyoutClose();
      }
      function onPointerDown(event) {
        lastInputMethod = "pointer";
        root.classList.remove("is-scrollbar-focus-visible");
        var thumb = event.target.closest("[data-scrollbar-thumb]:not(:disabled)");
        if (thumb) {
          event.stopPropagation();
          var parts = scrollbarParts();
          scrollbarDrag = {
            pointerId: event.pointerId,
            startY: event.clientY,
            startScroll: parts.viewport.scrollTop,
            scrollRange: Math.max(0, parts.viewport.scrollHeight - parts.viewport.clientHeight),
            thumbRange: Math.max(1, parts.track.clientHeight - thumb.offsetHeight),
            thumb: thumb,
            viewport: parts.viewport
          };
          if (thumb.setPointerCapture) thumb.setPointerCapture(event.pointerId);
          thumb.classList.add("is-dragging");
          root.classList.add("is-scrollbar-dragging", "is-scrollbar-active");
          cancelScrollbarHide();
          event.preventDefault();
          return;
        }
        var resizer = event.target.closest("[data-nav-resizer]");
        if (!resizer) return;
        event.stopPropagation();
        var rect = root.getBoundingClientRect();
        resizeDrag = { pointerId: event.pointerId, left: rect.left, resizer: resizer };
        if (resizer.setPointerCapture) resizer.setPointerCapture(event.pointerId);
        resizer.classList.add("is-dragging");
        event.preventDefault();
      }
      function onPointerMove(event) {
        if (scrollbarDrag && event.pointerId === scrollbarDrag.pointerId) {
          scrollbarDrag.viewport.scrollTop = scrollbarDrag.startScroll + (event.clientY - scrollbarDrag.startY) * scrollbarDrag.scrollRange / scrollbarDrag.thumbRange;
          updateScrollbar();
          return;
        }
        if (!resizeDrag || event.pointerId !== resizeDrag.pointerId) return;
        setDesktopWidth(event.clientX - resizeDrag.left, "pointer");
      }
      function onPointerUp(event) {
        if (scrollbarDrag && event.pointerId === scrollbarDrag.pointerId) {
          var draggingThumb = scrollbarDrag.thumb;
          scrollbarDrag = null;
          draggingThumb.classList.remove("is-dragging");
          root.classList.remove("is-scrollbar-dragging");
          if (draggingThumb.hasPointerCapture && draggingThumb.hasPointerCapture(event.pointerId)) draggingThumb.releasePointerCapture(event.pointerId);
          updateScrollbar();
          showScrollbarTransient();
          return;
        }
        if (!resizeDrag || event.pointerId !== resizeDrag.pointerId) return;
        var resizer = resizeDrag.resizer;
        resizeDrag = null;
        resizer.classList.remove("is-dragging");
        if (resizer.hasPointerCapture && resizer.hasPointerCapture(event.pointerId)) resizer.releasePointerCapture(event.pointerId);
      }
      function onDocumentPointer(event) {
        var insideActionMenu = Boolean(actionMenuEntry(event.target));
        var insideTopMenu = Boolean(topMenu && topMenu.contains(event.target));
        if (!root.contains(event.target) && !insideActionMenu && !insideTopMenu) {
          if (isTop) setMoreOpen(false, false, "outside");
          if (isSide) hideFlyout(true);
          setActionMenu(null, false, false);
        }
      }
      function onResize() {
        if (isTop) syncTopOverflow();
        if (isTop) positionTopMenu();
        if (isSide) positionFlyout();
        if (!isTop) updateScrollbar();
        actionMenuEntries.forEach(positionActionMenu);
      }
      function onWindowScroll(event) {
        var target = event.target;
        if (target && target.closest && target.closest(".top-nav-menu, .side-nav-flyout, .navigation-action-menu-portal")) return;
        if (isTop) setMoreOpen(false, false, "scroll");
        setActionMenu(null, false, false);
        if (isSide) {
          /* Focusing a collapsed rail item may scroll it into view before the
           * focusin-opened flyout has painted. Keep that focus-owned flyout
           * open and reposition it; ordinary page scroll still closes it. */
          if (root.classList.contains("is-collapsed") && flyoutSourceId && root.contains(global.document.activeElement)) positionFlyout();
          else hideFlyout(true);
        }
      }

      root.addEventListener("click", onClick);
      root.addEventListener("keydown", onKeydown);
      root.addEventListener("pointerdown", onPointerDown);
      var scrollbarViewport = !isTop ? root.querySelector("[data-scrollbar-viewport]") : null;
      function onScrollbarScroll() { updateScrollbar(); showScrollbarTransient(); }
      function onScrollbarPointerEnter() { root.classList.add("is-scrollbar-hover"); }
      function onScrollbarPointerLeave() { root.classList.remove("is-scrollbar-hover"); }
      if (scrollbarViewport) {
        scrollbarViewport.addEventListener("scroll", onScrollbarScroll, { passive: true });
        scrollbarViewport.addEventListener("pointerenter", onScrollbarPointerEnter);
        scrollbarViewport.addEventListener("pointerleave", onScrollbarPointerLeave);
      }
      actionMenuListenersActive = true;
      actionMenuEntries.forEach(bindActionMenuEntry);
      global.document.addEventListener("pointermove", onPointerMove);
      global.document.addEventListener("pointerup", onPointerUp);
      if (isSide) {
        root.addEventListener("pointerover", onPointerOver);
        root.addEventListener("pointerleave", onPointerLeave);
        root.addEventListener("focusin", onFocusIn);
        root.addEventListener("focusout", onFocusOut);
      }
      global.document.addEventListener("pointerdown", onDocumentPointer);
      global.addEventListener("resize", onResize);
      global.addEventListener("scroll", onWindowScroll, true);
      cleanup.push(function () {
        root.removeEventListener("click", onClick);
        root.removeEventListener("keydown", onKeydown);
        root.removeEventListener("pointerdown", onPointerDown);
        if (scrollbarViewport) {
          scrollbarViewport.removeEventListener("scroll", onScrollbarScroll);
          scrollbarViewport.removeEventListener("pointerenter", onScrollbarPointerEnter);
          scrollbarViewport.removeEventListener("pointerleave", onScrollbarPointerLeave);
        }
        actionMenuEntries.forEach(unbindActionMenuEntry);
        actionMenuListenersActive = false;
        global.document.removeEventListener("pointermove", onPointerMove);
        global.document.removeEventListener("pointerup", onPointerUp);
        root.removeEventListener("pointerover", onPointerOver);
        root.removeEventListener("pointerleave", onPointerLeave);
        root.removeEventListener("focusin", onFocusIn);
        root.removeEventListener("focusout", onFocusOut);
        global.document.removeEventListener("pointerdown", onDocumentPointer);
        global.removeEventListener("resize", onResize);
        global.removeEventListener("scroll", onWindowScroll, true);
      });

      if (isTop) rebuildTopMenu();
      activate(activeId, "initial", false);
      if (isSide) setSideExpanded(!isCollapsed, "initial");

      var instance = runtime.createInstance(root, {
        onMount: function () {
          /* Popup geometry and disclosure state must be applied after the nav is
           * connected. Applying moreOpen before mount left the boolean hidden
           * property and ARIA state out of sync in production-created instances. */
          mountTopMenuPortal();
          mountActionMenuPortals();
          if (global.ResizeObserver) {
            resizeObserver = new global.ResizeObserver(onResize);
            resizeObserver.observe(root);
          }
          scheduleFrame(function () {
            if (isTop) {
              syncTopOverflow();
              if (props.moreOpen && autoOverflowIds.length) setMoreOpen(true, false, "initial");
              syncTopIndicator(true);
            } else updateScrollbar();
          });
          return function () {
            if (resizeObserver) resizeObserver.disconnect();
            destroyTopMenuPortal();
            destroyActionMenuPortals();
          };
        },
        update: function update(nextProps) {
          var keys = Object.keys(nextProps || {});
          runtime.assert(keys.every(function (key) { return ["activeId", "expandedIds", "width", "moreOpen"].indexOf(key) >= 0; }), "C-12 update() supports activeId, expandedIds, width, and moreOpen");
          if (own(nextProps, "activeId")) runtime.assert(activate(nextProps.activeId, "api", false), "C-12 activeId must reference an enabled leaf item");
          if (own(nextProps, "expandedIds")) {
            runtime.assert(Array.isArray(nextProps.expandedIds), "C-12 expandedIds update must be an array");
            var nextExpandedIds = nextProps.expandedIds.map(text);
            runtime.assert(nextExpandedIds.every(function (id) { return itemById[id] && itemById[id].children.length; }), "C-12 expandedIds update must reference expandable items");
            Object.keys(itemById).forEach(function (id) { if (itemById[id].children.length) setExpanded(id, nextExpandedIds.indexOf(id) >= 0, "api"); });
            updateScrollbar();
          }
          if (own(nextProps, "width")) { runtime.assert(isDesktop, "C-12 width update is supported only by desktop variants"); setDesktopWidth(nextProps.width, "api"); }
          if (own(nextProps, "moreOpen")) { runtime.assert(isTop && autoOverflowIds.length, "C-12 moreOpen update requires a top navigation with measured overflow"); setMoreOpen(Boolean(nextProps.moreOpen), false, "api"); }
        },
        validate: function validate() {
          var errors = [];
          /* Validation is part of the public delivery path and can run in the
           * same frame as mount. Reconcile width-driven overflow here as well
           * as in ResizeObserver/RAF so a 390px caller never observes the
           * pre-measurement row or receives a false delivery failure. */
          if (isTop && root.isConnected) syncTopOverflow();
          if (!root.matches("nav[data-component-reference='C-12'][data-component-renderer='navigationMenu']")) errors.push("invalid C-12 root anatomy");
          if (root.dataset.variant !== props.variant) errors.push("C-12 variant mismatch");
          if (isTop) {
            if (root.getBoundingClientRect().height && Math.round(root.getBoundingClientRect().height) !== 56) errors.push("top navigation height must be 56px");
            var topRootStyle = window.getComputedStyle(root);
            if (parseFloat(topRootStyle.borderTopWidth) || parseFloat(topRootStyle.borderRightWidth) || parseFloat(topRootStyle.borderLeftWidth)) errors.push("top navigation must use only a bottom divider, not an outer frame");
            if (Math.round(parseFloat(topRootStyle.borderBottomWidth) || 0) !== 1 || topRootStyle.borderBottomStyle !== "solid" || topRootStyle.borderBottomColor === "rgba(0, 0, 0, 0)") errors.push("top navigation requires a visible 1px bottom divider");
            var rootWidth = root.getBoundingClientRect().width;
            var parent = root.parentElement;
            var parentStyle = parent && window.getComputedStyle(parent);
            var parentWidth = parent ? parent.clientWidth - (parseFloat(parentStyle.paddingLeft) || 0) - (parseFloat(parentStyle.paddingRight) || 0) : 0;
            if (parentWidth >= 720 && Math.abs(rootWidth - parentWidth) > 1) errors.push("top navigation must fill its available container width");
            var topIndicator = root.querySelector(".top-navigation-tabs[role='tablist'] > .top-nav-indicator");
            if (!topIndicator) errors.push("top navigation indicator anatomy missing");
            else {
              var topIndicatorStyle = window.getComputedStyle(topIndicator);
              if (topIndicatorStyle.borderTopLeftRadius === "0px" || topIndicatorStyle.borderTopRightRadius === "0px" || topIndicatorStyle.borderBottomLeftRadius !== "0px" || topIndicatorStyle.borderBottomRightRadius !== "0px") errors.push("top navigation indicator requires top-only rounded corners");
              if (Math.abs(topIndicator.getBoundingClientRect().bottom - root.getBoundingClientRect().bottom) > 1) errors.push("top navigation indicator must sit on the bottom divider");
            }
            if (root.querySelectorAll(".top-navigation-tabs > [role='tab'][aria-selected='true']").length !== 1 && !root.querySelector("[data-top-nav-more] > .is-active")) errors.push("top navigation requires one active item");
            var moreTrigger = root.querySelector("[data-top-nav-more] > .top-nav-tab");
            if (moreTrigger && topMenu && moreTrigger.getAttribute("aria-expanded") !== String(!topMenu.hidden)) errors.push("top More aria-expanded mismatch");
            if (moreTrigger && topMenu && topMenu.getAttribute("aria-hidden") !== String(topMenu.hidden)) errors.push("top More aria-hidden mismatch");
            var topList = root.querySelector(".top-navigation-tabs");
            /* More itself has a fixed intrinsic width. Once every caller tab is
             * collected, its trigger may be wider than the remaining center
             * track; this is not uncollected caller content. */
            var visibleCallerTabs = topList.querySelectorAll(":scope > [role='tab']:not([hidden])").length;
            if (visibleCallerTabs && topList.clientWidth > 0 && topList.scrollWidth > topList.clientWidth + 1) errors.push("top navigation items overflow without being collected into More (observed " + topList.scrollWidth + "/" + topList.clientWidth + ")");
            root.querySelectorAll(".top-navigation-tabs > .top-nav-tab:not([hidden]) > span").forEach(function (label) {
              if (label.getBoundingClientRect().width > 0 && label.scrollWidth > label.clientWidth + 1 && label.clientWidth < 319) errors.push("top navigation label truncated before 320px limit: " + label.textContent);
            });
            if (root.querySelectorAll(".top-navigation-actions-direct [data-navigation-action]").length !== props.actions.length) errors.push("top navigation direct actions anatomy mismatch");
            var responsiveActionEntry = actionMenuEntries.find(function (entry) { return entry.root.classList.contains("top-navigation-actions-overflow"); });
            if (props.actions.length && (!responsiveActionEntry || responsiveActionEntry.panel.querySelectorAll("[data-navigation-action]").length !== props.actions.length)) errors.push("top navigation responsive action menu anatomy mismatch");
            root.querySelectorAll(".top-navigation-actions .button-tooltip").forEach(function (tooltip) {
              var tooltipAnchor = tooltip.closest(".button-tooltip-anchor");
              if (!tooltipAnchor || tooltip.getBoundingClientRect().top < tooltipAnchor.getBoundingClientRect().bottom) errors.push("top navigation action tooltip must open below its trigger");
            });
            var topAvatar = root.querySelector(".top-navigation-actions .source-avatar");
            if (topAvatar) {
              var avatarColor = window.getComputedStyle(topAvatar).getPropertyValue("--avatar-color").trim();
              var themePrimary = topRootStyle.getPropertyValue("--b2b-color-action-primary").trim();
              if (avatarColor !== themePrimary) errors.push("top navigation avatar must use the current theme primary color");
            }
            var expectedBadges = props.actions.filter(function (action) { return action && action.badge !== undefined && action.badge !== null && action.badge !== false && action.badge !== ""; }).length;
            if (root.querySelectorAll(".top-navigation-actions .source-badge[data-component-reference='C-33']").length !== expectedBadges) errors.push("top navigation action badge anatomy mismatch");
            if (props.brand && props.brand.logoSrc && !root.querySelector(".nav-brand-logo")) errors.push("top navigation brand logo anatomy missing");
          }
          if (isWeb) {
            var expected = root.classList.contains("is-collapsed") ? 64 : 240;
            if (root.getBoundingClientRect().width && Math.round(root.getBoundingClientRect().width) !== expected) errors.push("Web navigation width must be " + expected + "px");
            var collapse = root.querySelector("[data-side-nav-collapse]");
            if (collapse && collapse.getAttribute("aria-expanded") !== String(!root.classList.contains("is-collapsed"))) errors.push("Web collapse aria-expanded mismatch");
          }
          if (isDesktop) {
            if (width < 220 || width > 440) errors.push("Desktop navigation width must be 220-440px");
            var resizer = root.querySelector("[data-nav-resizer]");
            if (!resizer || Number(resizer.getAttribute("aria-valuenow")) !== width) errors.push("Desktop resizer ARIA mismatch");
          }
          if (!isTop) {
            var sideHeader = root.querySelector(":scope > .side-navigation-header");
            var sideFooter = root.querySelector(":scope > .side-navigation-footer");
            if (!sideHeader || !sideHeader.querySelector(":scope > .nav-brand")) errors.push("side navigation requires the shared canonical brand header");
            if (!sideFooter || !sideFooter.querySelector("[data-side-nav-collapse]")) errors.push("side navigation requires a canonical bottom collapse control");
            var renderedSideWidth = Math.round(root.getBoundingClientRect().width || 0);
            var expectedSideWidth = root.classList.contains("is-collapsed") ? 64 : (isWeb ? 240 : width);
            if (renderedSideWidth && renderedSideWidth !== expectedSideWidth) errors.push("side navigation width must preserve its left-anchored expanded/collapsed geometry");
            var sideRootStyle = window.getComputedStyle(root);
            if (parseFloat(sideRootStyle.borderTopWidth) || parseFloat(sideRootStyle.borderBottomWidth) || parseFloat(sideRootStyle.borderLeftWidth)) errors.push("side navigation must use only a right divider, not an outer frame");
            if (Math.round(parseFloat(sideRootStyle.borderRightWidth) || 0) !== 1 || sideRootStyle.borderRightStyle !== "solid") errors.push("side navigation requires a 1px right divider");
            var scrollbarValidation = scrollbarParts();
            var scrollMaximum = Math.max(0, scrollbarValidation.viewport.scrollHeight - scrollbarValidation.viewport.clientHeight);
            if (scrollMaximum > 0 && scrollbarValidation.thumb.disabled) errors.push("overflowing navigation requires an enabled C-16 scrollbar thumb");
            if (scrollMaximum === 0 && !scrollbarValidation.thumb.disabled) errors.push("non-overflowing navigation scrollbar must be disabled");
            if (Number(scrollbarValidation.thumb.getAttribute("aria-valuemax")) !== Math.round(scrollMaximum)) errors.push("navigation scrollbar aria-valuemax mismatch");
            if (Number(scrollbarValidation.thumb.getAttribute("aria-valuenow")) !== Math.round(scrollbarValidation.viewport.scrollTop)) errors.push("navigation scrollbar aria-valuenow mismatch");
            var sideRows = Array.from(root.querySelectorAll(".side-nav-item"));
            sideRows.forEach(function (row) {
              if (row.getBoundingClientRect().height && Math.round(row.getBoundingClientRect().height) !== 40) errors.push("side navigation interactive rows must be 40px: " + (row.dataset.navigationId || row.dataset.navigationFlyoutId || "row"));
            });
            root.querySelectorAll(".side-nav-node + .side-nav-node").forEach(function (node) {
              var previous = node.previousElementSibling;
              if (!previous) return;
              var gap = Math.round(node.getBoundingClientRect().top - previous.getBoundingClientRect().bottom);
              if (node.offsetParent && gap !== 4) errors.push("same-level side navigation rows require a 4px gap (observed " + gap + "px)");
            });
            if (scrollMaximum > 0 && Math.round(root.getBoundingClientRect().right - scrollbarValidation.track.getBoundingClientRect().right) > 1) errors.push("navigation scrollbar track must sit at the safe right edge");
            if (isNoBackground) {
              var noBackgroundCollapse = root.querySelector("[data-side-nav-collapse]");
              var collapseBackground = noBackgroundCollapse && window.getComputedStyle(noBackgroundCollapse).backgroundColor;
              if (collapseBackground && collapseBackground !== "rgba(0, 0, 0, 0)") errors.push("no-background collapse control must remain background-free");
            }
          }
          Object.keys(itemById).forEach(function (id) {
            var item = itemById[id];
            var button = itemButtonById[id];
            if (!button) errors.push("missing navigation item: " + id);
            if (item.children.length && button && button.getAttribute("aria-expanded") === null) errors.push("expandable item missing aria-expanded: " + id);
          });
          root.querySelectorAll(".side-nav-label").forEach(function (label) {
            if (window.getComputedStyle(label).whiteSpace !== "nowrap") errors.push("navigation labels must remain on one line: " + label.textContent);
          });
          var activeButtons = root.querySelectorAll(".side-nav-item.is-active[aria-current='page']");
          if (!isTop && activeButtons.length !== 1) errors.push("side navigation requires one active leaf item");
          return errors;
        }
      });

      instance.activate = function (id) { runtime.assert(activate(id, "api", false), "C-12 activate() requires an enabled leaf item or More item"); return instance; };
      instance.expand = function (id) { runtime.assert(setExpanded(id, true, "api"), "C-12 expand() requires an expandable item"); return instance; };
      instance.collapse = function (id) { runtime.assert(setExpanded(id, false, "api"), "C-12 collapse() requires an expandable item"); return instance; };
      instance.getState = function () { return { variant: props.variant, activeId: activeId, expandedIds: expandedIds.slice(), collapsed: isSide ? root.classList.contains("is-collapsed") : false, width: isDesktop ? width : null, overflowIds: isTop ? autoOverflowIds.slice() : [], moreOpen: isTop ? Boolean(root.querySelector("[data-top-nav-more] > .top-nav-tab[aria-expanded='true']")) : false }; };
      instance.addCleanup(function () {
        destroyed = true;
        cancelScrollbarHide();
        frames.splice(0).forEach(global.cancelAnimationFrame);
        timers.splice(0).forEach(global.clearTimeout);
        if (flyoutCloseTimer) global.clearTimeout(flyoutCloseTimer);
        cleanup.splice(0).reverse().forEach(function (task) { task(); });
        destroyTopMenuPortal();
        destroyActionMenuPortals();
      });
      return instance;
    }
  };

  global.B2BDesignSource.navigationMenuSource = Object.freeze(navigationMenuSource);
})(window);
