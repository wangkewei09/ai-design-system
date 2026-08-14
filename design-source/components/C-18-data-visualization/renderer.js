(function registerVisualizationRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = ["comparison-bar", "trend-line", "composition-donut", "distribution-scatter", "relationship-flow", "funnel", "map"];
  var states = ["default", "selected", "loading", "empty", "error", "partial-data", "disabled"];
  var dataKeys = ["label", "value", "series", "source", "target", "level"];
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-18 variant");
    runtime.assertEnum(props.state, states, "C-18 state");
    runtime.assert(typeof props.title === "string" && props.title.trim(), "C-18 title cannot be empty");
    runtime.assert(typeof props.description === "string", "C-18 description must be a string");
    runtime.assert(Array.isArray(props.data) && props.data.length > 0, "C-18 caller-owned data must be a non-empty array");
    props.data.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), "C-18 data[" + index + "] must be an object");
      var unknown = Object.keys(item).filter(function (key) { return dataKeys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, "C-18 data[" + index + "] received unsupported fields: " + unknown.join(", "));
      if (props.variant === "relationship-flow") runtime.assert(typeof item.source === "string" && item.source.trim() && typeof item.target === "string" && item.target.trim(), "C-18 relationship-flow requires source and target strings");
      else runtime.assert(typeof item.label === "string" && item.label.trim(), "C-18 data[" + index + "] label is required");
      runtime.assert(Number.isFinite(Number(item.value)) && Number(item.value) >= 0, "C-18 data[" + index + "] value must be a non-negative number");
      if (props.variant === "map" && item.level !== undefined) runtime.assert(Number.isInteger(item.level) && item.level >= 1 && item.level <= 5, "C-18 map level must be 1–5");
    });
  }
  function selected(root) { return root.querySelector("[data-chart-mark].is-selected"); }
  global.B2B.components.canonicalAdapter.define({
    id: "C-18", name: "dataVisualization", styles: ["C-18-data-visualization/styles.css"], rawProps: true,
    defaults: { variant: "comparison-bar", title: "业务数据", description: "", data: [{ label: "A", value: 42 }, { label: "B", value: 68 }], state: "default" },
    render: function (props, H) { assertProps(props); return H.sourceDataVisualizationFromData(props); },
    bind: function (root, props) {
      function activate(target, source) {
        if (!target || props.state === "disabled") return;
        root.querySelectorAll("[data-chart-mark].is-selected").forEach(function (mark) { mark.classList.remove("is-selected"); });
        target.classList.add("is-selected");
        runtime.emit(root, "b2b:visualization-mark-select", { variant: props.variant, label: target.getAttribute("aria-label"), series: target.dataset.series || null, source: source });
      }
      function click(event) { activate(event.target.closest("[data-chart-mark]"), "pointer"); }
      function keydown(event) {
        var mark = event.target.closest("[data-chart-mark]");
        if (mark && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); activate(mark, "keyboard"); }
        var legend = event.target.closest("[data-chart-legend]");
        if (legend && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); legend.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
      }
      function legendClick(event) { var legend = event.target.closest("[data-chart-legend]"); if (legend) runtime.emit(root, "b2b:visualization-legend-toggle", { series: legend.dataset.chartLegend, visible: legend.getAttribute("aria-pressed") !== "false" }); }
      root.addEventListener("click", click); root.addEventListener("click", legendClick); root.addEventListener("keydown", keydown);
      return function () { root.removeEventListener("click", click); root.removeEventListener("click", legendClick); root.removeEventListener("keydown", keydown); };
    },
    update: "rerender",
    validate: function (root, props) {
      var errors = []; assertProps(props);
      if (!root.matches("figure.viz-spec.is-reference[data-viz-spec]")) errors.push("C-18 canonical chart root mismatch");
      if (!root.querySelector(".viz-tooltip[role=tooltip]")) errors.push("C-18 tooltip anatomy missing");
      if (["comparison-bar", "trend-line", "composition-donut", "distribution-scatter", "funnel", "map"].indexOf(props.variant) >= 0 && !root.querySelector("[data-chart-mark]")) errors.push("C-18 mark anatomy missing");
      if (props.state === "selected" && !selected(root)) { var mark = root.querySelector("[data-chart-mark]"); if (mark) mark.classList.add("is-selected"); }
      return errors;
    }
  });
})(window);
