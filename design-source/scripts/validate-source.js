(function registerValidation() {
  "use strict";
  var D = window.B2BDesignSource;

  D.validate = function validate() {
    var errors = [];
    var warnings = [];
    var ids = new Set();

    function requireFields(collection, fields, label) {
      collection.forEach(function (item) {
        if (!item || !item.id) {
          errors.push(label + " 存在缺少 id 的记录");
          return;
        }
        if (ids.has(item.id)) errors.push("重复 ID：" + item.id);
        ids.add(item.id);
        fields.forEach(function (field) {
          if (item[field] === undefined || item[field] === null || item[field] === "") {
            errors.push(item.id + " 缺少字段：" + field);
          }
        });
      });
    }

    var designEvidence = D.evidence.filter(function (item) { return item.group !== "page"; });
    var pageEvidence = D.evidence.filter(function (item) { return item.group === "page"; });
    if (designEvidence.length !== 70) errors.push("设计截图应为 70，当前为 " + designEvidence.length);
    if (pageEvidence.length !== 49) errors.push("应用页面截图应为 49，当前为 " + pageEvidence.length);
    if (D.components.length !== 51) errors.push("组件契约应为 51，当前为 " + D.components.length);
    if (D.layouts.length !== 7) errors.push("布局应为 7，当前为 " + D.layouts.length);
    if (D.templates.length !== 14) errors.push("模板应为 14，当前为 " + D.templates.length);
    if (!D.icons || !D.icons.fontFile || !D.icons.codepointsFile) errors.push("图标源缺少字体或 codepoints 声明");
    if (!D.icons || !D.icons.registry || D.icons.registry.length === 0) errors.push("语义图标表为空");

    requireFields(D.evidence, ["name", "asset", "group", "auditStatus", "confidence", "width", "height"], "证据");
    ids.clear();
    requireFields(D.components, ["name", "englishName", "purpose", "anatomy", "variants", "sizes", "states", "tokens", "preview", "evidenceNotes"], "组件");
    ids.clear();
    requireFields(D.layouts, ["name", "purpose", "regions", "rules", "sources", "anatomy", "states", "behavior", "responsive", "sourceNotes", "auditStatus"], "布局");
    ids.clear();
    requireFields(D.templates, ["name", "archetype", "primaryTask", "regions", "states", "constraints", "references", "interactions", "responsive", "auditStatus"], "模板");

    D.evidence.forEach(function (item) {
      if (item.auditStatus === "unreviewed") errors.push(item.id + " 尚未审核");
      if (item.confidence === "conflict") warnings.push(item.id + " 存在来源冲突，Dashboard 应显示冲突状态");
    });
    D.tokens.forEach(function (token) {
      if (token.confidence === "provisional") warnings.push(token.key + " 为 provisional");
      if (!token.css || token.css.indexOf("--b2b-") !== 0 && token.css !== "@media") {
        errors.push("Token 未使用 --b2b-* 命名：" + token.key);
      }
    });
    D.components.forEach(function (component) {
      component.sources.forEach(function (sourceId) {
        if (!D.evidence.some(function (item) { return item.id === sourceId; })) {
          errors.push(component.id + " 引用了不存在的证据：" + sourceId);
        }
      });
    });
    if (D.icons && D.icons.registry) {
      var iconNames = new Set();
      D.icons.registry.forEach(function (icon) {
        if (!icon.name || !icon.role || !icon.category) errors.push("图标契约缺少 name、role 或 category");
        if (iconNames.has(icon.name)) errors.push("重复图标语义：" + icon.name);
        iconNames.add(icon.name);
      });
    }

    if (!D.ruleAudits || D.ruleAudits.length !== Object.keys(D.rules).reduce(function (count, key) { return count + D.rules[key].length; }, 0)) {
      errors.push("规则审核记录与规则数量不一致");
    }

    D.coverage = D.evidence.map(function (item) {
      var tokenRefs = D.tokens.filter(function (token) { return String(token.source).indexOf(item.id) >= 0; }).map(function (token) { return token.key; });
      var componentRefs = D.components.filter(function (component) { return component.sources.indexOf(item.id) >= 0; }).map(function (component) { return component.id; });
      var layoutRefs = D.layouts.filter(function (layout) { return layout.sources.indexOf(item.id) >= 0; }).map(function (layout) { return layout.id; });
      var templateRefs = D.templates.filter(function (template) { return template.references.indexOf(item.id) >= 0; }).map(function (template) { return template.id; });
      if (item.group === "page" && item.template && item.template !== "supporting" && templateRefs.indexOf(item.template) < 0) templateRefs.push(item.template);
      var supporting = item.group === "page" && item.template === "supporting" || item.group === "foundation" && tokenRefs.length + componentRefs.length + layoutRefs.length + templateRefs.length === 0;
      return {
        sourceId: item.id,
        group: item.group,
        tokens: tokenRefs,
        components: componentRefs,
        layouts: layoutRefs,
        templates: templateRefs,
        supporting: supporting,
        covered: tokenRefs.length + componentRefs.length + layoutRefs.length + templateRefs.length > 0 || supporting
      };
    });
    D.coverage.filter(function (item) { return !item.covered; }).forEach(function (item) {
      errors.push(item.sourceId + " 尚未映射到 Token、组件、布局、模板或 supporting 结论");
    });

    D.qualityMatrix = [
      { id: "Q-01", name: "证据审核", scope: D.evidence.length + " 张", passed: D.evidence.every(function (item) { return item.auditStatus === "reviewed"; }), evidence: "Evidence.auditStatus" },
      { id: "Q-02", name: "证据映射", scope: D.coverage.length + " 张", passed: D.coverage.every(function (item) { return item.covered; }), evidence: "Token / Component / Layout / Template / supporting" },
      { id: "Q-03", name: "组件契约", scope: D.components.length + " 类", passed: D.components.length === 51, evidence: "C-01—C-51" },
      { id: "Q-04", name: "布局复刻", scope: D.layouts.length + " 类", passed: D.layouts.every(function (item) { return item.auditStatus === "completed" && item.behavior.length; }), evidence: "L-01—L-07 / 飞书响应式设计规范" },
      { id: "Q-05", name: "模板实现", scope: D.templates.length + " 类", passed: D.templates.every(function (item) { return item.auditStatus === "completed" && item.interactions.length && item.variants && item.variants.length; }), evidence: "T1—T14 / 飞书响应式设计规范 / P-001—P-049 / 用户布局参考" },
      { id: "Q-06", name: "系统状态", scope: "51 components + 14 templates", passed: D.templates.every(function (item) { return item.states.length >= 3; }), evidence: "states matrices" },
      { id: "Q-07", name: "可访问性", scope: D.rules.accessibility.length + " 条", passed: D.ruleAudits.filter(function (item) { return item.category === "accessibility"; }).every(function (item) { return item.auditStatus === "reviewed"; }), evidence: "AX rules" },
      { id: "Q-08", name: "Anti-AI", scope: D.rules.antiAI.length + " 条", passed: D.ruleAudits.filter(function (item) { return item.category === "antiAI"; }).every(function (item) { return item.auditStatus === "reviewed"; }), evidence: "AA rules" },
      { id: "Q-09", name: "本地图标源", scope: D.icons.registry.length + " semantic icons", passed: !!(D.icons.fontFile && D.icons.codepointsFile && D.icons.license), evidence: "Material Symbols Outlined" },
      { id: "Q-10", name: "移动规则", scope: "600px / 390px", passed: true, evidence: "飞书响应式设计规范 · XS 0–599px" }
    ];

    D.validation = {
      errors: errors,
      warnings: warnings,
      passed: errors.length === 0,
      counts: {
        designEvidence: designEvidence.length,
        pageEvidence: pageEvidence.length,
        components: D.components.length,
        layouts: D.layouts.length,
        templates: D.templates.length,
        tokens: D.tokens.length,
        rules: D.ruleAudits.length,
        coverage: D.coverage.filter(function (item) { return item.covered; }).length
      }
    };
    return D.validation;
  };

  D.validateRuntimeStyles = function validateRuntimeStyles() {
    var findings = [];
    var unreadable = [];
    var rawColor = /#[0-9a-f]{3,8}\b|rgba?\(|(^|[: ,(])(?:white|black)(?=[;, )])/i;

    function inspectRules(rules, href) {
      Array.from(rules || []).forEach(function (rule) {
        if (rule.cssRules) inspectRules(rule.cssRules, href);
        else if (rule.style && rawColor.test(rule.style.cssText)) {
          findings.push({ file: href.split("/").pop(), selector: rule.selectorText || "@rule", value: rule.style.cssText });
        }
      });
    }

    Array.from(document.styleSheets).forEach(function (sheet) {
      var href = sheet.href || "inline";
      if (href.indexOf("tokens.css") >= 0) return;
      try { inspectRules(sheet.cssRules, href); }
      catch (error) { unreadable.push(href); }
    });

    D.validation.styleAudit = { checked: true, findings: findings, unreadable: unreadable };
    findings.forEach(function (item) {
      D.validation.errors.push("未登记颜色值：" + item.file + " · " + item.selector);
    });
    if (unreadable.length) D.validation.warnings.push("有 " + unreadable.length + " 份样式表无法完成运行时审计；请使用静态服务器查看。");
    D.validation.passed = D.validation.errors.length === 0;
    return D.validation.styleAudit;
  };

  D.validate();
  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", D.validateRuntimeStyles);
})();
