const { chromium } = require("playwright");

const base = "http://127.0.0.1:4173/design-source/";
const pages = [
  ["overview", "index.html#overview"],
  ["foundations", "pages/foundations.html"],
  ["components", "index.html#components"],
  ["layouts", "pages/layouts.html"],
  ["templates", "pages/templates.html"],
  ["rules", "pages/rules.html"],
  ["evidence", "pages/evidence.html"],
  ["quality", "index.html#quality"]
];
const viewports = [
  ["desktop-1440", 1440, 900],
  ["desktop-1280", 1280, 800],
  ["tablet-768", 768, 900],
  ["mobile-390", 390, 844]
];

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
  const report = { pages: [], errors: [], interactions: [], source: null };

  for (const [viewportName, width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    for (const [name, path] of pages) {
      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];
      const externalRequests = [];
      page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
      page.on("pageerror", error => pageErrors.push(error.message));
      page.on("requestfailed", request => failedRequests.push(request.url()));
      page.on("request", request => {
        const url = new URL(request.url());
        if (!["127.0.0.1", "localhost"].includes(url.hostname) && url.protocol !== "data:") externalRequests.push(request.url());
      });
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.B2BDesignSource && window.B2BDesignSource.iconStatus !== "checking", null, { timeout: 2000 }).catch(() => {});
      await page.waitForFunction(() => {
        const hosts = Array.from(document.querySelectorAll("[data-button-docs-validation], [data-component-docs-validation], [data-c12-validation]"));
        return !document.querySelector(".component-production-docs, [data-button-docs-scenario], [data-c12-production-mount]")
          || hosts.length > 0 && hosts.every(host => host.dataset.buttonDocsValidation || host.dataset.componentDocsValidation || host.dataset.c12Validation);
      }, null, { timeout: 5000 }).catch(() => {});
      const metrics = await page.evaluate(() => ({
        title: document.title,
        bodyOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        validationErrors: window.B2BDesignSource.validation.errors.slice(),
        productionValidation: (() => {
          const hosts = Array.from(document.querySelectorAll("[data-button-docs-validation], [data-component-docs-validation], [data-c12-validation]"));
          const values = hosts.map(host => host.dataset.buttonDocsValidation || host.dataset.componentDocsValidation || host.dataset.c12Validation);
          const scopes = Array.from(document.querySelectorAll("[data-component-docs-mount], [data-button-docs-scenario], [data-c12-production-mount]"));
          const scopeResults = scopes.map(scope => ({
            component: (scope.closest("[data-component-api-docs-id]") || {}).dataset?.componentApiDocsId
              || (scope.querySelector("[data-component-reference]") || {}).dataset?.componentReference
              || "unknown",
            validation: scope.dataset.buttonDocsValidation || scope.dataset.componentDocsValidation || scope.dataset.c12Validation || null,
            rendererRoots: scope.querySelectorAll("[data-component-reference][data-component-renderer]").length,
            specimenRoots: scope.querySelectorAll(".component-spec-board, .specimen-row, .specimen-cell, .specimen-stage").length
          }));
          return {
            hosts: hosts.length,
            values,
            errors: values.filter(value => value !== "valid"),
            scopes: scopeResults,
            boundaryErrors: scopeResults.filter(result => result.validation !== "valid" || result.rendererRoots !== 1 || result.specimenRoots !== 0)
          };
        })(),
        styleFindings: window.B2BDesignSource.validation.styleAudit ? window.B2BDesignSource.validation.styleAudit.findings.length : null,
        icons: window.B2BDesignSource.iconStatus,
        mainHeading: document.querySelector("h1") && document.querySelector("h1").textContent.trim()
      }));
      const result = { viewport: viewportName, page: name, ...metrics, consoleErrors, pageErrors, failedRequests, externalRequests };
      report.pages.push(result);
      if (metrics.bodyOverflow > 1 || metrics.validationErrors.length || metrics.productionValidation.errors.length || metrics.productionValidation.boundaryErrors.length || consoleErrors.length || pageErrors.length || failedRequests.length || externalRequests.length) report.errors.push(result);
      if (viewportName === "desktop-1440" && name === "layouts") await page.screenshot({ path: "/tmp/b2b-layouts-1440.png", fullPage: true });
      if (viewportName === "desktop-1440" && name === "templates") await page.screenshot({ path: "/tmp/b2b-templates-1440.png", fullPage: true });
      if (viewportName === "mobile-390" && name === "overview") await page.screenshot({ path: "/tmp/b2b-overview-390.png", fullPage: true });
      await page.close();
    }
    await context.close();
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base + "pages/layouts.html", { waitUntil: "domcontentloaded" });
  const listRow = page.locator("[data-layout-id='L-02'] [data-layout-list-row]").nth(1);
  await listRow.click();
  report.interactions.push(["L-02 selection", await listRow.evaluate(el => el.classList.contains("is-selected"))]);
  const timezone = page.locator("[data-layout-id='L-04'] [data-layout-timezone-toggle]").first();
  await timezone.uncheck({ force: true });
  report.interactions.push(["L-04 dependency", await page.locator("[data-layout-id='L-04'] [data-layout-end-timezone]").first().isDisabled()]);
  await page.locator("[data-layout-id='L-05'] [data-layout-query-form]").first().evaluate(form => form.requestSubmit());
  await page.waitForTimeout(500);
  report.interactions.push(["L-05 query", await page.locator("[data-layout-id='L-05'] [data-layout-query-result]").first().isVisible()]);
  await page.locator("[data-layout-id='L-06'] [data-layout-privacy]").first().click();
  report.interactions.push(["L-06 privacy", await page.locator("[data-layout-id='L-06'] .layout-info-card").first().evaluate(el => el.classList.contains("is-private"))]);
  const keyboardRow = page.locator("[data-layout-id='L-01'] [data-layout-row]").first();
  await keyboardRow.focus();
  await keyboardRow.press("Enter");
  report.interactions.push(["L-01 keyboard selection", await keyboardRow.getAttribute("aria-selected") === "true"]);

  await page.goto(base + "pages/templates.html", { waitUntil: "domcontentloaded" });
  const tableCheck = page.locator("[data-template-row-check]").first();
  await tableCheck.check();
  report.interactions.push(["T2 batch selection", await page.locator("[data-template-batch]").first().isVisible()]);
  await page.locator("[data-template-master='对象 B']").first().click();
  report.interactions.push(["T3 master detail", (await page.locator("[data-template-detail-title]").first().textContent()).trim() === "对象 B"]);
  await page.locator("[data-template-setting]").first().click();
  report.interactions.push(["T4 unsaved state", await page.locator("[data-template-savebar]").first().isVisible()]);
  await page.locator("[data-template-series]").first().uncheck();
  report.interactions.push(["T5 series toggle", await page.locator("[data-template-chart]").first().evaluate(el => el.classList.contains("is-muted"))]);
  await page.locator("[data-template-choice]").first().click();
  report.interactions.push(["T8 choice", !(await page.locator("[data-template-modal-confirm]").first().isDisabled())]);

  await page.goto(base + "index.html?component=C-21#components", { waitUntil: "domcontentloaded" });
  const clearRoot = page.locator("[data-source-input]:has([data-input-clear])").first();
  const clearInput = clearRoot.locator("input");
  const clearButton = clearRoot.locator("[data-input-clear]");
  await clearInput.fill("Clear me");
  await clearRoot.hover();
  report.interactions.push(["C-21 clear button parity", await clearButton.evaluate(element => {
    const style = getComputedStyle(element);
    const iconStyle = getComputedStyle(element.querySelector(".b2b-icon"));
    return style.display === "grid" && style.width === "20px" && style.height === "20px" && style.cursor === "pointer" && iconStyle.fontSize === "16px";
  })]);
  await clearButton.click();
  report.interactions.push(["C-21 clear input", await clearInput.inputValue() === "" && await clearInput.evaluate(element => element === document.activeElement) && await clearButton.evaluate(element => getComputedStyle(element).display === "none")]);

  const countedInputRoot = page.locator(".source-input.has-counter").first();
  const countedInput = countedInputRoot.locator("[data-input-count]");
  await countedInput.fill("Universe");
  report.interactions.push(["C-21 input count", (await countedInputRoot.locator("[data-input-text-count]").textContent()).trim() === "8" && await countedInput.getAttribute("maxlength") === "20"]);
  report.interactions.push(["C-21 input count alignment", await countedInputRoot.locator(".source-input-count").evaluate(element => {
    const style = getComputedStyle(element);
    const rootRect = element.parentElement.getBoundingClientRect();
    const countRect = element.getBoundingClientRect();
    return style.textAlign === "right" && style.pointerEvents === "none" && countRect.right <= rootRect.right;
  })]);

  const boundedNumber = page.locator('[data-number-input][data-min="1"][data-max="7"]').first();
  await boundedNumber.locator('[data-number-step="1"]').click();
  report.interactions.push(["C-21 number step", await boundedNumber.locator("input").inputValue() === "6"]);
  report.interactions.push(["C-21 number step width", await boundedNumber.locator(":scope > span").evaluate(element => getComputedStyle(element).width === "32px")]);
  report.interactions.push(["C-21 number inner corners", await boundedNumber.locator("[data-number-step]").first().evaluate(element => {
    const style = getComputedStyle(element);
    return style.borderTopLeftRadius === "0px" && style.borderTopRightRadius === "0px" && style.borderBottomLeftRadius === "0px" && style.borderBottomRightRadius === "0px";
  })]);

  const dividedCombination = page.locator(".source-combination-input:not(.source-combination-select)").first();
  report.interactions.push(["C-21 single inner divider", await dividedCombination.locator(":scope > input + input").evaluate(element => {
    const style = getComputedStyle(element);
    return style.borderLeftWidth === "1px" && style.borderTopLeftRadius === "0px" && style.borderBottomLeftRadius === "0px";
  })]);

  const combinationSelect = page.locator(".source-combination-select").first();
  report.interactions.push(["C-21 select inner corners", await combinationSelect.evaluate(element => {
    const triggerStyle = getComputedStyle(element.querySelector("[data-select-trigger]"));
    const inputStyle = getComputedStyle(element.querySelector(":scope > input"));
    return triggerStyle.borderTopRightRadius === "0px" && triggerStyle.borderBottomRightRadius === "0px" && inputStyle.borderTopLeftRadius === "0px" && inputStyle.borderBottomLeftRadius === "0px";
  })]);
  await combinationSelect.locator("[data-select-trigger]").click();
  report.interactions.push(["C-21 combination dropdown open", await combinationSelect.locator(".input-select-segment").evaluate(element => element.classList.contains("is-open"))]);
  await combinationSelect.locator('[data-select-option][data-value="Option 2"]').click();
  report.interactions.push(["C-21 combination dropdown select", (await combinationSelect.locator("[data-select-selection]").textContent()).trim() === "Option 2"]);
  report.interactions.push(["C-21 combination selection fully visible", await combinationSelect.locator("[data-select-selection]").evaluate(element => element.scrollWidth <= element.clientWidth)]);

  const countedTextareaRoot = page.locator(".source-textarea.has-counter").first();
  const countedTextarea = countedTextareaRoot.locator("textarea");
  await countedTextarea.fill("Content");
  report.interactions.push(["C-21 textarea count", (await countedTextareaRoot.locator("[data-text-count]").textContent()).trim() === "7"]);
  report.interactions.push(["C-21 textarea scrollbar and counter clearance", await countedTextareaRoot.evaluate(element => {
    const textarea = element.querySelector("textarea");
    const counter = element.querySelector(":scope > span");
    const textareaStyle = getComputedStyle(textarea);
    const counterStyle = getComputedStyle(counter);
    return textareaStyle.scrollbarWidth === "thin"
      && textareaStyle.scrollbarColor !== "auto"
      && parseFloat(textareaStyle.paddingRight) >= 23
      && parseFloat(counterStyle.right) >= 19
      && parseFloat(counterStyle.bottom) >= 8
      && counterStyle.pointerEvents === "none";
  })]);
  const fixedTextarea = page.locator(".source-textarea:not(.is-auto) textarea").first();
  report.interactions.push(["C-21 textarea height", await fixedTextarea.evaluate(element => Math.round(element.getBoundingClientRect().height) === 92)]);

  await page.goto(base + "index.html?component=C-49#components", { waitUntil: "domcontentloaded" });
  const compactAlert = page.locator(".source-alert.is-info:not(.is-center)").first();
  report.interactions.push(["C-49 reference sizing and alignment", await compactAlert.evaluate(element => {
    const icon = element.querySelector(".alert-status-icon");
    const text = element.querySelector("p");
    const close = element.querySelector('button[aria-label="关闭"]');
    const iconRect = icon.getBoundingClientRect();
    const textRect = text.getBoundingClientRect();
    const closeRect = close.getBoundingClientRect();
    const centerDelta = (first, second) => Math.abs((first.top + first.height / 2) - (second.top + second.height / 2));
    return Math.round(element.getBoundingClientRect().height) === 32
      && getComputedStyle(icon).fontSize === "16px"
      && icon.classList.contains("is-filled")
      && centerDelta(iconRect, textRect) <= 1
      && centerDelta(closeRect, textRect) <= 1;
  })]);
  report.interactions.push(["C-49 semantic filled icons", await page.locator("[data-component-id='C-49']").evaluate(element => {
    const icons = Array.from(element.querySelectorAll(".source-alert > .alert-status-icon"));
    const errorIcon = element.querySelector(".source-alert.is-error > .alert-status-icon");
    const warningIcon = element.querySelector(".source-alert.is-warning > .alert-status-icon");
    return icons.length > 0
      && icons.every(icon => icon.classList.contains("is-filled"))
      && errorIcon.textContent.trim() === "cancel"
      && warningIcon.textContent.trim() === "error";
  })]);
  report.interactions.push(["C-49 interactive cursors", await page.locator("[data-component-id='C-49']").evaluate(element => {
    const link = element.querySelector(".source-alert a");
    const action = element.querySelector(".source-alert > .b2b-button");
    const close = element.querySelector('.source-alert > button[aria-label="关闭"]');
    return getComputedStyle(link).cursor === "pointer"
      && getComputedStyle(action).cursor === "pointer"
      && getComputedStyle(close).cursor === "pointer";
  })]);
  report.interactions.push(["C-49 separate action left alignment", await page.locator(".source-alert:has(footer)").first().evaluate(element => {
    const textLeft = element.querySelector("p").getBoundingClientRect().left;
    const action = element.querySelector("footer .b2b-button");
    const actionText = document.createRange();
    actionText.selectNodeContents(action);
    return Math.abs(actionText.getBoundingClientRect().left - textLeft) <= 1;
  })]);
  const alertCountBeforeClose = await page.locator(".source-alert").count();
  await compactAlert.locator('button[aria-label="关闭"]').click();
  await page.waitForTimeout(250);
  report.interactions.push(["C-49 close interaction", await page.locator(".source-alert").count() === alertCountBeforeClose - 1]);

  await page.goto(base + "index.html?component=C-45#components", { waitUntil: "domcontentloaded" });
  report.interactions.push(["C-45 composes completed child components", await page.locator("[data-component-id='C-45']").evaluate(element => {
    const expectedReferences = ["C-02", "C-04", "C-11", "C-21", "C-22", "C-23", "C-27", "C-32", "C-41"];
    return Boolean(expectedReferences.every(componentId => element.querySelector('[data-component-reference="' + componentId + '"]'))
      && element.querySelector(".dialog-settings-content .source-tabs")
      && element.querySelector(".dialog-settings-content .radio-spec")
      && element.querySelector(".dialog-translation-content .source-select")
      && element.querySelector(".dialog-translation-content .source-switch")
      && element.querySelector(".dialog-subscription-content .source-avatar")
      && element.querySelector(".dialog-subscription-content [data-special-toggle]")
      && element.querySelector(".dialog-file-picker-content .source-input")
      && element.querySelector(".dialog-file-picker-content .checkbox-spec"));
  })]);
  report.interactions.push(["C-45 semantic filled status icons", await page.locator("[data-component-id='C-45']").evaluate(element => {
    const expected = { info: "info", success: "check_circle", warning: "error", error: "cancel" };
    return Object.entries(expected).every(([tone, glyph]) => {
      const icon = element.querySelector(".source-dialog.is-" + tone + " .dialog-status-icon");
      return icon
        && icon.classList.contains("is-filled")
        && icon.textContent.trim() === glyph
        && getComputedStyle(icon).fontSize === "20px"
        && getComputedStyle(icon).fontVariationSettings.includes('"FILL" 1');
    });
  })]);
  const fileSelectionDialog = page.locator(".source-dialog.has-footer-meta").first();
  await fileSelectionDialog.locator("[data-dialog-file-choice]").first().check();
  report.interactions.push(["C-45 file selection count", (await fileSelectionDialog.locator(".dialog-selection-count").textContent()).trim() === "2 items selected"]);
  await fileSelectionDialog.locator("[data-dialog-list-search]").fill("pdf");
  report.interactions.push(["C-45 composed search filters rows", await fileSelectionDialog.locator("[data-dialog-search-item]:not([hidden])").count() === 1]);
  await fileSelectionDialog.locator(".source-input").hover();
  await fileSelectionDialog.locator("[data-input-clear]").click();
  report.interactions.push(["C-45 composed search clears", await fileSelectionDialog.locator("[data-dialog-search-item]:not([hidden])").count() > 1]);
  const dialogOpen = page.locator("[data-demo-dialog-open]");
  const interactiveDialog = page.locator("dialog[data-demo-dialog]");
  await dialogOpen.click();
  report.interactions.push(["C-45 open and block page", await interactiveDialog.evaluate(element => {
    const trigger = element.closest(".dialog-interaction-demo").querySelector("[data-demo-dialog-open]");
    return element.open
      && trigger.getAttribute("aria-expanded") === "true"
      && document.body.classList.contains("is-dialog-open");
  })]);
  report.interactions.push(["C-45 visual fidelity", await interactiveDialog.evaluate(element => {
    const panel = element.querySelector(":scope > section");
    const header = panel.querySelector(":scope > header");
    const footer = panel.querySelector(":scope > footer");
    const panelStyle = getComputedStyle(panel);
    const headerStyle = getComputedStyle(header);
    const footerStyle = getComputedStyle(footer);
    return Math.round(element.getBoundingClientRect().width) === 420
      && panelStyle.borderTopLeftRadius === "8px"
      && headerStyle.borderBottomWidth === "0px"
      && footerStyle.borderTopWidth === "0px"
      && getComputedStyle(element, "::backdrop").backgroundColor === "rgba(0, 0, 0, 0.55)";
  })]);
  await interactiveDialog.locator('[data-dialog-action="cancel"]').click();
  await page.waitForTimeout(0);
  report.interactions.push(["C-45 cancel and restore focus", await page.evaluate(() => {
    const dialog = document.querySelector("dialog[data-demo-dialog]");
    const trigger = document.querySelector("[data-demo-dialog-open]");
    const status = document.querySelector("[data-demo-dialog-status]");
    return !dialog.open
      && trigger.getAttribute("aria-expanded") === "false"
      && status.textContent.trim() === "已取消"
      && document.activeElement === trigger
      && !document.body.classList.contains("is-dialog-open");
  })]);
  await dialogOpen.click();
  await page.keyboard.press("Escape");
  report.interactions.push(["C-45 ESC close", await page.locator("[data-demo-dialog-status]").textContent() === "已通过 ESC 关闭"]);
  await dialogOpen.click();
  await page.mouse.click(2, 2);
  report.interactions.push(["C-45 backdrop close", await page.locator("[data-demo-dialog-status]").textContent() === "已点击遮罩关闭"]);
  await dialogOpen.click();
  await interactiveDialog.locator('[data-dialog-action="confirm"]').click();
  report.interactions.push(["C-45 confirm close", await page.locator("[data-demo-dialog-status]").textContent() === "已确认"]);

  await page.goto(base + "index.html?component=C-29#components", { waitUntil: "domcontentloaded" });
  const defaultTransfer = page.locator('.specimen-row:has(.specimen-cell:only-child) .source-transfer:not(.has-source-custom):not(.has-target-custom)[data-transfer-draggable="false"]').first();
  report.interactions.push(["C-29 reference width", await defaultTransfer.evaluate(element => Math.round(element.getBoundingClientRect().width) === 544)]);
  report.interactions.push(["C-29 shared 16px left alignment", await defaultTransfer.evaluate(element => {
    const root = element.getBoundingClientRect();
    const search = element.querySelector(".transfer-search").getBoundingClientRect();
    const titleCheck = element.querySelector(".transfer-source > header .checkbox-control").getBoundingClientRect();
    const optionCheck = element.querySelector(".transfer-choice .checkbox-control").getBoundingClientRect();
    const offsets = [search.left, titleCheck.left, optionCheck.left].map(left => left - root.left);
    return Math.max(...offsets) - Math.min(...offsets) < 1 && offsets[0] >= 16 && offsets[0] <= 17.5;
  })]);
  report.interactions.push(["C-29 search and selected-title alignment", await defaultTransfer.evaluate(element => {
    const search = element.querySelector(".transfer-search").getBoundingClientRect();
    const targetHeader = element.querySelector(".transfer-target > header").getBoundingClientRect();
    return Math.abs((search.top + search.height / 2) - (targetHeader.top + targetHeader.height / 2)) < 1;
  })]);
  report.interactions.push(["C-29 search reuses input component", await defaultTransfer.locator(".transfer-search").evaluate(element => {
    const input = element.querySelector("input");
    return element.matches(".source-input.is-default[data-source-input][data-component-reference='C-21']")
      && input?.type === "text"
      && input.hasAttribute("data-transfer-search")
      && Boolean(element.querySelector("[data-input-clear]"));
  })]);
  const transferHoverChoice = page.locator(".transfer-choice.is-hover").first();
  report.interactions.push(["C-29 hover background has outer and inner horizontal padding", await transferHoverChoice.evaluate(element => {
    const section = element.closest(".transfer-source").getBoundingClientRect();
    const row = element.getBoundingClientRect();
    const checkbox = element.querySelector(".checkbox-control").getBoundingClientRect();
    const outerLeft = row.left - section.left;
    const outerRight = section.right - row.right;
    const innerLeft = checkbox.left - row.left;
    return outerLeft >= 8 && outerLeft <= 9.5
      && outerRight >= 8 && outerRight <= 9.5
      && innerLeft >= 8 && innerLeft <= 9.5;
  })]);
  report.interactions.push(["C-29 selected text alignment", await defaultTransfer.evaluate(element => {
    const root = element.getBoundingClientRect();
    const divider = element.querySelector(".transfer-target").getBoundingClientRect().left;
    const headerText = element.querySelector(".transfer-target > header > strong").getBoundingClientRect();
    const selectedText = element.querySelector(".transfer-selected > span").getBoundingClientRect();
    return Math.abs(headerText.left - selectedText.left) < 1
      && headerText.left - divider >= 16
      && headerText.left - divider <= 17.5
      && selectedText.left > root.left;
  })]);
  report.interactions.push(["C-29 drag handle is optional", await defaultTransfer.evaluate(element => !element.querySelector(".transfer-drag"))]);
  const transferThirdChoice = defaultTransfer.locator('[data-transfer-choice][value="选项3"]');
  await transferThirdChoice.check({ force: true });
  report.interactions.push(["C-29 selection keeps aligned base controls", await defaultTransfer.evaluate(element => {
    const selected = element.querySelector('[data-transfer-selected][data-value="选项3"]');
    return Boolean(selected)
      && selected.classList.contains("transfer-selected")
      && !selected.classList.contains("is-draggable")
      && Boolean(selected.querySelector(".b2b-button[data-transfer-remove]"));
  })]);
  const transferGroup = page.locator(".source-transfer:has(.transfer-group-title)").first();
  report.interactions.push(["C-29 group headings are structural rows", await transferGroup.evaluate(element => {
    const headings = Array.from(element.querySelectorAll(".transfer-group-title"));
    const values = Array.from(element.querySelectorAll("[data-transfer-choice]")).map(choice => choice.value);
    const selectedValues = Array.from(element.querySelectorAll("[data-transfer-selected]")).map(item => item.dataset.value);
    return headings.length === 2
      && headings.every(heading => !heading.querySelector("input"))
      && values.join(",") === "选项1,选项2,选项3,选项4"
      && selectedValues.join(",") === "选项1,选项3";
  })]);
  const transferSourceCustom = page.locator(".source-transfer.has-source-custom:not(.has-target-custom)").first();
  report.interactions.push(["C-29 source custom area follows 16px inset and 8px vertical gaps", await transferSourceCustom.evaluate(element => {
    const source = element.querySelector(".transfer-source").getBoundingClientRect();
    const target = element.querySelector(".transfer-target").getBoundingClientRect();
    const search = element.querySelector(".transfer-search").getBoundingClientRect();
    const custom = element.querySelector(".transfer-source > .transfer-custom-header").getBoundingClientRect();
    const sourceHeader = element.querySelector(".transfer-source > header").getBoundingClientRect();
    const targetHeader = element.querySelector(".transfer-target > header").getBoundingClientRect();
    return Math.abs(custom.left - source.left - 16) < 1
      && Math.abs(source.right - custom.right - 16) < 1
      && Math.abs(custom.top - search.bottom - 8) < 1
      && Math.abs(sourceHeader.top - custom.bottom - 8) < 1
      && Math.abs(custom.height - 32) < 1
      && Math.abs(targetHeader.top - target.top) < 1
      && Math.abs(targetHeader.height - 64) < 1
      && target.left >= source.right - 1;
  })]);
  const transferBothCustom = page.locator(".source-transfer.has-source-custom.has-target-custom").first();
  report.interactions.push(["C-29 target custom area follows 16px inset and 8px title gap", await transferBothCustom.evaluate(element => {
    const target = element.querySelector(".transfer-target").getBoundingClientRect();
    const custom = element.querySelector(".transfer-target > .transfer-custom-header").getBoundingClientRect();
    const header = element.querySelector(".transfer-target > header").getBoundingClientRect();
    return Math.abs(custom.left - target.left - 16) < 1
      && Math.abs(target.right - custom.right - 16) < 1
      && Math.abs(custom.top - target.top - 16) < 1
      && Math.abs(custom.height - 32) < 1
      && Math.abs(header.top - custom.bottom - 8) < 1;
  })]);
  const transferRichChoice = page.locator(".transfer-choice.is-align-top").first();
  report.interactions.push(["C-29 avatar row follows reference spacing and component styles", await transferRichChoice.evaluate(element => {
    const checkbox = element.querySelector(".checkbox-control").getBoundingClientRect();
    const avatar = element.querySelector(".source-avatar").getBoundingClientRect();
    const copy = element.querySelector(".transfer-rich-copy").getBoundingClientRect();
    const tag = element.querySelector(".source-tag");
    const extra = element.querySelector(".transfer-row-extra").getBoundingClientRect();
    return Math.abs(avatar.left - checkbox.right - 16) < 1
      && Math.abs(copy.left - avatar.right - 8) < 1
      && Math.abs(checkbox.top - element.getBoundingClientRect().top - 8) < 1
      && tag?.matches(".is-blue.is-extra-small")
      && Math.round(extra.width) === 40
      && Math.round(extra.height) === 40;
  })]);
  const transferRich = page.locator('.source-transfer[data-transfer-rich="true"]').first();
  report.interactions.push(["C-29 rich selected item preserves source content and selected-item controls", await transferRich.evaluate(element => {
    const source = element.querySelector('[data-transfer-choice][value="选项1"]').closest(".transfer-choice");
    const selected = element.querySelector('[data-transfer-selected][data-value="选项1"]');
    const sourceCopy = source.querySelector(".transfer-choice-copy.is-rich");
    const selectedCopy = selected?.querySelector(".transfer-selected-copy.is-rich");
    return selected?.classList.contains("is-draggable")
      && selected?.classList.contains("is-rich")
      && Boolean(selected.querySelector(".transfer-drag"))
      && Boolean(selected.querySelector("[data-transfer-remove]"))
      && Boolean(selectedCopy?.querySelector(".source-avatar"))
      && selectedCopy?.querySelector(".transfer-choice-title")?.textContent === sourceCopy.querySelector(".transfer-choice-title").textContent
      && selectedCopy?.querySelector(".transfer-inline-meta")?.textContent === sourceCopy.querySelector(".transfer-inline-meta").textContent
      && selectedCopy?.querySelector(".source-tag")?.textContent === sourceCopy.querySelector(".source-tag").textContent
      && selectedCopy?.querySelector("small")?.textContent === sourceCopy.querySelector("small").textContent
      && !selectedCopy?.querySelector(".transfer-row-extra");
  })]);
  await transferRich.locator('[data-transfer-choice][value="选项3"]').check({ force: true });
  report.interactions.push(["C-29 newly selected rich item keeps rich content after interaction", await transferRich.evaluate(element => {
    const selected = element.querySelector('[data-transfer-selected][data-value="选项3"]');
    return selected?.classList.contains("is-rich")
      && Boolean(selected.querySelector(".transfer-drag"))
      && selected.querySelector(".transfer-choice-title")?.textContent === "选项3"
      && selected.querySelector(".transfer-inline-meta")?.textContent === "辅助信息"
      && selected.querySelector(".source-tag")?.textContent.trim() === "标签"
      && selected.querySelector("small")?.textContent === "辅助信息文字";
  })]);

  await page.goto(base + "index.html?component=C-30#components", { waitUntil: "domcontentloaded" });
  const combinedDateTime = page.locator('.specimen-cell:has(> .specimen-label:text-is("合并容器")) [data-date-picker]');
  report.interactions.push(["C-30 combined trigger is separated above panel", await combinedDateTime.evaluate(element => {
    const trigger = element.querySelector("[data-date-trigger]").getBoundingClientRect();
    const panel = element.querySelector(".date-picker-panel").getBoundingClientRect();
    return element.classList.contains("is-open") && !element.querySelector(".date-picker-panel").hidden && panel.top >= trigger.bottom + 4;
  })]);

  const actionDateTime = page.locator('.specimen-cell:has(> .specimen-label:text-is("Cancel / Done")) [data-date-picker]');
  const actionDateClear = actionDateTime.locator("[data-date-clear]");
  report.interactions.push(["C-30 footer action example includes date and time", await actionDateTime.evaluate(element => {
    return Boolean(element.querySelector(".date-calendar"))
      && element.querySelectorAll(".date-time-column").length === 2
      && element.querySelectorAll("[data-date-cancel], [data-date-confirm]").length === 2
      && element.querySelectorAll(".date-time-column .time-option-check").length === 2;
  })]);
  report.interactions.push(["C-30 date-time columns reuse 72px time-picker geometry", await actionDateTime.evaluate(element => {
    const panel = element.querySelector(".date-picker-panel").getBoundingClientRect();
    const calendar = element.querySelector(".date-calendar").getBoundingClientRect();
    const columns = Array.from(element.querySelectorAll(".date-time-column")).map(column => column.getBoundingClientRect());
    const checks = Array.from(element.querySelectorAll(".date-time-column .time-option-check"));
    return Math.round(panel.width) === 424
      && Math.round(calendar.width) === 280
      && columns.every(column => Math.round(column.width) === 72)
      && checks.length === 2
      && checks.every(check => check.classList.contains("b2b-icon") && check.textContent.trim() === "check");
  })]);
  report.interactions.push(["C-30 date-time clear button hidden by default", await actionDateClear.evaluate(element => getComputedStyle(element).opacity === "0")]);
  await actionDateTime.locator(".date-trigger-shell").hover();
  report.interactions.push(["C-30 date-time clear button appears on trigger hover", await actionDateClear.evaluate(element => getComputedStyle(element).opacity === "1")]);

  const actionTimeLists = actionDateTime.locator(".date-time-column > div");
  await actionTimeLists.nth(1).hover();
  report.interactions.push(["C-30 only hovered date-time column shows scrollbar", await actionDateTime.evaluate(element => {
    const lists = Array.from(element.querySelectorAll(".date-time-column > div"));
    const colors = lists.map(list => getComputedStyle(list).scrollbarColor);
    return colors[0] !== colors[1] && colors[1] !== "auto";
  })]);

  await page.locator('.specimen-row:has(.specimen-label:text-is("Cancel / Done")) .specimen-row-head').click();
  report.interactions.push(["C-30 outside click closes date-time picker", await actionDateTime.evaluate(element => {
    const panel = element.querySelector(".date-picker-panel");
    return !element.classList.contains("is-open") && panel.hidden;
  })]);

  const currentDateTime = page.locator('.specimen-cell:has(> .specimen-label:text-is("Current Time")) [data-date-picker]');
  report.interactions.push(["C-30 current-time example includes date and time", await currentDateTime.evaluate(element => {
    return Boolean(element.querySelector(".date-calendar"))
      && element.querySelectorAll(".date-time-column").length === 2
      && Boolean(element.querySelector("[data-date-current-time]"))
      && !element.querySelector(".date-actions");
  })]);

  await page.goto(base + "index.html?component=C-42#components", { waitUntil: "domcontentloaded" });
  const tagDemo = page.locator("[data-tag-demo]");
  report.interactions.push(["C-42 size system", await page.evaluate(() => {
    return [["extra-small", 16, 10], ["small", 20, 12], ["medium", 24, 14], ["large", 32, 14]].every(([size, height, fontSize]) => {
      const tag = document.querySelector('.component-spec-board[data-component-id="C-42"] .source-tag.is-option.is-' + size);
      return tag
        && Math.round(tag.getBoundingClientRect().height) === height
        && parseFloat(getComputedStyle(tag).fontSize) === fontSize;
    });
  })]);
  report.interactions.push(["C-42 unspecified tags default to Medium 24px", await page.evaluate(() => {
    return Array.from(document.querySelectorAll(".source-tag"))
      .filter(tag => !tag.closest(".is-tag-size-example"))
      .every(tag => tag.classList.contains("is-medium")
        && Math.round(tag.getBoundingClientRect().height) === 24
        && parseFloat(getComputedStyle(tag).fontSize) === 14);
  })]);
  report.interactions.push(["C-42 all tag labels use regular weight", await page.evaluate(() => {
    return Array.from(document.querySelectorAll(".source-tag-label"))
      .every(label => parseInt(getComputedStyle(label).fontWeight, 10) === 400);
  })]);
  report.interactions.push(["C-42 anatomy reuses canonical tags", await page.evaluate(() => {
    const anatomy = document.querySelector('.component-spec-board[data-component-id="C-42"] .tag-anatomy');
    if (!anatomy) return false;
    const tags = anatomy.querySelectorAll(":scope > .source-tag");
    return tags.length === 2
      && !anatomy.querySelector("ol")
      && tags[0].classList.contains("is-property")
      && tags[1].classList.contains("is-avatar");
  })]);
  report.interactions.push(["C-42 avatar tags use pill radius", await page.evaluate(() => {
    const avatarTags = Array.from(document.querySelectorAll('.component-spec-board[data-component-id="C-42"] .source-tag:has(.source-avatar)'));
    return avatarTags.length > 0 && avatarTags.every(tag => {
      const radius = parseFloat(getComputedStyle(tag).borderTopLeftRadius);
      return tag.classList.contains("is-avatar") && radius >= tag.getBoundingClientRect().height / 2;
    });
  })]);
  report.interactions.push(["C-42 close buttons do not rotate", await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.component-spec-board[data-component-id="C-42"] [data-source-tag-close]')).every(button => {
      button.classList.add("is-clicked");
      const buttonStyle = getComputedStyle(button);
      const icon = button.querySelector(".b2b-icon");
      const iconStyle = icon ? getComputedStyle(icon) : null;
      const staysStill = buttonStyle.transform === "none"
        && buttonStyle.animationName === "none"
        && (!iconStyle || (iconStyle.transform === "none" && iconStyle.animationName === "none"));
      button.classList.remove("is-clicked");
      return staysStill;
    });
  })]);
  report.interactions.push(["C-42 normal tag text is not clipped", await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.component-spec-board[data-component-id="C-42"] .source-tag-label'))
      .every(label => {
        const tag = label.closest(".source-tag");
        const stage = tag.closest(".specimen-stage");
        const labelStyle = getComputedStyle(label);
        const tagStyle = getComputedStyle(tag);
        const stageStyle = getComputedStyle(stage);
        return label.scrollWidth <= label.clientWidth + 1
          && labelStyle.overflowX !== "hidden"
          && tagStyle.overflowX !== "hidden"
          && stageStyle.overflowX !== "hidden";
      });
  })]);

  const checkableTag = page.locator('[data-tag-check-group] [data-source-tag-check][aria-pressed="false"]').first();
  await checkableTag.click();
  report.interactions.push(["C-42 checkable tag", await checkableTag.evaluate(element => element.getAttribute("aria-pressed") === "true" && element.classList.contains("is-checked"))]);

  const closeableTag = tagDemo.locator("[data-source-tag-close]").first();
  await closeableTag.click();
  await page.waitForTimeout(240);
  report.interactions.push(["C-42 close animation and focus recovery", await tagDemo.evaluate(element => {
    return element.querySelectorAll("[data-tag-list] > .source-tag").length === 2
      && element.querySelector("[data-tag-feedback]").textContent.includes("已移除")
      && document.activeElement === element.querySelector("[data-source-tag-add]");
  })]);

  await tagDemo.locator("[data-source-tag-add]").click();
  report.interactions.push(["C-42 add tag", await tagDemo.evaluate(element => {
    return element.querySelectorAll("[data-tag-list] > .source-tag").length === 3
      && element.querySelector("[data-tag-feedback]").textContent === "已新增“Design”";
  })]);

  await tagDemo.locator("[data-source-tag-restore]").click();
  report.interactions.push(["C-42 restore tags", await tagDemo.evaluate(element => {
    return Array.from(element.querySelectorAll("[data-tag-list] > .source-tag .source-tag-label")).map(label => label.textContent).join("|") === "Customer feedback|External|Needs review"
      && element.querySelector("[data-tag-feedback]").textContent === "已恢复 3 个初始标签";
  })]);

  report.source = await page.evaluate(() => ({
    evidence: window.B2BDesignSource.evidence.length,
    reviewed: window.B2BDesignSource.evidence.filter(x => x.auditStatus === "reviewed").length,
    coverage: window.B2BDesignSource.coverage.filter(x => x.covered).length,
    tokens: window.B2BDesignSource.tokens.length,
    components: window.B2BDesignSource.components.length,
    completedComponents: window.B2BDesignSource.components.filter(x => x.restoration.status === "completed").length,
    layouts: window.B2BDesignSource.layouts.length,
    completedLayouts: window.B2BDesignSource.layouts.filter(x => x.auditStatus === "completed").length,
    templates: window.B2BDesignSource.templates.length,
    completedTemplates: window.B2BDesignSource.templates.filter(x => x.auditStatus === "completed").length,
    rules: window.B2BDesignSource.ruleAudits.length,
    qualityPassed: window.B2BDesignSource.qualityMatrix.filter(x => x.passed).length,
    qualityTotal: window.B2BDesignSource.qualityMatrix.length,
    validation: window.B2BDesignSource.validation
  }));

  report.interactions.filter(([, passed]) => !passed).forEach(item => report.errors.push({ interaction: item[0] }));
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.errors.length ? 1 : 0;
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
