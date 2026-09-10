(function registerVisualizationRenderer(global) {
  "use strict";
  var runtime = global.B2B.components.runtime;
  var variants = [
    "basic-column", "grouped-column", "stacked-column", "percent-stacked-column",
    "basic-bar", "grouped-bar", "stacked-bar",
    "rose", "pie", "donut", "nested-donut",
    "basic-line", "smooth-line", "step-line",
    "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area",
    "radar", "sankey", "basic-funnel", "conversion-funnel",
    "liquid", "scatter", "histogram", "heatmap", "word-cloud", "column-line-combo", "metric"
  ];
  var states = ["default", "selected", "loading", "empty", "error", "partial-data", "disabled"];
  var axisTypes = ["basic-column","grouped-column","stacked-column","percent-stacked-column","basic-bar","grouped-bar","stacked-bar","basic-line","smooth-line","step-line","basic-area","smooth-area","step-area","stacked-area","percent-stacked-area","scatter","histogram","heatmap","column-line-combo"];
  var circularTypes = ["rose", "pie", "donut", "nested-donut"];
  var lineTypes = ["basic-line", "smooth-line", "step-line"];
  var areaTypes = ["basic-area", "smooth-area", "step-area"];
  var vchartTypes = variants.filter(function(type) { return type !== "metric"; });
  var dataKeys = ["label", "value", "series", "source", "target", "x", "y", "size", "xLabel", "yLabel", "mark", "category", "trend", "change", "description", "unit", "trendTone", "icon", "history"];
  function unique(values) { return values.filter(function (value, index) { return values.indexOf(value) === index; }); }
  function appearancePresetFor(type) {
    if (["rose", "pie", "donut", "nested-donut"].indexOf(type) >= 0) return "growAngle";
    if (["basic-line", "smooth-line", "step-line", "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area", "radar", "basic-funnel", "conversion-funnel"].indexOf(type) >= 0) return "clipIn";
    if (type === "sankey") return "growIn";
    if (type === "liquid") return "wave";
    if (type === "scatter" || type === "word-cloud") return "scaleIn";
    if (type === "heatmap") return "fadeIn";
    return "grow";
  }
  function matchesNativeMotion(type, spec, enabled) {
    if (!spec || spec.animation !== enabled) return false;
    if (!enabled) return true;
    if (type !== "column-line-combo") return Boolean(spec.animationAppear && spec.animationAppear.preset === appearancePresetFor(type));
    var bar = spec.series && spec.series[0], line = spec.series && spec.series[1];
    return !spec.animationAppear && Boolean(bar && !bar.animationAppear && bar.label && bar.label.visible === true && line && !line.animationAppear && line.label && line.label.visible === true && line.stack === false);
  }
  function surfaceRadius(root) {
    var value = Number.parseFloat(global.getComputedStyle(root).getPropertyValue("--b2b-radius-surface"));
    return Number.isFinite(value) && value >= 0 ? value : 0;
  }
  function polarRadiusFor(spec, radius) {
    var padding = spec.padding || [0, 0, 0, 0];
    return radius ? Math.min(1, radius / (Math.min(Math.max(1, spec.width - padding[1] - padding[3]), Math.max(1, spec.height - padding[0] - padding[2])) / 2)) : 0;
  }
  function matchesNativeRadius(type, spec, radius) {
    if (!spec) return false;
    if (type === "pie" || type === "donut") return spec.cornerRadius === polarRadiusFor(spec, radius);
    if (type === "rose") return Boolean(spec.rose && spec.rose.style && spec.rose.style.cornerRadius === polarRadiusFor(spec, radius));
    if (type === "nested-donut") return Boolean(spec.series && spec.series.length === 2 && spec.series.every(function (series) { return series.cornerRadius === polarRadiusFor(spec, radius); }));
    if (type === "sankey") return Boolean(spec.node && (!spec.node.style || spec.node.style.cornerRadius == null));
    if (["stacked-column", "percent-stacked-column", "stacked-bar"].indexOf(type) >= 0) return Boolean(spec.bar && spec.bar.style && spec.bar.style.cornerRadius === 0 && spec.stackCornerRadius === radius && spec.barGapInGroup === 0);
    if (["basic-column", "grouped-column", "basic-bar", "grouped-bar", "histogram"].indexOf(type) >= 0) return Boolean(spec.bar && spec.bar.style && spec.bar.style.cornerRadius === radius);
    if (type === "heatmap") return Boolean(spec.series && spec.series[0] && spec.series[0].cell && spec.series[0].cell.style && spec.series[0].cell.style.cornerRadius === radius);
    if (type === "column-line-combo") return Boolean(spec.series && spec.series[0] && spec.series[0].bar && spec.series[0].bar.style && spec.series[0].bar.style.cornerRadius === radius);
    return true;
  }
  function assertString(value, label, allowEmpty) { runtime.assert(typeof value === "string" && (allowEmpty || value.trim()), label + " must be a " + (allowEmpty ? "string" : "non-empty string")); }
  function matchesVChartTemplate(type, spec) {
    if (!spec || !spec.tooltip || spec.tooltip.visible !== true) return false;
    if (["basic-column", "grouped-column", "stacked-column", "percent-stacked-column"].indexOf(type) >= 0) {
      var groupedColumn = type === "grouped-column", stackedColumn = type === "stacked-column" || type === "percent-stacked-column";
      return spec.type === "bar" && spec.direction !== "horizontal" && (groupedColumn ? Array.isArray(spec.xField) && spec.xField[0] === "label" && spec.xField[1] === "series" : spec.xField === "label") && spec.yField === "value" && spec.seriesField === "series" && spec.stack === stackedColumn && spec.percent === (type === "percent-stacked-column") && spec.bar && spec.bar.style;
    }
    if (["basic-bar", "grouped-bar", "stacked-bar"].indexOf(type) >= 0) {
      var groupedBar = type === "grouped-bar";
      return spec.type === "bar" && spec.direction === "horizontal" && spec.xField === "value" && (groupedBar ? Array.isArray(spec.yField) && spec.yField[0] === "label" && spec.yField[1] === "series" : spec.yField === "label") && spec.seriesField === "series" && spec.stack === (type === "stacked-bar") && spec.percent === false && spec.bar && spec.bar.style;
    }
    if (type === "rose") return spec.type === "rose" && spec.categoryField === "label" && spec.valueField === "value" && spec.seriesField === "label" && spec.outerRadius === .88;
    if (type === "pie" || type === "donut") return spec.type === "pie" && spec.categoryField === "label" && spec.valueField === "value" && spec.outerRadius === .84 && (type !== "donut" || spec.innerRadius > 0 && spec.outerRadius > spec.innerRadius);
    if (type === "nested-donut") return spec.type === "common" && spec.series && spec.series.length === 2 && spec.series.every(function (series) { return series.type === "pie"; }) && spec.series[0].dataIndex === 0 && spec.series[1].dataIndex === 1;
    if (lineTypes.indexOf(type) >= 0) {
      var lineCurve = type === "smooth-line" ? "monotone" : type === "step-line" ? "stepAfter" : "linear";
      return spec.type === "line" && spec.xField === "label" && spec.yField === "value" && spec.seriesField === "series" && spec.line && spec.line.style && spec.line.style.curveType === lineCurve;
    }
    if (["basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area"].indexOf(type) >= 0) {
      var areaCurve = type === "smooth-area" ? "monotone" : type === "step-area" ? "stepAfter" : "linear";
      return spec.type === "area" && spec.xField === "label" && spec.yField === "value" && spec.seriesField === "series" && spec.stack === (type === "stacked-area" || type === "percent-stacked-area") && spec.percent === (type === "percent-stacked-area") && spec.area && spec.area.style && spec.area.style.curveType === areaCurve;
    }
    if (type === "radar") return spec.type === "radar" && spec.categoryField === "label" && spec.valueField === "value" && spec.seriesField === "series" && spec.outerRadius === .84 && spec.area && spec.area.visible === true;
    if (type === "sankey") return spec.type === "sankey" && spec.categoryField === "nodeName" && spec.sourceField === "source" && spec.targetField === "target" && spec.valueField === "value" && spec.label && spec.label.visible === true && spec.label.state && spec.label.state.blur && spec.nodeAlign === "justify" && spec.link && spec.link.style && spec.link.style.round === true && spec.link.style.fillOpacity == null && spec.link.state && spec.link.state.hover && spec.link.state.hover.fillOpacity === 1 && spec.link.state.blur && spec.link.state.blur.fillOpacity < 1 && spec.node && spec.node.style && spec.node.style.stroke && spec.node.state && spec.node.state.hover && spec.node.state.hover.stroke && spec.node.state.blur && spec.emphasis && spec.emphasis.enable === true && spec.emphasis.trigger === "click" && spec.emphasis.effect === "adjacency" && spec.animationState && spec.animationState.duration > 0 && spec.animationState.duration <= 120 && spec.data && spec.data[0] && spec.data[0].values && spec.data[0].values[0] && spec.data[0].values[0].links && spec.data[0].values[0].links.every(function (link) { return Number.isInteger(link.source) && Number.isInteger(link.target); });
    if (type === "basic-funnel" || type === "conversion-funnel") return spec.type === "funnel" && spec.categoryField === "label" && spec.valueField === "value" && spec.gap === 0 && spec.isCone === false && spec.isTransform === (type === "conversion-funnel");
    if (type === "liquid") return spec.type === "liquid" && spec.valueField === "value" && spec.indicator && spec.indicator.visible === true && spec.indicator.limitRatio === .4 && spec.indicator.title && spec.indicator.title.autoFit === false && spec.indicator.title.space === 4 && spec.indicator.title.style && spec.indicator.title.style.fontSize === 13 && spec.indicator.content && spec.indicator.content[0] && spec.indicator.content[0].style && spec.indicator.content[0].style.fontSize === 24 && spec.indicator.content[0].style.fontWeight === 600;
    if (type === "scatter") return spec.type === "scatter" && spec.xField === "x" && spec.yField === "y" && spec.sizeField === "size" && spec.seriesField === "series";
    if (type === "histogram") return spec.type === "histogram" && spec.xField === "x0" && spec.x2Field === "x1" && spec.yField === "frequency" && spec.seriesField === "series";
    if (type === "heatmap") {
      var heatmap = spec.series && spec.series[0];
      return spec.type === "common" && spec.series && spec.series.length === 1 && heatmap && heatmap.type === "heatmap" && heatmap.label && heatmap.label.visible === true && heatmap.label.position === "inside" && heatmap.label.smartInvert === true && heatmap.cell && heatmap.cell.style && heatmap.cell.style.fill && heatmap.cell.style.fill.scale === "color" && spec.legends && spec.legends.type === "color" && spec.legends.field === "value" && spec.axes && spec.axes.length === 2 && spec.axes.every(function (axis) { return axis.type === "band" && axis.bandPadding === 0 && axis.grid && axis.grid.visible === false && axis.domainLine && axis.domainLine.visible === false; });
    }
    if (type === "word-cloud") return spec.type === "wordCloud" && spec.nameField === "label" && spec.valueField === "value" && spec.seriesField === "label";
    return spec.type === "common" && spec.data && spec.data.length === 2 && spec.series && spec.series.length === 2 && spec.series[0].type === "bar" && spec.series[0].dataIndex === 0 && Array.isArray(spec.series[0].xField) && spec.series[0].xField[0] === "label" && spec.series[0].xField[1] === "series" && spec.series[1].type === "line" && spec.series[1].dataIndex === 1;
  }
  function assertProps(props) {
    runtime.assertEnum(props.variant, variants, "C-18 variant");
    runtime.assertEnum(props.state, states, "C-18 state");
    runtime.assertEnum(props.legend, ["auto", "show", "hide"], "C-18 legend");
    runtime.assertEnum(props.legendPosition, ["top", "bottom", "right"], "C-18 legendPosition");
    runtime.assertEnum(props.toolbar, ["hidden", "standard"], "C-18 toolbar");
    runtime.assertEnum(props.metricChart, ["none", "area"], "C-18 metricChart");
    runtime.assert(props.variant === "metric" || props.metricChart === "none", "C-18 metricChart is only configurable for metric");
    runtime.assertEnum(props.metricLayout, ["overview", "cards", "compact"], "C-18 metricLayout");
    runtime.assert(props.variant === "metric" || props.metricLayout === "overview", "C-18 metricLayout is only configurable for metric");
    runtime.assertEnum(props.heatmapPalette, ["blue", "orange"], "C-18 heatmapPalette");
    runtime.assert(props.variant === "heatmap" || props.heatmapPalette === "blue", "C-18 orange heatmapPalette is only valid for heatmap");
    runtime.assert(props.variant !== "metric" || props.legend !== "show", "C-18 metric has no legend");
    runtime.assertEnum(props.palette, ["categorical", "sequential"], "C-18 palette");
    runtime.assertEnum(props.axisTitles, ["show", "hide"], "C-18 axisTitles");
    assertString(props.title, "C-18 title", true);
    assertString(props.description, "C-18 description", true);
    assertString(props.xAxisTitle, "C-18 xAxisTitle", true);
    assertString(props.yAxisTitle, "C-18 yAxisTitle", true);
    assertString(props.totalLabel, "C-18 totalLabel", true);
    assertString(props.unit, "C-18 unit", true);
    runtime.assert(typeof props.showFrame === "boolean", "C-18 showFrame must be a boolean");
    runtime.assert(typeof props.showLabels === "boolean", "C-18 showLabels must be a boolean");
    runtime.assert(typeof props.showTotal === "boolean", "C-18 showTotal must be a boolean");
    runtime.assert(Array.isArray(props.data) && props.data.length > 0, "C-18 caller-owned data must be a non-empty array");
    props.data.forEach(function (item, index) {
      runtime.assert(item && typeof item === "object" && !Array.isArray(item), "C-18 data[" + index + "] must be an object");
      var unknown = Object.keys(item).filter(function (key) { return dataKeys.indexOf(key) < 0; });
      runtime.assert(!unknown.length, "C-18 data[" + index + "] received unsupported fields: " + unknown.join(", "));
      if (props.variant === "sankey") {
        assertString(item.source, "C-18 sankey data[" + index + "].source", false);
        assertString(item.target, "C-18 sankey data[" + index + "].target", false);
      } else if (props.variant === "scatter") {
        assertString(item.label, "C-18 scatter data[" + index + "].label", false);
        runtime.assert(Number.isFinite(Number(item.x)), "C-18 scatter data[" + index + "].x must be finite");
        runtime.assert(Number.isFinite(Number(item.y)), "C-18 scatter data[" + index + "].y must be finite");
        if (item.size !== undefined) runtime.assert(Number.isFinite(Number(item.size)) && Number(item.size) >= 0, "C-18 scatter size must be non-negative");
      } else if (props.variant === "heatmap") {
        assertString(item.xLabel, "C-18 heatmap data[" + index + "].xLabel", false);
        assertString(item.yLabel, "C-18 heatmap data[" + index + "].yLabel", false);
      } else {
        assertString(item.label, "C-18 data[" + index + "].label", false);
      }
      var metricFields = ["trend", "change", "description", "unit", "trendTone", "icon", "history"];
      if (props.variant === "metric") {
        if (props.metricChart === "area" || item.history !== undefined) {
          runtime.assert(Array.isArray(item.history) && item.history.length >= 2 && item.history.length <= 120, "C-18 metric history needs 2–120 ordered points");
          var historyLabels = [];
          item.history.forEach(function(point) {
            runtime.assert(point && typeof point === "object" && !Array.isArray(point) && Object.keys(point).every(function(key){return key === "label" || key === "value";}), "C-18 history point accepts only label/value");
            assertString(point.label, "C-18 history label", false);
            runtime.assert(typeof point.value === "number" && Number.isFinite(point.value), "C-18 history value must be a finite number");
            runtime.assert(historyLabels.indexOf(point.label) < 0, "C-18 history labels must be unique"); historyLabels.push(point.label);
          });
        }
        if (item.trendTone !== undefined) runtime.assertEnum(item.trendTone, ["positive", "negative", "neutral"], "C-18 metric trendTone");
        if (item.icon !== undefined) runtime.assertEnum(item.icon, ["", "visibility", "group", "ads_click", "shopping_bag", "trending_up", "timer", "task_alt", "payments"], "C-18 metric icon");
        if (item.trend !== undefined) runtime.assertEnum(item.trend, ["none", "up", "down", "flat"], "C-18 metric trend");
        ["change", "description", "unit"].forEach(function(key) { if (item[key] !== undefined) assertString(item[key], "C-18 metric " + key, true); });
      } else runtime.assert(metricFields.every(function(key) { return item[key] === undefined; }), "C-18 trend/change/description/unit data fields are only valid for metric");
      if (props.variant === "column-line-combo") runtime.assert(item.mark === "bar" || item.mark === "line", "C-18 combo data[" + index + "].mark must be bar or line");
      runtime.assert(Number.isFinite(Number(item.value)) && (props.variant === "metric" || Number(item.value) >= 0), "C-18 data[" + index + "].value must be a non-negative number");
      if (item.series !== undefined) assertString(item.series, "C-18 data[" + index + "].series", false);
    });
    var series = unique(props.data.map(function (item) { return item.series || "数值"; }));
    var labels = unique(props.data.map(function (item) { return item.label; }).filter(Boolean));
    if (lineTypes.indexOf(props.variant) >= 0) runtime.assert(series.length <= 5, "C-18 line charts support at most 5 series per official guidance");
    if (areaTypes.indexOf(props.variant) >= 0) runtime.assert(series.length <= 3, "C-18 basic area charts support at most 3 series per official guidance");
    if (props.variant === "radar") runtime.assert(labels.length >= 4, "C-18 radar requires at least 4 dimensions");
    if (circularTypes.indexOf(props.variant) >= 0) runtime.assert(labels.length < 9, "C-18 pie/rose/donut charts require fewer than 9 categories");
    if (props.variant === "nested-donut") runtime.assert(series.length >= 2, "C-18 nested-donut requires at least 2 parent series");
    if (props.variant === "basic-funnel" || props.variant === "conversion-funnel") runtime.assert(props.data.length <= 12, "C-18 funnel supports at most 12 ordered stages");
    runtime.assert(!props.showTotal || props.variant === "donut", "C-18 showTotal is only valid for donut");
    runtime.assert(!props.showLabels || circularTypes.indexOf(props.variant) >= 0, "C-18 showLabels is only valid for rose/pie/donut/nested-donut");
    runtime.assert(axisTypes.indexOf(props.variant) >= 0 || props.axisTitles === "hide" && !props.xAxisTitle && !props.yAxisTitle, "C-18 axisTitles is only configurable for axis-based charts");
  }
  global.B2B.components.canonicalAdapter.define({
    id: "C-18",
    name: "dataVisualization",
    styles: ["C-18-data-visualization/styles.css"],
    rawProps: true,
    defaults: {
      variant: "basic-column",
      title: "业务数据",
      description: "",
      data: [{ label: "A", value: 42 }, { label: "B", value: 68 }],
      state: "default",
      xAxisTitle: "分类",
      yAxisTitle: "数值",
      axisTitles: "show",
      legend: "auto",
      legendPosition: "bottom",
      toolbar: "standard",
      showFrame: true,
      showLabels: false,
      showTotal: false,
      totalLabel: "总和",
      unit: "",
      palette: "categorical",
      heatmapPalette: "blue",
      metricLayout: "overview",
      metricChart: "none"
    },
    render: function (props, H) {
      // canonical-adapter escapes strings before render; the metric factory owns
      // its own escaping. Undo exactly that one adapter pass, preserving literals.
      function adapterValue(value) {
        if (typeof value === "string") return value.replace(/&(amp|lt|gt|quot|#39);/g, function(entity) { return {"&amp;":"&", "&lt;":"<", "&gt;":">", "&quot;":'"', "&#39;":"'"}[entity]; });
        if (Array.isArray(value)) return value.map(adapterValue);
        if (value && typeof value === "object") { var result = {}; Object.keys(value).forEach(function(key) { result[key] = adapterValue(value[key]); }); return result; }
        return value;
      }
      if (props.variant === "metric") props = adapterValue(props);
      assertProps(props); return H.sourceDataVisualizationFromData(props);
    },
    bind: function (root, props) {
      var source = global.B2BDesignSource.componentFactories || global.B2BDesignSource.componentSpecimenHelpers;
      return source.bindDataVisualization(root, {
        props: props,
        emit: function (name, detail) { runtime.emit(root, name, detail); }
      });
    },
    update: "rerender",
    validate: function (root, props) {
      var errors = [];
      assertProps(props);
      if (!root.matches("figure.viz-spec.viz-c18[data-viz-spec]")) errors.push("C-18 canonical chart root mismatch");
      if (!root.querySelector(".c18-header") || !root.querySelector(".c18-heading")) errors.push("C-18 title/description anatomy missing");
      if (!root.querySelector("[data-chart-frame]")) errors.push("C-18 graphic frame anatomy missing");
      var usesVChart = vchartTypes.indexOf(props.variant) >= 0;
      if (props.variant === "metric" && root.querySelector(".c18-tooltip,[role=tooltip]")) errors.push("C-18 metric must not render a tooltip");
      if (!root.querySelector("[data-chart-mark]")) errors.push("C-18 mark anatomy missing");
      if (usesVChart) {
        var vchartHost = root.querySelector('[data-vchart][data-vchart-kind="' + props.variant + '"][data-vchart-version="2.1.6"]');
        if (!vchartHost || vchartHost.dataset.vchartReady !== "true" || vchartHost.dataset.vchartInstance !== "active") errors.push("C-18 " + props.variant + " VChart is not ready");
        if (!vchartHost || vchartHost.dataset.vchartRenderer !== "canvas" || !vchartHost.querySelector("canvas")) errors.push("C-18 " + props.variant + " VChart canvas missing");
        if (!vchartHost || !vchartHost.__b2bVChart || typeof vchartHost.__b2bVChart.release !== "function") errors.push("C-18 " + props.variant + " VChart instance missing");
        if (!vchartHost || vchartHost.querySelectorAll("[data-vchart-index][data-chart-mark]").length !== props.data.length) errors.push("C-18 " + props.variant + " accessible mark mapping mismatch");
        var funnelSpec = vchartHost && vchartHost.__b2bVChartSpec;
        if (!matchesVChartTemplate(props.variant, funnelSpec)) errors.push("C-18 " + props.variant + " native VChart template mismatch");
        var reducedMotion = Boolean(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
        var nativeAppear = !reducedMotion;
        if (!matchesNativeMotion(props.variant, funnelSpec, nativeAppear)) errors.push("C-18 " + props.variant + " native VChart motion policy mismatch");
        if (!funnelSpec || !matchesNativeRadius(props.variant, funnelSpec, surfaceRadius(root))) errors.push("C-18 " + props.variant + " native VChart radius token mismatch");
        if (!vchartHost || vchartHost.dataset.vchartPalette !== props.palette) errors.push("C-18 " + props.variant + " palette rebuild mismatch");
        if (funnelSpec) {
          var computed = global.getComputedStyle(root);
          var expectedPalette = props.palette === "sequential" ? (props.variant === "heatmap" ? ["--b2b-blue-50", "--b2b-blue-300", "--b2b-blue-600", "--b2b-blue-900"].map(function (token) { return computed.getPropertyValue(token).trim(); }) : [1,2,3,4,5].map(function (index) { return computed.getPropertyValue("--b2b-chart-funnel-" + index).trim(); }).concat([500,300,100].map(function (step) { return computed.getPropertyValue("--b2b-blue-" + step).trim(); }))) : [1,2,3,4,5,6,7,8].map(function (index) { return computed.getPropertyValue("--b2b-chart-" + index).trim(); });
          if (props.variant === "heatmap") expectedPalette = [1,2,3,4].map(function(step) { return computed.getPropertyValue("--c18-heat-" + props.heatmapPalette + "-" + step).trim(); });
          if (props.variant === "column-line-combo") expectedPalette = props.palette === "sequential" ? [expectedPalette[0], expectedPalette[3], expectedPalette[6]].concat(expectedPalette.slice(1, 3), expectedPalette.slice(4, 6), expectedPalette.slice(7)) : [expectedPalette[0], expectedPalette[1], expectedPalette[4]].concat(expectedPalette.slice(2, 4), expectedPalette.slice(5));
          var actualPalette = funnelSpec.color && funnelSpec.color.range || [];
          if (!actualPalette.length || actualPalette.some(function (color, index) { return color !== expectedPalette[index % expectedPalette.length]; })) errors.push("C-18 " + props.variant + " palette token range mismatch");
        }
        if (vchartHost && Math.abs(Number.parseFloat(global.getComputedStyle(vchartHost).borderTopLeftRadius) - surfaceRadius(root)) > .01) errors.push("C-18 " + props.variant + " VChart canvas radius surface mismatch");
        if (props.variant === "basic-funnel" || props.variant === "conversion-funnel") {
          if (!funnelSpec || funnelSpec.type !== "funnel" || funnelSpec.categoryField !== "label" || funnelSpec.valueField !== "value" || funnelSpec.gap !== 0 || funnelSpec.isCone !== false || funnelSpec.isTransform !== (props.variant === "conversion-funnel")) errors.push("C-18 " + props.variant + " VChart spec mismatch");
          if (!funnelSpec || !funnelSpec.outerLabel || !funnelSpec.outerLabel.line) errors.push("C-18 " + props.variant + " outer label source missing");
          if (props.variant === "basic-funnel" && (!funnelSpec.data || !funnelSpec.data[0] || !funnelSpec.data[0].fields || funnelSpec.data[0].fields.value.sortReverse !== true || funnelSpec.maxSize !== "92%" || funnelSpec.outerLabel.visible !== false)) errors.push("C-18 basic-funnel triangular template mismatch");
          if (props.variant === "conversion-funnel" && (!funnelSpec.transform || !funnelSpec.transformLabel || funnelSpec.transformLabel.visible !== true || funnelSpec.outerLabel.visible !== true || funnelSpec.outerLabel.position !== "right" || funnelSpec.outerLabel.alignLabel !== true || funnelSpec.outerLabel.spaceWidth !== 0 || funnelSpec.outerLabel.line.visible !== true || funnelSpec.outerLabel.line.minLength <= 0)) errors.push("C-18 conversion-funnel right connector template mismatch");
        }
        if (props.variant === "donut" && props.showTotal) {
          var primaryText = global.getComputedStyle(root).getPropertyValue("--b2b-color-text-primary").trim();
          if (!funnelSpec || !funnelSpec.indicator || funnelSpec.indicator.visible !== true || funnelSpec.indicator.limitRatio !== .4 || !funnelSpec.indicator.title || funnelSpec.indicator.title.autoFit !== false || funnelSpec.indicator.title.space !== 4 || !funnelSpec.indicator.title.style || funnelSpec.indicator.title.style.fill !== global.getComputedStyle(root).getPropertyValue("--b2b-color-text-secondary").trim() || !funnelSpec.indicator.content || !funnelSpec.indicator.content[0] || !funnelSpec.indicator.content[0].style || funnelSpec.indicator.content[0].style.fill !== primaryText || funnelSpec.indicator.content[0].style.fontSize !== 24 || funnelSpec.indicator.content[0].style.fontWeight !== 600) errors.push("C-18 donut native total indicator template mismatch");
        }
        if (props.variant === "liquid") {
          var liquidOnPrimaryText = global.getComputedStyle(root).getPropertyValue("--b2b-color-on-primary").trim();
          if (!funnelSpec || !funnelSpec.indicator || !funnelSpec.indicator.title || !funnelSpec.indicator.title.style || funnelSpec.indicator.title.style.fill !== liquidOnPrimaryText || !funnelSpec.indicator.content || !funnelSpec.indicator.content[0] || !funnelSpec.indicator.content[0].style || funnelSpec.indicator.content[0].style.fill !== liquidOnPrimaryText) errors.push("C-18 liquid native total indicator color mismatch");
        }
        if (root.querySelector(".c18-svg")) errors.push("C-18 " + props.variant + " retained legacy SVG drawing");
      } else if (root.querySelector(".c18-svg")) errors.push("C-18 retained a legacy SVG drawing");
      if (props.variant === "metric") {
        if (root.querySelector("[data-metric-layout]").dataset.metricLayout !== props.metricLayout) errors.push("C-18 metric layout mismatch");
        var areaHosts = root.querySelectorAll("[data-metric-area]");
        if (areaHosts.length !== (props.metricChart === "area" ? props.data.length : 0)) errors.push("C-18 metric area count mismatch");
        Array.prototype.forEach.call(areaHosts, function(host) {
          var spec = host.__c18MetricAreaSpec, history = props.data[Number(host.dataset.metricArea)].history;
          if (host.dataset.metricAreaReady !== "true" || !host.__c18MetricArea || host.querySelectorAll("canvas").length !== 1) errors.push("C-18 metric area is not ready");
          if (!spec || spec.type !== "area" || spec.xField !== "label" || spec.yField !== "value" || !spec.data[0].values.every(function(point,index){return history[index] && point.label === history[index].label && point.value === history[index].value;})) errors.push("C-18 metric area history mismatch");
        });
        var metricNodes = root.querySelectorAll(".c18-metric");
        if (metricNodes.length !== props.data.length) errors.push("C-18 metric value anatomy mismatch");
        props.data.forEach(function(item, index) {
          var node = metricNodes[index];
          if (!node || node.dataset.metricTrend !== (item.trend || "none")) { errors.push("C-18 metric trend mismatch"); return; }
          ["change", "description"].forEach(function(key) {
            var text = node.querySelector(key === "change" ? ".c18-metric-change-text" : ".c18-metric-description");
            if ((text ? text.textContent : "") !== (item[key] || "")) errors.push("C-18 metric " + key + " mismatch");
          });
          if (!item.change && node.querySelector(".c18-metric-change,.c18-metric-trend")) errors.push("C-18 hidden change retained badge or arrow");
          if (node.dataset.metricTone !== (item.trendTone || "neutral")) errors.push("C-18 metric tone mismatch");
          if (Boolean(node.querySelector(".c18-metric-icon")) !== Boolean(item.icon)) errors.push("C-18 metric icon mismatch");
          if (node.querySelector("small").textContent !== (item.unit === undefined ? props.unit : item.unit)) errors.push("C-18 metric unit mismatch");
        });
      }
      if (props.toolbar === "standard" && root.querySelectorAll("[data-viz-toolbar-action]").length !== 3) errors.push("C-18 standard toolbar anatomy mismatch");
      if (axisTypes.indexOf(props.variant) >= 0 && !usesVChart && !root.querySelector(".c18-ticks")) errors.push("C-18 axis/tick anatomy missing");
      if (axisTypes.indexOf(props.variant) >= 0 && !usesVChart && props.axisTitles === "show" && (!root.querySelector(".c18-x-axis-title") || !root.querySelector(".c18-y-axis-title"))) errors.push("C-18 visible axis title anatomy missing");
      if (!usesVChart && props.axisTitles === "hide" && root.querySelector(".c18-x-axis-title, .c18-y-axis-title")) errors.push("C-18 hidden axis titles remain in DOM");
      if (props.showLabels && !usesVChart && !root.querySelector(".c18-circular-label")) errors.push("C-18 circular labels missing");
      if (props.showTotal && !usesVChart && !root.querySelector(".c18-total")) errors.push("C-18 optional total missing");
      if (props.state === "selected" && !root.querySelector("[data-chart-mark].is-selected[aria-pressed=true]")) errors.push("C-18 selected state missing");
      if (props.state === "disabled" && root.querySelector("[data-chart-mark]:not([aria-disabled=true])")) errors.push("C-18 disabled mark ARIA missing");
      return errors;
    }
  });
})(window);
