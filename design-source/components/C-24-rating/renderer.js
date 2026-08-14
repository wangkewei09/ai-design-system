(function registerRatingRenderer(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  if (!runtime) throw new Error("C-24 renderer requires components/runtime/core.js");

  var variants = ["星级评分", "好评差评", "普通好评差评", "小型好评差评", "自定义图标", "自定义颜色"];
  var ratingVariants = ["星级评分", "自定义图标", "自定义颜色"];
  var sentimentVariants = ["好评差评", "普通好评差评", "小型好评差评"];
  var icons = ["star", "favorite", "thumb_up"];
  var colors = ["yellow", "blue"];
  var selections = ["", "good", "bad"];

  function isRating(variant) {
    return ratingVariants.indexOf(variant) >= 0;
  }

  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-24 variant");
    runtime.assertEnum(props.step, [1, 0.5], "C-24 step");
    runtime.assertEnum(props.icon, icons, "C-24 icon");
    runtime.assertEnum(props.color, colors, "C-24 color");
    runtime.assertEnum(props.selected, selections, "C-24 selected");
    runtime.assert(Number.isFinite(props.value) && props.value >= 0 && props.value <= 5, "C-24 value must be between 0 and 5");
    runtime.assert(typeof props.prompt === "string", "C-24 prompt must be a string");
    runtime.assert(typeof props.good === "string" && typeof props.bad === "string", "C-24 sentiment labels must be strings");
    runtime.assert(!props.good || props.good.trim(), "C-24 good label cannot contain only whitespace");
    runtime.assert(!props.bad || props.bad.trim(), "C-24 bad label cannot contain only whitespace");

    if (isRating(props.variant)) {
      runtime.assert(props.selected === "" && props.good === "" && props.bad === "", "C-24 rating variants do not accept sentiment-only values");
      runtime.assert(!props.prompt || props.readonly, "C-24 custom prompt is source-safe only for readonly display; interactive source feedback is generated from the committed value");
      if (!props.readonly) {
        var units = props.value / props.step;
        runtime.assert(Math.abs(units - Math.round(units)) < 0.000001, "C-24 interactive value must align with step");
      }
      if (props.variant === "星级评分") {
        runtime.assert(props.icon === "star" && props.color === "yellow", "C-24 星级评分 uses the default star and yellow source appearance");
      }
      if (props.variant === "自定义图标") {
        runtime.assert(props.icon !== "star" && props.color === "yellow", "C-24 自定义图标 requires favorite/thumb_up with the yellow source color");
      }
      if (props.variant === "自定义颜色") {
        runtime.assert(props.icon === "star" && props.color === "blue", "C-24 自定义颜色 requires the source blue color with star icons");
      }
      return;
    }

    runtime.assert(sentimentVariants.indexOf(props.variant) >= 0, "C-24 sentiment variant is unsupported");
    runtime.assert(props.value === 0 && props.step === 1 && props.prompt === "" && props.clearable && !props.readonly, "C-24 sentiment variants do not accept rating-only value, step, prompt, clearable or readonly changes");
    runtime.assert(props.icon === "star" && props.color === "yellow", "C-24 sentiment variants do not accept rating icon/color props");
  }

  function ratingSnapshot(root) {
    return { value: Number(root.dataset.value || 0) };
  }

  function sentimentSnapshot(root) {
    var selected = root.querySelector("[data-sentiment-value][aria-pressed='true']");
    return { selected: selected ? selected.dataset.sentimentValue : "" };
  }

  function sameSnapshot(left, right) {
    return left.value === right.value && left.selected === right.selected;
  }

  function sourceText(value) {
    var field = document.createElement("textarea");
    field.innerHTML = value;
    return field.value;
  }

  function normalizeRatingAria(root, props) {
    var value = Number(root.dataset.value || 0);
    var activeScore = value > 0 ? Math.ceil(value) : 1;
    root.querySelectorAll("[data-rating-value]").forEach(function (star) {
      var score = Number(star.dataset.ratingValue);
      var checked = value > 0 && score === Math.ceil(value);
      if (star.getAttribute("aria-checked") !== String(checked)) star.setAttribute("aria-checked", String(checked));
      star.tabIndex = props.readonly ? -1 : (score === activeScore ? 0 : -1);
    });
  }

  function bindProductionBridge(root, props) {
    var rating = root.matches("[data-rating]");
    if (rating) {
      var prompt = root.querySelector("[data-rating-prompt]");
      if (prompt) {
        prompt.id = runtime.uid("c24-rating-prompt");
        root.setAttribute("aria-describedby", prompt.id);
      }
      normalizeRatingAria(root, props);
    } else {
      root.setAttribute("role", "group");
      root.setAttribute("aria-label", "好评或差评");
    }
    root.dataset.variant = props.variant;

    var snapshot = rating ? ratingSnapshot : sentimentSnapshot;
    var previous = snapshot(root);
    var scheduled = false;
    function flush() {
      scheduled = false;
      if (rating) normalizeRatingAria(root, props);
      var next = snapshot(root);
      if (!sameSnapshot(previous, next)) {
        if (rating) runtime.emit(root, "b2b:rating-change", {
          variant: props.variant,
          value: next.value,
          step: props.step
        });
        else runtime.emit(root, "b2b:sentiment-change", {
          variant: props.variant,
          selected: next.selected
        });
        previous = next;
      }
    }
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      global.queueMicrotask(flush);
    });
    observer.observe(root, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-value", "aria-pressed", "aria-checked", "class"]
    });
    return function cleanup() { observer.disconnect(); };
  }

  function validateRating(root, props) {
    var errors = [];
    var stars = Array.from(root.querySelectorAll("[data-rating-value]"));
    var prompt = root.querySelector("[data-rating-prompt]");
    var value = Number(root.dataset.value || 0);
    if (!root.matches(".rating-spec[data-rating][role='radiogroup']")) errors.push("C-24 rating root must preserve canonical radiogroup anatomy");
    if (stars.length !== 5 || !root.querySelector(".rating-stars")) errors.push("C-24 rating must preserve five canonical star controls");
    if (!prompt || prompt.getAttribute("aria-live") !== "polite") errors.push("C-24 rating prompt live region is missing");
    if (prompt && root.getAttribute("aria-describedby") !== prompt.id) errors.push("C-24 rating prompt linkage mismatch");
    if (!Number.isFinite(value) || value < 0 || value > 5) errors.push("C-24 rating value is outside the canonical range");
    if (!props.readonly && Math.abs(value / props.step - Math.round(value / props.step)) >= 0.000001) errors.push("C-24 interactive rating value is not aligned to step");
    if (root.dataset.step !== String(props.step)) errors.push("C-24 rating step mismatch");
    if (root.dataset.clearable !== String(props.clearable)) errors.push("C-24 rating clearable mismatch");
    if (root.classList.contains("is-blue") !== (props.color === "blue")) errors.push("C-24 rating color mismatch");
    if (stars.some(function (star) {
      var glyphs = Array.from(star.querySelectorAll(".b2b-icon"));
      return glyphs.length !== 2 || glyphs.some(function (glyph) { return glyph.textContent.trim() !== props.icon; });
    })) errors.push("C-24 rating icon mismatch");
    if (props.readonly && stars.some(function (star) { return !star.disabled; })) errors.push("C-24 readonly rating controls must be disabled");
    if (!props.readonly && stars.filter(function (star) { return star.tabIndex === 0; }).length !== 1) errors.push("C-24 interactive rating must expose one roving tab stop");
    if (stars.filter(function (star) { return star.getAttribute("aria-checked") === "true"; }).length !== (value > 0 ? 1 : 0)) errors.push("C-24 rating checked semantics mismatch");
    return errors;
  }

  function validateSentiment(root, props) {
    var errors = [];
    var buttons = Array.from(root.querySelectorAll("[data-sentiment-value]"));
    var selected = buttons.filter(function (button) { return button.getAttribute("aria-pressed") === "true"; });
    if (!root.matches(".sentiment-spec[data-sentiment][role='group']")) errors.push("C-24 sentiment root must preserve canonical group anatomy");
    if (buttons.length !== 2 || !root.querySelector("[data-sentiment-value='good']") || !root.querySelector("[data-sentiment-value='bad']")) errors.push("C-24 sentiment good/bad anatomy is incomplete");
    if (root.classList.contains("is-small") !== (props.variant === "小型好评差评")) errors.push("C-24 sentiment size anatomy mismatch");
    if (selected.length > 1 || selected.length && selections.indexOf(selected[0].dataset.sentimentValue) < 0) errors.push("C-24 sentiment selected state mismatch");
    var good = root.querySelector("[data-sentiment-value='good'] span:last-child");
    var bad = root.querySelector("[data-sentiment-value='bad'] span:last-child");
    var expectedGood = sourceText(props.good) || (props.variant === "小型好评差评" ? "Helpful" : "Good");
    var expectedBad = sourceText(props.bad) || (props.variant === "小型好评差评" ? "Unhelpful" : "Bad");
    if (!good || good.textContent !== expectedGood || !bad || bad.textContent !== expectedBad) errors.push("C-24 sentiment label mismatch");
    return errors;
  }

  global.B2B.components.canonicalAdapter.define({
    id: "C-24",
    name: "rating",
    styles: ["C-24-rating/styles.css"],
    defaults: {
      variant: "星级评分",
      value: 0,
      step: 1,
      prompt: "",
      clearable: true,
      readonly: false,
      icon: "star",
      color: "yellow",
      selected: "",
      good: "",
      bad: ""
    },
    render: function render(props, H) {
      assertProps(props);
      if (isRating(props.variant)) return H.ratingSpec({
        value: props.value,
        step: props.step,
        prompt: props.prompt,
        clearable: props.clearable,
        readonly: props.readonly,
        icon: props.icon,
        color: props.color
      });
      return H.sentimentSpec({
        selected: props.selected,
        small: props.variant === "小型好评差评",
        good: props.good,
        bad: props.bad
      });
    },
    bind: bindProductionBridge,
    update: function update() {
      runtime.assert(false, "C-24 rating does not support update(); destroy and recreate the instance");
    },
    validate: function validate(root, props) {
      return isRating(props.variant) ? validateRating(root, props) : validateSentiment(root, props);
    }
  });
})(window);
