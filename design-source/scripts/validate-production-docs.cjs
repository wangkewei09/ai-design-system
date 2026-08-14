const { chromium } = require("playwright");
const fs = require("fs");

const base = process.env.B2B_VALIDATION_BASE || "http://127.0.0.1:4173/design-source/";
const componentIds = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Array.from({ length: 50 }, (_, index) => `C-${String(index + 2).padStart(2, "0")}`);
const viewports = [
  { name: "desktop-1280", width: 1280, height: 800 },
  { name: "mobile-390", width: 390, height: 844 }
];
const validationSelector = "[data-button-docs-validation], [data-component-docs-validation], [data-c12-validation]";
const scopeSelector = "[data-component-docs-mount], [data-button-docs-scenario], [data-c12-production-mount]";

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  });
  const report = { gate: "production-docs-valid", pages: [], errors: [] };
  try {
    for (const viewport of viewports) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        reducedMotion: "reduce"
      });
      for (const componentId of componentIds) {
        const page = await context.newPage();
        const consoleErrors = [];
        const pageErrors = [];
        const failedRequests = [];
        page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
        page.on("pageerror", error => pageErrors.push(error.message));
        page.on("requestfailed", request => failedRequests.push(request.url()));
        await page.goto(`${base}index.html?component=${componentId}#components`, { waitUntil: "domcontentloaded" });
        await page.waitForFunction(selector => {
          const scopes = document.querySelectorAll(selector);
          if (!scopes.length) return true;
          return Array.from(scopes).every(scope => scope.dataset.buttonDocsValidation || scope.dataset.componentDocsValidation || scope.dataset.c12Validation);
        }, scopeSelector, { timeout: 5000 }).catch(() => {});
        const result = await page.evaluate(({ componentId, validationSelector, scopeSelector }) => {
          const value = element => element.dataset.buttonDocsValidation || element.dataset.componentDocsValidation || element.dataset.c12Validation || null;
          const hosts = Array.from(document.querySelectorAll(validationSelector));
          const scopes = Array.from(document.querySelectorAll(scopeSelector)).filter(scope => value(scope) || scope.matches("[data-component-docs-mount]")).map(scope => ({
            validation: value(scope),
            rendererRoots: scope.querySelectorAll(":scope > [data-component-reference][data-component-renderer]").length,
            composedRendererRoots: scope.querySelectorAll("[data-component-reference][data-component-renderer]").length,
            specimenRoots: scope.querySelectorAll(".component-spec-board, .specimen-row, .specimen-cell, .specimen-stage").length
          }));
          return {
            componentId,
            hosts: hosts.map(value),
            scopes,
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth
          };
        }, { componentId, validationSelector, scopeSelector });
        result.viewport = viewport.name;
        result.consoleErrors = consoleErrors;
        result.pageErrors = pageErrors;
        result.failedRequests = failedRequests;
        const hasProduction = result.hosts.length > 0 || result.scopes.length > 0;
        if (hasProduction) report.pages.push(result);
        if (hasProduction && (
          result.hosts.some(value => value !== "valid")
          || result.scopes.some(scope => scope.validation !== "valid" || scope.rendererRoots !== 1 || scope.specimenRoots !== 0)
          || result.overflowX > 1
          || consoleErrors.length
          || pageErrors.length
          || failedRequests.length
        )) report.errors.push(result);
        await page.close();
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  if (!report.pages.length) report.errors.push({ error: "No production documentation instances were discovered." });
  console.log(JSON.stringify(report, null, 2));
  if (process.env.B2B_VALIDATION_OUTPUT) fs.writeFileSync(process.env.B2B_VALIDATION_OUTPUT, JSON.stringify(report, null, 2) + "\n");
  process.exitCode = report.errors.length ? 1 : 0;
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
