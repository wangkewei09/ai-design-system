(function registerDataVisualizationSource() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentFactories || D.componentSpecimenHelpers;
  if (!H) throw new Error("C-18 source requires components/shared/specimen-runtime.js");

  var months = ["2023–01", "2023–02", "2023–03", "2023–04", "2023–05", "2023–06", "2023–07"];
  var monthX = [118, 206, 294, 382, 470, 558, 646];
  var lineValuesA = [205, 260, 410, 312, 390, 309, 316];
  var lineValuesB = [276, 344, 343, 442, 363, 345, 278];

  function y500(value) { return 318 - value / 500 * 270; }
  function points(values, xs) {
    return values.map(function (value, index) { return (xs || monthX)[index] + "," + y500(value); }).join(" ");
  }
  function circles(values, className, xs) {
    return values.map(function (value, index) {
      return '<circle class="viz-dot ' + className + '" data-chart-mark tabindex="0" role="button" aria-label="' + months[index] + '，' + value + '" cx="' + (xs || monthX)[index] + '" cy="' + y500(value) + '" r="5"></circle>';
    }).join("");
  }
  function monthLabels() {
    return months.map(function (label, index) { return '<text class="viz-axis-text" x="' + monthX[index] + '" y="344" text-anchor="middle">' + label + "</text>"; }).join("");
  }
  function axes(options) {
    var opts = options || {};
    var max = opts.max || 500;
    var percent = opts.percent === true;
    var vertical = opts.vertical !== false;
    var horizontal = opts.horizontal !== false;
    var output = '<g class="viz-grid">';
    [48,102,156,210,264,318].forEach(function (y, index) {
      if (horizontal) output += '<line x1="78" x2="682" y1="' + y + '" y2="' + y + '"></line>';
      var value = Math.round(max - index * max / 5);
      output += '<text class="viz-axis-text" x="64" y="' + (y + 4) + '" text-anchor="end">' + value + (percent ? "%" : "") + "</text>";
    });
    if (vertical) monthX.forEach(function (x) { output += '<line class="is-vertical" x1="' + x + '" x2="' + x + '" y1="48" y2="318"></line>'; });
    output += '<line class="viz-baseline" x1="78" x2="682" y1="318" y2="318"></line></g>';
    return output;
  }
  function legend(items, y) {
    var legendY = y || 370;
    var gap = 28;
    var widths = items.map(function (item) {
      var textWidth = Array.from(item[0]).reduce(function (width, character) {
        return width + (/^[\x00-\xff]$/.test(character) ? 7.2 : 12);
      }, 0);
      return 12 + 8 + textWidth;
    });
    var totalWidth = widths.reduce(function (sum, width) { return sum + width; }, 0) + Math.max(0, items.length - 1) * gap;
    var cursor = 360 - totalWidth / 2;
    return '<g class="viz-svg-legend" aria-label="图例">' + items.map(function (item, index) {
      var x = cursor;
      var marker = item[2] === "line"
        ? '<line class="viz-legend-line" x1="0" x2="12" y1="0" y2="0"></line>'
        : '<rect class="viz-legend-swatch" x="0" y="-6" width="12" height="12" rx="2"></rect>';
      cursor += widths[index] + gap;
      return '<g class="viz-legend-item is-series-' + item[1] + '" data-chart-legend="' + item[1] + '" tabindex="0" role="button" aria-pressed="true" aria-label="切换' + item[0] + '" transform="translate(' + x + " " + legendY + ')">' + marker + '<text x="20" y="0" textLength="' + (widths[index] - 20) + '" lengthAdjust="spacingAndGlyphs">' + item[0] + "</text></g>";
    }).join("") + "</g>";
  }
  function callout(points, textX, textY, label, series, anchor) {
    return '<g class="viz-callout is-series-' + series + '"><polyline points="' + points + '"></polyline><text x="' + textX + '" y="' + textY + '" text-anchor="' + (anchor || "start") + '">' + label + "</text></g>";
  }
  function svg(content, label, className, viewBox) {
    return '<svg class="viz-reference-svg ' + (className || "") + '" viewBox="' + (viewBox || "0 0 720 400") + '" role="img" aria-label="' + label + '">' + content + "</svg>";
  }
  function lineChart(doubleSeries, smooth) {
    if (smooth) {
      return svg(axes() + monthLabels() + '<path class="viz-line-stroke chart-1" d="M118 285 C150 148 174 154 206 102 S260 266 294 156 S350 70 382 216 S438 134 470 126 S520 224 558 156 S618 264 646 82"></path><path class="viz-line-stroke chart-3" d="M118 156 C154 92 178 102 206 126 S260 132 294 144 S338 280 382 172 S438 116 470 146 S520 190 558 118 S608 270 646 62"></path>' + legend([["图例一", "chart-1"], ["图例二", "chart-3"]]), "平滑折线图");
    }
    var pathA = smooth
      ? '<path class="viz-line-stroke chart-1" d="M118 285 C150 148 174 154 206 102 S260 266 294 156 S350 70 382 216 S438 134 470 126 S520 224 558 156 S618 264 646 82"></path>'
      : '<polyline class="viz-line-stroke chart-1" points="' + points(lineValuesA) + '"></polyline>';
    var second = doubleSeries ? '<polyline class="viz-line-stroke chart-2" points="' + points(lineValuesB) + '"></polyline>' + circles(lineValuesB, "chart-2") : "";
    return svg(axes() + monthLabels() + pathA + circles(lineValuesA, "chart-1") + second + (doubleSeries ? legend([["图例一", "chart-1"], ["图例二", "chart-2"]]) : ""), smooth ? "平滑折线图" : doubleSeries ? "双折线图" : "基础折线图");
  }
  function stepLine() {
    var d = "M118 " + y500(205) + " H206 V" + y500(260) + " H294 V" + y500(410) + " H382 V" + y500(312) + " H470 V" + y500(390) + " H558 V" + y500(309) + " H602 V" + y500(316) + " H646";
    return svg(axes() + monthLabels() + '<path class="viz-line-stroke chart-1" d="' + d + '"></path>' + circles(lineValuesA, "chart-1") + legend([["图例一", "chart-1"], ["图例二", "chart-3"]]), "阶梯折线图");
  }
  function barChart(type) {
    var a = [130,205,360,410,308,155,102];
    var b = [155,310,360,465,260,155,102];
    var c = [102,205,205,410,205,102,52];
    var bars = "";
    if (type === "bar") {
      bars = a.map(function (value, index) { return '<rect class="chart-1" data-chart-mark tabindex="0" role="button" aria-label="' + months[index] + '，' + value + '" x="' + (monthX[index] - 27) + '" y="' + y500(value) + '" width="54" height="' + (318 - y500(value)) + '" rx="3"></rect>'; }).join("");
    } else if (type === "grouped-bar") {
      bars = monthX.map(function (x, index) { return '<rect class="chart-1" x="' + (x - 29) + '" y="' + y500(a[index]) + '" width="18" height="' + (318 - y500(a[index])) + '" rx="2"></rect><rect class="chart-2" x="' + (x - 8) + '" y="' + y500(b[index]) + '" width="18" height="' + (318 - y500(b[index])) + '" rx="2"></rect><rect class="chart-3" x="' + (x + 13) + '" y="' + y500(c[index]) + '" width="18" height="' + (318 - y500(c[index])) + '" rx="2"></rect>'; }).join("");
    } else {
      var segments = type === "percent-stacked" ? [[39,32,29],[36,25,39],[30,39,31],[45,26,29],[52,28,20],[59,16,25],[41,24,35]] : [[45,25,57],[82,40,83],[170,72,118],[222,68,122],[134,64,112],[58,30,68],[30,25,47]];
      bars = monthX.map(function (x, index) {
        var values = segments[index];
        var total = type === "percent-stacked" ? 100 : values[0] + values[1] + values[2];
        var scale = type === "percent-stacked" ? 270 / 100 : 270 / 500;
        var h1 = values[0] * scale, h2 = values[1] * scale, h3 = values[2] * scale;
        var y = 318 - total * scale;
        return '<rect class="chart-1" x="' + (x - 27) + '" y="' + (318 - h1) + '" width="54" height="' + h1 + '"></rect><rect class="chart-2" x="' + (x - 27) + '" y="' + (318 - h1 - h2) + '" width="54" height="' + h2 + '"></rect><rect class="chart-3" x="' + (x - 27) + '" y="' + y + '" width="54" height="' + h3 + '" rx="3"></rect>';
      }).join("");
    }
    var percent = type === "percent-stacked";
    var items = type === "bar" ? [] : [["图例一", "chart-1"], ["图例二", "chart-2"], ["图例三", "chart-3"]];
    return svg(axes({max: percent ? 100 : 500, percent: percent}) + monthLabels() + bars + (items.length ? legend(items) : ""), ({bar: "基础柱状图", "grouped-bar": "分组柱状图", "stacked-bar": "堆叠柱状图", "percent-stacked": "百分比堆叠柱状图"})[type]);
  }
  function horizontalBar() {
    var labels = ["分类一", "分类二", "分类三", "分类四", "分类五", "分类六", "分类七"];
    var values = [490,560,420,280,210,280,175];
    var rows = labels.map(function (label, index) {
      var y = 55 + index * 41;
      return '<text class="viz-axis-text is-category" x="105" y="' + (y + 5) + '" text-anchor="end">' + label + '</text><line class="viz-grid-line is-horizontal-row" x1="120" x2="680" y1="' + y + '" y2="' + y + '"></line><rect class="chart-1" x="120" y="' + (y - 12) + '" width="' + values[index] + '" height="24" rx="2"></rect>';
    }).join("");
    return svg('<g class="viz-grid">' + [120,232,344,456,568,680].map(function (x) { return '<line x1="' + x + '" x2="' + x + '" y1="30" y2="326"></line>'; }).join("") + '</g><line class="viz-baseline" x1="120" x2="120" y1="30" y2="326"></line>' + rows, "横向条形图");
  }
  function pieChart(type) {
    if (type === "pie") {
      return svg('<g transform="translate(360 300)"><path class="chart-1" d="M0 0 L0 -200 A200 200 0 0 1 61.8 190.2 Z"></path><path class="chart-2" d="M0 0 L61.8 190.2 A200 200 0 0 1 -190.2 61.8 Z"></path><path class="chart-3" d="M0 0 L-190.2 61.8 A200 200 0 0 1 -145.8 -136.9 Z"></path><path class="chart-4" d="M0 0 L-145.8 -136.9 A200 200 0 0 1 0 -200 Z"></path></g><g class="viz-callouts">' +
        callout("558,269 574,264 598,264", 608, 264, "Label", "chart-1") +
        callout("269,478 258,498 234,498", 224, 498, "Label", "chart-2", "end") +
        callout("165,256 148,250 124,250", 114, 250, "Label", "chart-3", "end") +
        callout("281,116 274,96 250,96", 240, 96, "Label", "chart-4", "end") +
        '</g>' + legend([["图例一", "chart-1"], ["图例二", "chart-2"], ["图例三", "chart-3"], ["图例四", "chart-4"]], 590), "饼图", "is-circular", "0 0 720 640");
    }
    if (type === "nested-donut") {
      return svg('<g transform="translate(360 300) rotate(-90)"><circle class="viz-ring nested-1" r="157" stroke-dasharray="197.29 789.17"></circle><circle class="viz-ring nested-2" r="157" stroke-dasharray="197.29 789.17" stroke-dashoffset="-197.29"></circle><circle class="viz-ring nested-3" r="157" stroke-dasharray="78.92 907.54" stroke-dashoffset="-394.58"></circle><circle class="viz-ring nested-4" r="157" stroke-dasharray="98.65 887.81" stroke-dashoffset="-473.50"></circle><circle class="viz-ring nested-5" r="157" stroke-dasharray="88.78 897.68" stroke-dashoffset="-572.15"></circle><circle class="viz-ring nested-6" r="157" stroke-dasharray="118.38 868.08" stroke-dashoffset="-660.93"></circle><circle class="viz-ring nested-7" r="157" stroke-dasharray="88.78 897.68" stroke-dashoffset="-779.31"></circle><circle class="viz-ring nested-8" r="157" stroke-dasharray="118.38 868.08" stroke-dashoffset="-868.09"></circle></g><g class="viz-inner-pie"><path class="chart-1" d="M360 300 L360 168 A132 132 0 0 1 437.6 406.8 Z"></path><path class="chart-2" d="M360 300 L437.6 406.8 A132 132 0 0 1 234.5 340.8 Z"></path><path class="chart-3" d="M360 300 L234.5 340.8 A132 132 0 0 1 360 168 Z"></path></g><g class="viz-inner-labels"><text x="405" y="280">0–29</text><text x="338" y="370">20–49</text><text x="274" y="275">50 and over</text></g><g class="viz-callouts is-nested">' +
        callout("462,159 473,143 497,143", 507, 143, "0–9", "nested-1") +
        callout("525,354 540,365 564,365", 574, 365, "10–19", "nested-2") +
        callout("424,462 432,480 456,480", 466, 480, "20–29", "nested-3") +
        callout("327,471 320,490 296,490", 286, 490, "30–39", "nested-4", "end") +
        callout("237,423 222,438 198,438", 188, 438, "40–49", "nested-5", "end") +
        callout("187,322 168,322 144,322", 134, 322, "50–59", "nested-6", "end") +
        callout("210,211 195,196 171,196", 161, 196, "60–69", "nested-7", "end") +
        callout("296,138 290,120 266,120", 256, 120, "70 and over", "nested-8", "end") +
        '</g>', "嵌套环图", "is-circular is-nested", "0 0 720 640");
    }
    return svg('<g transform="translate(360 290) rotate(-90)"><circle class="viz-ring viz-donut-ring chart-4" r="194"></circle><circle class="viz-ring viz-donut-ring chart-1" r="194" stroke-dasharray="548.52 670.42"></circle><circle class="viz-ring viz-donut-ring chart-2" r="194" stroke-dasharray="304.73 914.21" stroke-dashoffset="-548.52"></circle><circle class="viz-ring viz-donut-ring chart-3" r="194" stroke-dasharray="207.22 1011.72" stroke-dashoffset="-853.25"></circle></g><g class="viz-ring-separators" transform="translate(360 290)"><line class="viz-ring-separator" x1="0" y1="-174" x2="0" y2="-214"></line><line class="viz-ring-separator" x1="53.8" y1="165.5" x2="66.1" y2="203.5"></line><line class="viz-ring-separator" x1="-165.5" y1="53.8" x2="-203.5" y2="66.1"></line><line class="viz-ring-separator" x1="-126.9" y1="-119.2" x2="-156" y2="-146.5"></line></g><text class="viz-center-kicker" x="360" y="281" text-anchor="middle">预算总额</text><text class="viz-center-value" x="360" y="320" text-anchor="middle">2,500.90</text><g class="viz-callouts">' +
      callout("571,257 586,252 610,252", 620, 252, "Label", "chart-1") +
      callout("269,481 258,500 234,500", 224, 500, "Label", "chart-2", "end") +
      callout("152,244 136,238 112,238", 102, 238, "Label", "chart-3", "end") +
      callout("275,95 268,76 244,76", 234, 76, "Label", "chart-4", "end") +
      '</g>' + legend([["图例一", "chart-1"], ["图例二", "chart-2"], ["图例三", "chart-3"], ["图例四", "chart-4"]], 580), "环图", "is-circular", "0 0 720 640");
  }
  function funnelChart(segmented) {
    var shapes = segmented
      ? '<rect class="funnel-1" x="110" y="40" width="500" height="70" rx="5"></rect><polygon class="viz-funnel-bridge" points="120,110 600,110 485,140 235,140"></polygon><rect class="funnel-2" x="235" y="140" width="250" height="65" rx="5"></rect><polygon class="viz-funnel-bridge" points="245,205 475,205 460,235 260,235"></polygon><rect class="funnel-3" x="260" y="235" width="200" height="65" rx="5"></rect><polygon class="viz-funnel-bridge" points="270,300 450,300 410,330 310,330"></polygon><rect class="funnel-4" x="310" y="330" width="100" height="65" rx="5"></rect><polygon class="viz-funnel-bridge" points="320,395 400,395 385,425 335,425"></polygon><rect class="funnel-5" x="335" y="425" width="50" height="50" rx="5"></rect><g class="viz-funnel-rates"><text x="360" y="132" text-anchor="middle">50%</text><text x="360" y="227" text-anchor="middle">80%</text><text x="360" y="322" text-anchor="middle">50%</text><text x="360" y="417" text-anchor="middle">50%</text></g>'
      : '<polygon class="funnel-1" points="110,40 610,40 560,130 160,130"></polygon><polygon class="funnel-2" points="160,130 560,130 460,220 260,220"></polygon><polygon class="funnel-3" points="260,220 460,220 410,310 310,310"></polygon><polygon class="funnel-4" points="310,310 410,310 385,400 335,400"></polygon><rect class="funnel-5" x="335" y="400" width="50" height="70"></rect>';
    var labels = segmented ? [["第一阶段",500,80,75,110],["第二阶段",250,175,170,235],["第三阶段",200,270,265,260],["第四阶段",100,365,360,310],["最终阶段",50,455,450,335]] : [["第一阶段",200,95,85,110],["第二阶段",200,185,175,160],["第三阶段",200,275,265,260],["第四阶段",200,365,355,310],["最终阶段",35,445,435,335]];
    var text = labels.map(function (item, index) { return '<text class="viz-funnel-stage" x="90" y="' + item[2] + '" text-anchor="end">' + item[0] + '</text><line class="viz-funnel-leader" x1="100" x2="' + item[4] + '" y1="' + item[3] + '" y2="' + item[3] + '"></line><text class="viz-funnel-value' + (index >= 3 ? " is-dark" : "") + '" x="360" y="' + item[2] + '" text-anchor="middle">' + item[1] + "</text>"; }).join("");
    return svg(shapes + text + legend([["第一阶段", "funnel-1"], ["第二阶段", "funnel-2"], ["第三阶段", "funnel-3"], ["第四阶段", "funnel-4"], ["最终阶段", "funnel-5"]], 515), segmented ? "分段漏斗图" : "连续漏斗图", "is-funnel", "0 0 720 540");
  }
  function scatterChart() {
    var values = [[115,250],[150,82],[186,270],[220,236],[252,125],[284,215],[316,62],[348,96],[382,182],[414,60],[446,214],[478,250],[510,125],[542,200],[574,250],[606,116],[638,276]];
    return svg(axes({max:100, vertical:false}) + values.map(function (point, index) { return '<circle class="chart-1 is-soft" data-chart-mark tabindex="0" cx="' + point[0] + '" cy="' + point[1] + '" r="8" aria-label="散点 ' + (index + 1) + '"></circle>'; }).join("") + '<g class="viz-scatter-labels"><text x="110" y="344">20</text><text x="230" y="344">40</text><text x="350" y="344">60</text><text x="470" y="344">80</text><text x="590" y="344">100</text></g>', "散点图");
  }
  function radarChart() {
    var center = [360,200], maxValue = 35, outerRadius = 160;
    var radii = [5,10,15,20,25,30,35].map(function (value) { return value / maxValue * outerRadius; });
    function radarPoint(radius, index) {
      var angle = -Math.PI / 2 + index * Math.PI / 3;
      return [center[0] + Math.cos(angle) * radius, center[1] + Math.sin(angle) * radius];
    }
    function coordinate(point) { return point[0].toFixed(2) + "," + point[1].toFixed(2); }
    var grid = radii.map(function (radius) {
      return '<polygon class="viz-radar-grid" points="' + [0,1,2,3,4,5].map(function (index) { return coordinate(radarPoint(radius, index)); }).join(" ") + '"></polygon>';
    }).join("");
    var spokes = [0,1,2,3,4,5].map(function (index) {
      var end = radarPoint(outerRadius, index);
      return '<line class="viz-radar-grid" x1="' + center[0] + '" y1="' + center[1] + '" x2="' + end[0].toFixed(2) + '" y2="' + end[1].toFixed(2) + '"></line>';
    }).join("");
    function radarSeries(values, series, name) {
      var vertices = values.map(function (value, index) { return radarPoint(value / maxValue * outerRadius, index); });
      return '<polygon class="viz-radar-series ' + series + '" points="' + vertices.map(coordinate).join(" ") + '"></polygon><g class="viz-radar-dots">' + vertices.map(function (point, index) {
        return '<circle class="viz-dot ' + series + '" cx="' + point[0].toFixed(2) + '" cy="' + point[1].toFixed(2) + '" r="5" aria-label="' + name + '，类别' + ["一","二","三","四","五","六"][index] + " " + values[index] + '"></circle>';
      }).join("") + "</g>";
    }
    var scaleLabels = radii.map(function (radius, index) { return '<text x="360" y="' + (204 - radius).toFixed(2) + '" text-anchor="middle">' + ((index + 1) * 5) + '</text>'; }).join("");
    return svg(grid + spokes + '<g class="viz-radar-scale">' + scaleLabels + "</g>" + radarSeries([15,18,25,28,30,2], "chart-1", "图例一") + radarSeries([1,3,10,30,8,20], "chart-3", "图例二") + '<g class="viz-radar-labels"><text x="360" y="18" text-anchor="middle">类别一</text><text x="526" y="116">类别二</text><text x="526" y="300">类别三</text><text x="360" y="390" text-anchor="middle">类别四</text><text x="122" y="300">类别五</text><text x="122" y="116">类别六</text></g>', "雷达图");
  }
  function areaChart(smooth) {
    var d = smooth ? "M102 238 C145 208 174 225 212 220 S270 205 306 195 S365 220 404 170 S465 215 500 150 S565 225 606 270 S650 190 674 56 L674 318 L102 318 Z" : "M102 286 L154 202 L206 238 L258 132 L310 264 L362 258 L414 92 L466 202 L518 126 L570 274 L622 120 L674 174 L674 318 L102 318 Z";
    var line = smooth ? d.replace(" L674 318 L102 318 Z", "") : d.replace(" L674 318 L102 318 Z", "");
    return svg(axes({max:1000, vertical:false}) + '<path class="viz-area-fill chart-1" d="' + d + '"></path><path class="viz-area-line chart-1" d="' + line + '"></path><g class="viz-month-number-labels">' + [1,2,3,4,5,6,7,8,9,10,11,12].map(function (n,i) { return '<text x="' + (102+i*52) + '" y="344" text-anchor="middle">' + n + "</text>"; }).join("") + "</g>", smooth ? "平滑面积图" : "面积图");
  }
  function stackedArea() {
    var x=[104,172,240,308,376,444,512,580,648];
    var series = [
      {name:"China", cls:"chart-1", values:[3000,5000,7000,9000,12000,15000,10000,12000,10500]},
      {name:"USA", cls:"chart-2", values:[16000,18000,18500,17800,25000,27300,20500,35000,21500]},
      {name:"EU", cls:"chart-5", values:[20200,22000,22200,22300,29500,30700,25600,39500,27800]},
      {name:"Africa", cls:"chart-8", values:[24500,26000,27500,31500,33000,36200,39300,43600,46500]}
    ];
    function stackY(value) { return 318 - value / 50000 * 270; }
    function area(item, previous) {
      var values = item.values.map(stackY);
      var base = previous ? previous.values.map(stackY) : Array(values.length).fill(318);
      var top = values.map(function(y,i){return x[i]+","+y;}).join(" L");
      var bottom = base.map(function(y,i){var reverse=values.length-1-i; return x[reverse]+","+base[reverse];}).join(" L");
      var line = values.map(function(y,i){return x[i]+","+y;}).join(" ");
      var dots = values.map(function(y,i){return '<circle class="viz-dot '+item.cls+'" cx="'+x[i]+'" cy="'+y+'" r="4.5" aria-label="'+item.name+'，'+item.values[i]+'"></circle>';}).join("");
      return '<path class="viz-stack-area '+item.cls+'" d="M'+top+' L'+bottom+' Z"></path><polyline class="viz-stack-line '+item.cls+'" points="'+line+'"></polyline>'+dots;
    }
    var categoryLabels = [[104,"Nail polish"],[240,"Rouge"],[376,"Eyeshadows"],[512,"Foundation"],[648,"Mascara"]].map(function (item) { return '<text x="' + item[0] + '" y="344" text-anchor="middle">' + item[1] + '</text>'; }).join("");
    return svg(axes({max:50000, vertical:false}) + series.map(function(item,index){return area(item,index ? series[index-1] : null);}).join("") + '<g class="viz-category-labels">' + categoryLabels + '</g>' + legend([["China","chart-1"],["USA","chart-2"],["EU","chart-5"],["Africa","chart-8"]]), "堆叠面积图");
  }
  function comboChart() {
    var barsOne=[52,202,255,360,128,128,128];
    var barsTwo=[152,305,360,458,255,152,102];
    var lineOne=[0.42,0.52,0.81,0.63,0.78,0.62,0.64];
    var lineTwo=[0.56,0.68,0.68,0.87,0.72,0.68,0.56];
    var top=48, bottom=318, height=bottom-top;
    function comboY(value){return bottom-value/500*height;}
    function comboRightY(value){return bottom-value*height;}
    var grid='<g class="viz-grid">'+[0,1,2,3,4,5].map(function(index){var y=top+index*height/5;return '<line x1="78" x2="682" y1="'+y+'" y2="'+y+'"></line><text class="viz-axis-text" x="64" y="'+(y+4)+'" text-anchor="end">'+(500-index*100)+'</text>';}).join("")+monthX.map(function(x){return '<line class="is-vertical" x1="'+x+'" x2="'+x+'" y1="'+top+'" y2="'+bottom+'"></line>';}).join("")+'<line class="viz-baseline" x1="78" x2="682" y1="'+bottom+'" y2="'+bottom+'"></line></g>';
    var labels=months.map(function(label,index){return '<text class="viz-axis-text" x="'+monthX[index]+'" y="344" text-anchor="middle">'+label+'</text>';}).join("");
    var secondary='<g class="viz-secondary-axis">'+[0,1,2,3,4,5].map(function(index){var y=top+index*height/5;return '<text x="690" y="'+(y+4)+'">'+(1-index*.2).toFixed(index===5?0:1)+'</text>';}).join("")+'</g>';
    var bars=monthX.map(function(x,index){var y1=comboY(barsOne[index]),y2=comboY(barsTwo[index]);return '<rect class="chart-1" x="'+(x-30)+'" y="'+y1+'" width="28" height="'+(bottom-y1)+'" rx="2" aria-label="图例一，'+months[index]+'，'+barsOne[index]+'"></rect><rect class="chart-2" x="'+(x+2)+'" y="'+y2+'" width="28" height="'+(bottom-y2)+'" rx="2" aria-label="图例二，'+months[index]+'，'+barsTwo[index]+'"></rect>';}).join("");
    function lineSeries(values,cls,name){var linePoints=values.map(function(value,index){return monthX[index]+','+comboRightY(value);}).join(' ');var dots=values.map(function(value,index){return '<circle class="viz-dot '+cls+'" cx="'+monthX[index]+'" cy="'+comboRightY(value)+'" r="5" aria-label="'+name+'，'+months[index]+'，'+value.toFixed(2)+'"></circle>';}).join('');return '<polyline class="viz-line-stroke '+cls+'" points="'+linePoints+'"></polyline>'+dots;}
    return svg(grid+labels+secondary+bars+lineSeries(lineOne,"chart-3","图例三")+lineSeries(lineTwo,"chart-4","图例四")+legend([["图例一","chart-1"],["图例二","chart-2"],["图例三","chart-3","line"],["图例四","chart-4","line"]],370), "柱线混合图", "is-combo", "0 0 720 400");
  }
  function chartGraphic(type) {
    if (type === "line") return lineChart(false, false);
    if (type === "multi-line") return lineChart(true, false);
    if (type === "smooth-line") return lineChart(true, true);
    if (type === "step-line") return stepLine();
    if (["bar","grouped-bar","stacked-bar","percent-stacked"].indexOf(type) >= 0) return barChart(type);
    if (type === "horizontal-bar") return horizontalBar();
    if (["pie","donut","nested-donut"].indexOf(type) >= 0) return pieChart(type);
    if (type === "funnel") return funnelChart(false);
    if (type === "segmented-funnel") return funnelChart(true);
    if (type === "scatter") return scatterChart();
    if (type === "radar") return radarChart();
    if (type === "area") return areaChart(false);
    if (type === "smooth-area") return areaChart(true);
    if (type === "stacked-area") return stackedArea();
    return comboChart();
  }
  function enableChartMarks(graphic) {
    return graphic.replace(/<(rect|circle|path|polyline|polygon)\b([^>]*\bclass="[^"]*\b(?:chart-[1-8]|funnel-[1-5]|nested-[1-8])\b[^"]*"[^>]*)>/g, function (match, tag, attributes) {
      var seriesMatch = attributes.match(/\b(chart-[1-8]|funnel-[1-5]|nested-[1-8])\b/);
      if (!seriesMatch) return match;
      var additions = "";
      if (attributes.indexOf("data-chart-mark") < 0) additions += " data-chart-mark";
      if (attributes.indexOf("data-series=") < 0) additions += ' data-series="' + seriesMatch[1] + '"';
      if (attributes.indexOf("tabindex=") < 0) additions += ' tabindex="0"';
      if (attributes.indexOf("role=") < 0) additions += ' role="button"';
      if (attributes.indexOf("aria-label=") < 0) additions += ' aria-label="图表数据标记，' + seriesMatch[1] + '"';
      return "<" + tag + attributes + additions + ">";
    });
  }
  function callerGraphic(variant, data) {
    var items = data || [];
    var values = items.map(function (item) { return Math.max(0, Number(item.value) || 0); });
    var maximum = Math.max.apply(Math, values.concat([1]));
    function label(item, index) { return item.label || item.source || ("数据 " + (index + 1)); }
    function markAttributes(item, index) {
      return ' data-chart-mark data-series="chart-' + ((index % 4) + 1) + '" tabindex="0" role="button" aria-label="' + label(item, index) + '，' + (Number(item.value) || 0) + '"';
    }
    if (variant === "relationship-flow") {
      return '<div class="viz-flow" role="img" aria-label="关系流">' + items.map(function (item, index) {
        var source = item.source || label(item, index);
        var target = item.target || (items[index + 1] && label(items[index + 1], index + 1)) || "完成";
        return '<button type="button" class="chart-' + ((index % 4) + 1) + '"' + markAttributes(item, index) + '>' + source + " → " + target + "</button>";
      }).join("") + "</div>";
    }
    if (variant === "map") {
      return '<div class="viz-map" role="img" aria-label="区域分布">' + items.map(function (item, index) {
        return '<button type="button" class="is-level-' + Math.max(1, Math.min(5, Number(item.level) || Math.ceil((Number(item.value) || 0) / maximum * 5))) + '"' + markAttributes(item, index) + '>' + label(item, index) + "</button>";
      }).join("") + "</div>";
    }
    if (variant === "composition-donut") {
      var total = values.reduce(function (sum, value) { return sum + value; }, 0) || 1;
      var offset = 0;
      var rings = items.map(function (item, index) {
        var length = values[index] / total * 100;
        var ring = '<circle class="viz-ring chart-' + ((index % 4) + 1) + '" cx="180" cy="180" r="120" pathLength="100" fill="none" stroke-width="64" stroke-dasharray="' + length + ' ' + (100 - length) + '" stroke-dashoffset="-' + offset + '"' + markAttributes(item, index) + '></circle>';
        offset += length;
        return ring;
      }).join("");
      return svg('<g transform="rotate(-90 180 180)">' + rings + '</g><text class="viz-center-value" x="180" y="188" text-anchor="middle">' + total + "</text>", "构成环图", "is-circular", "0 0 360 360");
    }
    if (variant === "distribution-scatter") {
      return svg(axes({ max: maximum, vertical: false }) + items.map(function (item, index) {
        var x = 110 + index * (540 / Math.max(1, items.length - 1));
        var y = 318 - values[index] / maximum * 250;
        return '<circle class="chart-' + ((index % 4) + 1) + ' is-soft" cx="' + x + '" cy="' + y + '" r="8"' + markAttributes(item, index) + '></circle>';
      }).join(""), "分布散点图");
    }
    if (variant === "trend-line") {
      var xs = items.map(function (_, index) { return 105 + index * (550 / Math.max(1, items.length - 1)); });
      var coords = items.map(function (_, index) { return xs[index] + "," + (318 - values[index] / maximum * 250); }).join(" ");
      return svg(axes({ max: maximum, vertical: false }) + '<polyline class="viz-line-stroke chart-1" points="' + coords + '"></polyline>' + items.map(function (item, index) {
        return '<circle class="viz-dot chart-1" cx="' + xs[index] + '" cy="' + (318 - values[index] / maximum * 250) + '" r="5"' + markAttributes(item, index) + '></circle>';
      }).join(""), "趋势折线图");
    }
    if (variant === "funnel") {
      return svg(items.map(function (item, index) {
        var width = 520 * values[index] / maximum;
        return '<rect class="funnel-' + ((index % 5) + 1) + '" x="' + (360 - width / 2) + '" y="' + (35 + index * 82) + '" width="' + width + '" height="60" rx="4"' + markAttributes(item, index) + '></rect><text class="viz-funnel-value" x="360" y="' + (72 + index * 82) + '" text-anchor="middle">' + label(item, index) + " " + values[index] + "</text>";
      }).join(""), "转化漏斗", "is-funnel", "0 0 720 " + Math.max(200, 55 + items.length * 82));
    }
    return svg(axes({ max: maximum, vertical: false }) + items.map(function (item, index) {
      var width = Math.min(72, 520 / Math.max(1, items.length) - 8);
      var x = 95 + index * (570 / Math.max(1, items.length)) + 4;
      var height = values[index] / maximum * 250;
      return '<rect class="chart-' + ((index % 4) + 1) + '" x="' + x + '" y="' + (318 - height) + '" width="' + width + '" height="' + height + '" rx="3"' + markAttributes(item, index) + '></rect>';
    }).join(""), "对比柱状图");
  }
  function sourceDataVisualization(type, options) {
    var opts = options || {};
    var stateName = opts.state === "partial-data" ? "partial" : opts.state;
    var state = stateName && stateName !== "default" && stateName !== "selected" && stateName !== "disabled" ? '<div class="viz-state is-' + stateName + '">' + (stateName === "loading" ? '<span class="spinner"></span><strong>Loading</strong>' : H.icon(stateName === "error" ? "error" : stateName === "partial" ? "info" : "inbox") + '<strong>' + (stateName === "error" ? "加载失败" : stateName === "partial" ? "部分数据" : "暂无数据") + "</strong>") + "</div>" : "";
    var graphic = Array.isArray(opts.data) ? callerGraphic(opts.variant || type, opts.data) : enableChartMarks(chartGraphic(type));
    var title = opts.title ? '<figcaption><strong>' + opts.title + '</strong><small>' + (opts.description || "") + "</small></figcaption>" : "";
    return '<figure class="viz-spec is-reference is-' + (opts.variant || type) + (opts.state === "selected" ? " is-selected" : "") + (opts.state === "disabled" ? " is-disabled" : "") + '" data-viz-spec data-viz-variant="' + (opts.variant || type) + '">' + title + graphic + '<div class="viz-tooltip" role="tooltip" hidden><strong data-viz-tooltip-label></strong></div>' + state + "</figure>";
  }

  function sourceDataVisualizationFromData(options) {
    var opts = options || {};
    var typeMap = { "comparison-bar": "bar", "trend-line": "line", "composition-donut": "donut", "distribution-scatter": "scatter", "relationship-flow": "relationship-flow", funnel: "funnel", map: "map" };
    return sourceDataVisualization(typeMap[opts.variant] || opts.variant, opts);
  }

  H.sourceDataVisualization = sourceDataVisualization;
  H.sourceDataVisualizationFromData = sourceDataVisualizationFromData;
  H.dataVisualizationSourceTypes = Object.freeze([
    "line", "multi-line", "smooth-line", "step-line",
    "bar", "grouped-bar", "stacked-bar", "percent-stacked", "horizontal-bar",
    "pie", "donut", "nested-donut", "funnel", "segmented-funnel",
    "scatter", "radar", "area", "smooth-area", "stacked-area", "combo"
  ]);
  if (document.currentScript) document.currentScript.dataset.b2bLoaded = "true";
})(window);

/* Canonical caller-data source normalized for the 2026-08-31 C-18 rebuild.
 * The legacy sourceDataVisualization() factory above remains frozen evidence for
 * specimen screenshots. Production uses only sourceDataVisualizationFromData(). */
(function registerCanonicalDataVisualizationSource(global) {
  "use strict";
  var D = global.B2BDesignSource;
  var H = D.componentFactories || D.componentSpecimenHelpers;
  if (!H) throw new Error("C-18 canonical source requires components/shared/specimen-runtime.js");

  var canonicalTypes = [
    "basic-column", "grouped-column", "stacked-column", "percent-stacked-column",
    "basic-bar", "grouped-bar", "stacked-bar",
    "rose", "pie", "donut", "nested-donut",
    "basic-line", "smooth-line", "step-line",
    "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area",
    "radar", "sankey", "basic-funnel", "conversion-funnel",
    "liquid", "scatter", "histogram", "heatmap", "word-cloud", "column-line-combo"
  ];
  /* Chart variants use the pinned VChart runtime; metric uses semantic HTML.
   * The legacy SVG functions above remain frozen reference evidence only and
   * are not reachable from the caller-data canonical factory. */
  var vchartTypes = canonicalTypes.slice();
  canonicalTypes.push("metric");
  var legacyTypeMap = {
    "comparison-bar": "basic-column",
    "trend-line": "basic-line",
    "composition-donut": "donut",
    "distribution-scatter": "scatter",
    "relationship-flow": "sankey",
    "funnel": "basic-funnel",
    "map": "heatmap"
  };
  var circularTypes = ["rose", "pie", "donut", "nested-donut", "liquid"];
  var axisTypes = [
    "basic-column", "grouped-column", "stacked-column", "percent-stacked-column",
    "basic-bar", "grouped-bar", "stacked-bar", "basic-line", "smooth-line", "step-line",
    "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area",
    "scatter", "histogram", "heatmap", "column-line-combo"
  ];
  var sequentialTypes = ["basic-funnel", "conversion-funnel", "radar", "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area", "heatmap", "liquid"];

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>\"]/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[character];
    });
  }
  function number(value) { return Number.isFinite(Number(value)) ? Number(value) : 0; }
  function unique(values) { return values.filter(function (value, index) { return values.indexOf(value) === index; }); }
  function normalizedType(type) { return legacyTypeMap[type] || type; }
  function usesVChart(type) { return vchartTypes.indexOf(type) >= 0; }
  function itemLabel(item, index) { return String(item.label || item.category || item.xLabel || item.source || ("数据 " + (index + 1))); }
  function seriesName(item) { return String(item.series || "数值"); }
  function seriesList(data) { return unique(data.map(seriesName)); }
  function categoryList(data) { return unique(data.map(itemLabel)); }
  function seriesKey(series, allSeries) { return "s" + Math.max(0, allSeries.indexOf(series)); }
  function seriesClass(series, allSeries, palette) {
    var index = Math.max(0, allSeries.indexOf(series));
    return (palette === "sequential" ? "c18-sequential-" : palette === "diverging" ? "c18-diverging-" : "c18-series-") + (index % 8 + 1);
  }
  function valueFor(data, category, series) {
    var match = data.find(function (item, index) { return itemLabel(item, index) === category && seriesName(item) === series; });
    return match ? number(match.value) : null;
  }
  function maxValue(data) { return Math.max.apply(Math, data.map(function (item) { return Math.max(0, number(item.value)); }).concat([1])); }
  function mark(item, index, allSeries, unit, body, palette, extra) {
    var series = seriesName(item);
    var key = seriesKey(series, allSeries);
    var label = itemLabel(item, index);
    var value = item.value != null ? number(item.value) : number(item.y);
    return '<g class="c18-mark ' + seriesClass(series, allSeries, palette) + '" data-chart-mark data-series="' + key + '" data-label="' + esc(label) + '" data-value="' + esc(value + (unit || "")) + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(label + "，" + value + (unit || "")) + '"' + (extra || "") + '>' + body + "</g>";
  }
  function svg(body, label, className, viewBox) {
    return '<svg class="c18-svg ' + (className || "") + '" viewBox="' + (viewBox || "0 0 720 400") + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(label) + '">' + body + "</svg>";
  }
  function pathLine(points, mode) {
    if (!points.length) return "";
    if (mode === "step") return points.slice(1).reduce(function (path, point) { return path + " H" + point[0] + " V" + point[1]; }, "M" + points[0][0] + " " + points[0][1]);
    if (mode === "smooth") {
      return points.slice(1).reduce(function (path, point, index) {
        var previous = points[index];
        var middle = (previous[0] + point[0]) / 2;
        return path + " C" + middle + " " + previous[1] + " " + middle + " " + point[1] + " " + point[0] + " " + point[1];
      }, "M" + points[0][0] + " " + points[0][1]);
    }
    return points.map(function (point, index) { return (index ? "L" : "M") + point[0] + " " + point[1]; }).join(" ");
  }
  function polar(cx, cy, radius, angle) { var radians = (angle - 90) * Math.PI / 180; return [cx + radius * Math.cos(radians), cy + radius * Math.sin(radians)]; }
  function arcPath(cx, cy, radius, start, end, inner) {
    var outerStart = polar(cx, cy, radius, end);
    var outerEnd = polar(cx, cy, radius, start);
    var large = end - start <= 180 ? 0 : 1;
    if (!inner) return "M" + cx + " " + cy + " L" + outerStart[0] + " " + outerStart[1] + " A" + radius + " " + radius + " 0 " + large + " 0 " + outerEnd[0] + " " + outerEnd[1] + " Z";
    var innerEnd = polar(cx, cy, inner, end);
    var innerStart = polar(cx, cy, inner, start);
    return "M" + outerStart[0] + " " + outerStart[1] + " A" + radius + " " + radius + " 0 " + large + " 0 " + outerEnd[0] + " " + outerEnd[1] + " L" + innerStart[0] + " " + innerStart[1] + " A" + inner + " " + inner + " 0 " + large + " 1 " + innerEnd[0] + " " + innerEnd[1] + " Z";
  }
  function stackedColumnSegment(x, y, width, height, roundTop) {
    var radius = roundTop ? Math.max(0, Math.min(3, width / 2, height)) : 0;
    if (!radius) return '<path d="M' + x + " " + y + " H" + (x + width) + " V" + (y + height) + " H" + x + ' Z"></path>';
    return '<path d="M' + (x + radius) + " " + y + " H" + (x + width - radius) + " Q" + (x + width) + " " + y + " " + (x + width) + " " + (y + radius) + " V" + (y + height) + " H" + x + " V" + (y + radius) + " Q" + x + " " + y + " " + (x + radius) + " " + y + ' Z"></path>';
  }
  function stackedBarSegment(x, y, width, height, roundRight) {
    var radius = roundRight ? Math.max(0, Math.min(3, height / 2, width)) : 0;
    if (!radius) return '<path d="M' + x + " " + y + " H" + (x + width) + " V" + (y + height) + " H" + x + ' Z"></path>';
    return '<path d="M' + x + " " + y + " H" + (x + width - radius) + " Q" + (x + width) + " " + y + " " + (x + width) + " " + (y + radius) + " V" + (y + height - radius) + " Q" + (x + width) + " " + (y + height) + " " + (x + width - radius) + " " + (y + height) + " H" + x + ' Z"></path>';
  }
  var cartesianPlot = { left: 40, right: 712, top: 24, bottom: 328 };
  function categoryCenter(index, count, horizontal) {
    var start = horizontal ? cartesianPlot.top : cartesianPlot.left;
    var end = horizontal ? cartesianPlot.bottom : cartesianPlot.right;
    return start + (index + .5) * ((end - start) / Math.max(1, count));
  }
  function cartesianFrame(maximum, categories, options) {
    var opts = options || {};
    var horizontal = opts.horizontal === true;
    var continuous = opts.continuous === true;
    var percent = opts.percent === true;
    var ticks = [0, 1, 2, 3, 4, 5];
    var grid = ticks.map(function (index) {
      if (horizontal) {
        var x = cartesianPlot.left + index * ((cartesianPlot.right - cartesianPlot.left) / 5);
        return '<line x1="' + x + '" x2="' + x + '" y1="' + cartesianPlot.top + '" y2="' + cartesianPlot.bottom + '"></line><line class="c18-tick-mark" x1="' + x + '" x2="' + x + '" y1="' + cartesianPlot.bottom + '" y2="' + (cartesianPlot.bottom + 5) + '"></line><text x="' + x + '" y="' + (cartesianPlot.bottom + 19) + '" text-anchor="middle">' + Math.round(index * maximum / 5) + (percent ? "%" : "") + "</text>";
      }
      var y = cartesianPlot.bottom - index * ((cartesianPlot.bottom - cartesianPlot.top) / 5);
      return '<line x1="' + cartesianPlot.left + '" x2="' + cartesianPlot.right + '" y1="' + y + '" y2="' + y + '"></line><line class="c18-tick-mark" x1="' + (cartesianPlot.left - 5) + '" x2="' + cartesianPlot.left + '" y1="' + y + '" y2="' + y + '"></line><text x="' + (cartesianPlot.left - 10) + '" y="' + (y + 3) + '" text-anchor="end">' + Math.round(index * maximum / 5) + (percent ? "%" : "") + "</text>";
    }).join("");
    var labels = categories.map(function (category, index) {
      if (horizontal) return '<text x="' + (cartesianPlot.left - 10) + '" y="' + (categoryCenter(index, categories.length, true) + 3) + '" text-anchor="end">' + esc(category) + "</text>";
      var x = continuous ? cartesianPlot.left + index * ((cartesianPlot.right - cartesianPlot.left) / Math.max(1, categories.length - 1)) : categoryCenter(index, categories.length, false);
      return '<line class="c18-category-grid" x1="' + x + '" x2="' + x + '" y1="' + cartesianPlot.top + '" y2="' + cartesianPlot.bottom + '"></line><line class="c18-tick-mark" x1="' + x + '" x2="' + x + '" y1="' + cartesianPlot.bottom + '" y2="' + (cartesianPlot.bottom + 5) + '"></line><text x="' + x + '" y="' + (cartesianPlot.bottom + 20) + '" text-anchor="middle">' + esc(category) + "</text>";
    }).join("");
    return '<g class="c18-grid">' + grid + '</g><g class="c18-ticks">' + labels + '</g><g class="c18-axes"><line class="c18-axis-line" x1="' + cartesianPlot.left + '" x2="' + cartesianPlot.right + '" y1="' + cartesianPlot.bottom + '" y2="' + cartesianPlot.bottom + '"></line><line class="c18-axis-line" x1="' + cartesianPlot.left + '" x2="' + cartesianPlot.left + '" y1="' + cartesianPlot.top + '" y2="' + cartesianPlot.bottom + '"></line></g>';
  }
  function visibleNames(names, legendState) {
    var hidden = legendState && legendState.hidden || [];
    return names.filter(function (name) { return hidden.indexOf(name) < 0; });
  }
  function renderColumns(type, data, unit, palette, legendState) {
    var categories = categoryList(data), allSeries = legendState && legendState.domain || seriesList(data), activeSeries = visibleNames(allSeries, legendState);
    var stacked = type.indexOf("stacked") >= 0, percent = type.indexOf("percent") === 0, grouped = type === "grouped-column";
    var activeData = data.filter(function (item) { return activeSeries.indexOf(seriesName(item)) >= 0; });
    var maximum = percent ? 100 : stacked ? Math.max.apply(Math, categories.map(function (category) { return activeSeries.reduce(function (sum, series) { return sum + Math.max(0, valueFor(data, category, series) || 0); }, 0); }).concat([1])) : maxValue(activeData);
    var base = cartesianFrame(maximum, categories, { percent: percent });
    var band = (cartesianPlot.right - cartesianPlot.left) / Math.max(1, categories.length), seriesWidth = grouped ? Math.min(24, (band - 20) / Math.max(1, activeSeries.length)) : Math.min(56, band * .58);
    var marks = categories.map(function (category, categoryIndex) {
      var running = 0, topSeries = activeSeries.filter(function (series) { return Math.max(0, valueFor(data, category, series) || 0) > 0; }).slice(-1)[0];
      return activeSeries.map(function (series, seriesIndex) {
        var raw = Math.max(0, valueFor(data, category, series) || 0);
        var categoryTotal = activeSeries.reduce(function (sum, current) { return sum + Math.max(0, valueFor(data, category, current) || 0); }, 0) || 1;
        var value = percent ? raw / categoryTotal * 100 : raw;
        var height = value / maximum * (cartesianPlot.bottom - cartesianPlot.top);
        var x = categoryCenter(categoryIndex, categories.length, false) - seriesWidth / 2 + (grouped ? (seriesIndex - (activeSeries.length - 1) / 2) * (seriesWidth + 3) : 0);
        var y = cartesianPlot.bottom - height - (stacked ? running : 0);
        if (stacked) running += height;
        var item = { label: category, value: percent ? Math.round(value * 10) / 10 : raw, series: series };
        var body = stacked ? stackedColumnSegment(x, y, seriesWidth, Math.max(0, height), series === topSeries) : '<rect x="' + x + '" y="' + y + '" width="' + seriesWidth + '" height="' + Math.max(0, height) + '" rx="3"></rect>';
        return mark(item, categoryIndex * allSeries.length + seriesIndex, allSeries, percent ? "%" : unit, body, palette);
      }).join("");
    }).join("");
    return svg(base + marks, type, "is-cartesian", "0 0 720 360");
  }
  function renderBars(type, data, unit, palette, legendState) {
    var categories = categoryList(data), allSeries = legendState && legendState.domain || seriesList(data), activeSeries = visibleNames(allSeries, legendState), stacked = type === "stacked-bar", grouped = type === "grouped-bar";
    var activeData = data.filter(function (item) { return activeSeries.indexOf(seriesName(item)) >= 0; });
    var maximum = stacked ? Math.max.apply(Math, categories.map(function (category) { return activeSeries.reduce(function (sum, series) { return sum + Math.max(0, valueFor(data, category, series) || 0); }, 0); }).concat([1])) : maxValue(activeData);
    var base = cartesianFrame(maximum, categories, { horizontal: true });
    var band = (cartesianPlot.bottom - cartesianPlot.top) / Math.max(1, categories.length), barHeight = grouped ? Math.min(16, (band - 8) / Math.max(1, activeSeries.length)) : Math.min(28, band * .56);
    var marks = categories.map(function (category, categoryIndex) {
      var running = 0, rightSeries = activeSeries.filter(function (series) { return Math.max(0, valueFor(data, category, series) || 0) > 0; }).slice(-1)[0];
      return activeSeries.map(function (series, seriesIndex) {
        var raw = Math.max(0, valueFor(data, category, series) || 0), width = raw / maximum * (cartesianPlot.right - cartesianPlot.left);
        var x = cartesianPlot.left + (stacked ? running : 0), y = categoryCenter(categoryIndex, categories.length, true) - barHeight / 2 + (grouped ? (seriesIndex - (activeSeries.length - 1) / 2) * (barHeight + 2) : 0);
        if (stacked) running += width;
        var body = stacked ? stackedBarSegment(x, y, Math.max(0, width), barHeight, series === rightSeries) : '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, width) + '" height="' + barHeight + '" rx="3"></rect>';
        return mark({ label: category, value: raw, series: series }, categoryIndex * allSeries.length + seriesIndex, allSeries, unit, body, palette);
      }).join("");
    }).join("");
    return svg(base + marks, type, "is-cartesian", "0 0 720 360");
  }
  function renderLineArea(type, data, unit, palette) {
    var categories = categoryList(data), allSeries = seriesList(data), maximum = maxValue(data);
    var stacked = type === "stacked-area" || type === "percent-stacked-area", percent = type === "percent-stacked-area";
    if (stacked) maximum = percent ? 100 : Math.max.apply(Math, categories.map(function (category) { return allSeries.reduce(function (sum, series) { return sum + Math.max(0, valueFor(data, category, series) || 0); }, 0); }).concat([1]));
    var mode = type.indexOf("smooth") >= 0 ? "smooth" : type.indexOf("step") >= 0 ? "step" : "line";
    var area = type.indexOf("area") >= 0;
    var baselines = categories.map(function () { return cartesianPlot.bottom; });
    var drawings = allSeries.map(function (series, seriesIndex) {
      var points = categories.map(function (category, categoryIndex) {
        var raw = Math.max(0, valueFor(data, category, series) || 0);
        var value = percent ? raw / (allSeries.reduce(function (sum, current) { return sum + Math.max(0, valueFor(data, category, current) || 0); }, 0) || 1) * 100 : raw;
        var top = stacked ? baselines[categoryIndex] - value / maximum * (cartesianPlot.bottom - cartesianPlot.top) : cartesianPlot.bottom - value / maximum * (cartesianPlot.bottom - cartesianPlot.top);
        return [categoryCenter(categoryIndex, categories.length, false), top, value, raw];
      });
      var line = pathLine(points, mode);
      var body = area ? '<path class="c18-area-fill" d="' + line + " L" + points[points.length - 1][0] + " " + (stacked ? baselines[baselines.length - 1] : cartesianPlot.bottom) + " L" + points[0][0] + " " + (stacked ? baselines[0] : cartesianPlot.bottom) + ' Z"></path>' : "";
      body += '<path class="c18-line-stroke" d="' + line + '"></path>';
      body += points.map(function (point, index) {
        var item = { label: categories[index], value: percent ? Math.round(point[2] * 10) / 10 : point[3], series: series };
        return mark(item, seriesIndex * categories.length + index, allSeries, percent ? "%" : unit, '<circle cx="' + point[0] + '" cy="' + point[1] + '" r="5"></circle>', palette);
      }).join("");
      if (stacked) baselines = points.map(function (point) { return point[1]; });
      return '<g class="' + seriesClass(series, allSeries, palette) + '" data-series="' + seriesKey(series, allSeries) + '">' + body + "</g>";
    }).join("");
    return svg(cartesianFrame(maximum, categories, { percent: percent }) + drawings, type, "is-cartesian", "0 0 720 360");
  }
  function circularLeader(label, identity, allSeries, palette, radius, start, slice) {
    var angle = start + slice / 2;
    var edge = polar(360, 194, radius + 6, angle), bendStart = polar(360, 194, radius + 22, angle), bend = polar(360, 194, radius + 28, angle);
    var direction = bend[0] < 360 ? -1 : 1, elbowEndX = bend[0] + direction * 8, lineEndX = elbowEndX + direction * 18;
    var leader = "M" + edge[0] + " " + edge[1] + " L" + bendStart[0] + " " + bendStart[1] + " Q" + bend[0] + " " + bend[1] + " " + elbowEndX + " " + bend[1] + " H" + lineEndX;
    return '<g class="c18-circular-label ' + seriesClass(identity, allSeries, palette) + '"><path d="' + leader + '"></path><text x="' + (lineEndX + direction * 6) + '" y="' + bend[1] + '" text-anchor="' + (direction < 0 ? "end" : "start") + '">' + esc(label) + "</text></g>";
  }
  function renderCircular(type, data, unit, palette, showLabels, showTotal, totalLabel, legendState) {
    var allSeries = legendState && legendState.domain || categoryList(data), activeSeries = visibleNames(allSeries, legendState);
    var visibleData = data.filter(function (item, index) { return activeSeries.indexOf(itemLabel(item, index)) >= 0; });
    var total = visibleData.reduce(function (sum, item) { return sum + Math.max(0, number(item.value)); }, 0) || 1;
    var cursor = 0, marks = "", labels = "", innerMarks = "";
    if (type === "nested-donut") {
      var innerCursor = 0, parentDomain = seriesList(data), activeParents = seriesList(visibleData);
      activeParents.forEach(function (series) {
        var seriesTotal = visibleData.filter(function (item) { return seriesName(item) === series; }).reduce(function (sum, item) { return sum + Math.max(0, number(item.value)); }, 0);
        var seriesSlice = seriesTotal / total * 360, parentStart = innerCursor, parentEnd = innerCursor + seriesSlice;
        var labelPoint = polar(360, 194, 66, parentStart + seriesSlice / 2);
        innerMarks += '<g class="c18-nested-parent ' + seriesClass(series, parentDomain, palette) + '" data-nested-parent="' + esc(series) + '"><path class="c18-nested-inner" d="' + arcPath(360, 194, 118, parentStart, parentEnd, 0) + '"></path>' + (seriesSlice > 18 ? '<text class="c18-nested-parent-label" x="' + labelPoint[0] + '" y="' + labelPoint[1] + '" text-anchor="middle">' + esc(series) + "</text>" : "") + "</g>";
        innerCursor = parentEnd;
      });
    }
    visibleData.forEach(function (item, index) {
      var slice = Math.max(0, number(item.value)) / total * 360;
      var start = cursor, end = cursor + slice, radius = type === "rose" ? 80 + Math.max(0, number(item.value)) / maxValue(visibleData) * 105 : 170;
      var inner = type === "nested-donut" ? 126 : type === "donut" ? 92 : 0;
      var colorIdentity = itemLabel(item, index);
      var renderItem = Object.assign({}, item, { series: colorIdentity });
      marks += mark(renderItem, index, allSeries, unit, '<path' + (type === "nested-donut" ? ' class="c18-nested-outer"' : "") + ' d="' + arcPath(360, 194, radius, start, end, inner) + '"></path>', palette);
      if (showLabels && slice > 10) {
        labels += circularLeader(itemLabel(item, index), colorIdentity, allSeries, palette, radius, start, slice);
      }
      cursor = end;
    });
    var center = showTotal && type === "donut" ? '<g class="c18-total"><text class="c18-total-label" x="360" y="184" text-anchor="middle">' + esc(totalLabel || "总和") + '</text><text class="c18-total-value" x="360" y="214" text-anchor="middle">' + esc(total + (unit || "")) + "</text></g>" : "";
    return svg(innerMarks + marks + labels + center, type, "is-circular");
  }
  function renderRadar(data, unit, palette) {
    var categories = categoryList(data), allSeries = seriesList(data), maximum = maxValue(data), cx = 360, cy = 196, radius = 145;
    var grid = [1, 2, 3, 4, 5].map(function (level) { return '<polygon points="' + categories.map(function (_, index) { var point = polar(cx, cy, radius * level / 5, index * 360 / categories.length); return point[0] + "," + point[1]; }).join(" ") + '"></polygon>'; }).join("");
    var spokes = categories.map(function (category, index) { var point = polar(cx, cy, radius, index * 360 / categories.length); var label = polar(cx, cy, radius + 24, index * 360 / categories.length); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + point[0] + '" y2="' + point[1] + '"></line><text x="' + label[0] + '" y="' + label[1] + '" text-anchor="middle">' + esc(category) + "</text>"; }).join("");
    var series = allSeries.map(function (name, seriesIndex) {
      var points = categories.map(function (category, index) { var point = polar(cx, cy, (Math.max(0, valueFor(data, category, name) || 0) / maximum) * radius, index * 360 / categories.length); return [point[0], point[1], category, valueFor(data, category, name) || 0]; });
      return '<g class="c18-radar-series ' + seriesClass(name, allSeries, palette) + '" data-series="' + seriesKey(name, allSeries) + '"><polygon points="' + points.map(function (point) { return point[0] + "," + point[1]; }).join(" ") + '"></polygon>' + points.map(function (point, index) { return mark({ label: point[2], value: point[3], series: name }, seriesIndex * categories.length + index, allSeries, unit, '<circle cx="' + point[0] + '" cy="' + point[1] + '" r="5"></circle>', palette); }).join("") + "</g>";
    }).join("");
    return svg('<g class="c18-radar-grid">' + grid + spokes + "</g>" + series, "radar");
  }
  function renderSankey(data, unit, palette) {
    var sources = unique(data.map(function (item) { return String(item.source); })), targets = unique(data.map(function (item) { return String(item.target); }));
    var nodes = unique(sources.concat(targets)), allSeries = nodes;
    function nodeY(name, list) { return 48 + list.indexOf(name) * (280 / Math.max(1, list.length - 1)); }
    var links = data.map(function (item, index) {
      var y1 = nodeY(String(item.source), sources), y2 = nodeY(String(item.target), targets), width = 8 + number(item.value) / maxValue(data) * 30;
      return mark({ label: item.source + " → " + item.target, value: item.value, series: item.source }, index, allSeries, unit, '<path class="c18-sankey-link" d="M150 ' + y1 + ' C300 ' + y1 + ' 420 ' + y2 + ' 570 ' + y2 + '" style="stroke-width:' + width + '"></path>', palette);
    }).join("");
    var sourceNodes = sources.map(function (name, index) { var y = nodeY(name, sources); return '<g class="c18-sankey-node ' + seriesClass(name, allSeries, palette) + '"><rect x="116" y="' + (y - 22) + '" width="34" height="44" rx="3"></rect><text x="106" y="' + (y + 4) + '" text-anchor="end">' + esc(name) + "</text></g>"; }).join("");
    var targetNodes = targets.map(function (name) { var y = nodeY(name, targets); return '<g class="c18-sankey-node ' + seriesClass(name, allSeries, palette) + '"><rect x="570" y="' + (y - 22) + '" width="34" height="44" rx="3"></rect><text x="614" y="' + (y + 4) + '">' + esc(name) + "</text></g>"; }).join("");
    return svg(links + sourceNodes + targetNodes, "sankey");
  }
  function orderedBasicFunnelData(data) {
    return (data || []).map(function (item, sourceIndex) {
      return { item: item, sourceIndex: sourceIndex, label: itemLabel(item, sourceIndex), value: number(item.value) };
    }).sort(function (a, b) { return b.value - a.value || a.sourceIndex - b.sourceIndex; });
  }
  function funnelEntries(type, data) {
    if (type === "basic-funnel") return orderedBasicFunnelData(data);
    return (data || []).map(function (item, sourceIndex) {
      return { item: item, sourceIndex: sourceIndex, label: itemLabel(item, sourceIndex), value: number(item.value) };
    });
  }
  function vchartEntries(type, data) {
    var entries = type === "basic-funnel" || type === "conversion-funnel" ? funnelEntries(type, data) : (data || []).map(function (item, sourceIndex) {
      return { item: item, sourceIndex: sourceIndex, label: itemLabel(item, sourceIndex), value: number(item.value), series: seriesName(item) };
    });
    return entries.map(function (entry, index) {
      var item = Object.assign({}, entry.item);
      item.label = entry.label;
      item.value = entry.value;
      item.series = entry.series || seriesName(entry.item);
      item.x = number(entry.item.x);
      item.y = number(entry.item.y != null ? entry.item.y : entry.item.value);
      item.xLabel = String(entry.item.xLabel != null ? entry.item.xLabel : entry.item.x != null ? entry.item.x : entry.label);
      item.yLabel = String(entry.item.yLabel != null ? entry.item.yLabel : entry.item.y != null ? entry.item.y : entry.series || "数值");
      item.__c18Index = index;
      item.__c18SourceIndex = entry.sourceIndex;
      item.__c18A11yLabel = type === "sankey" ? String(entry.item.source) + " → " + String(entry.item.target) : entry.label;
      return item;
    });
  }
  function renderVChartHost(type, data, unit) {
    var entries = vchartEntries(type, data);
    var marks = entries.map(function (entry, index) {
      var label = entry.__c18A11yLabel || entry.label, value = entry.value, series = "s" + Math.max(0, seriesList(entries).indexOf(entry.series));
      return '<button type="button" class="c18-mark c18-vchart-a11y-mark c18-series-' + (index % 8 + 1) + '" data-chart-mark data-vchart-index="' + index + '" data-vchart-source-index="' + entry.__c18SourceIndex + '" data-series="' + series + '" data-label="' + esc(label) + '" data-value="' + esc(value + (unit || "")) + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(label + "，" + value + (unit || "")) + '"><span>' + esc(label + " " + value + (unit || "")) + "</span></button>";
    }).join("");
    var order = type === "basic-funnel" ? "value-descending" : "caller-stage-order";
    var funnelHook = type === "basic-funnel" || type === "conversion-funnel" ? " data-vchart-funnel" : "";
    var label = type === "basic-funnel" ? "基础漏斗图数据，按数值从高到低排列" : type === "conversion-funnel" ? "转化漏斗图数据，按调用方阶段顺序排列" : "VChart " + type + " 数据";
    return '<div class="c18-vchart" data-vchart' + funnelHook + ' data-vchart-kind="' + type + '" data-vchart-version="2.1.6" data-vchart-ready="false" data-vchart-order="' + order + '"><div class="c18-vchart-canvas" data-vchart-container aria-hidden="true"></div><div class="c18-vchart-a11y" role="group" aria-label="' + label + '">' + marks + "</div></div>";
  }
  function renderScatter(data, unit, palette) {
    var allSeries = seriesList(data), xs = data.map(function (item) { return number(item.x); }), ys = data.map(function (item) { return number(item.y != null ? item.y : item.value); });
    var maxX = Math.max.apply(Math, xs.concat([1])), maxY = Math.max.apply(Math, ys.concat([1]));
    var body = cartesianFrame(maxY, [0, maxX], { continuous: true }) + data.map(function (item, index) {
      var x = cartesianPlot.left + number(item.x) / maxX * (cartesianPlot.right - cartesianPlot.left), y = cartesianPlot.bottom - number(item.y != null ? item.y : item.value) / maxY * (cartesianPlot.bottom - cartesianPlot.top), radius = item.size == null ? 7 : 5 + Math.min(16, number(item.size));
      var normalized = Object.assign({}, item, { value: item.y != null ? item.y : item.value });
      return mark(normalized, index, allSeries, unit, '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '"></circle>', palette, ' data-x="' + esc(item.x) + '"');
    }).join("");
    return svg(body, "scatter", "is-cartesian", "0 0 720 360");
  }
  function renderHeatmap(data, unit) {
    var xs = unique(data.map(function (item) { return String(item.xLabel || item.x); })), ys = unique(data.map(function (item) { return String(item.yLabel || item.y); })), maximum = maxValue(data), allSeries = ["强度"];
    var cellWidth = 540 / Math.max(1, xs.length), cellHeight = 280 / Math.max(1, ys.length);
    var cells = data.map(function (item, index) {
      var x = 110 + xs.indexOf(String(item.xLabel || item.x)) * cellWidth, y = 24 + ys.indexOf(String(item.yLabel || item.y)) * cellHeight;
      var level = Math.max(1, Math.min(5, Math.ceil(number(item.value) / maximum * 5)));
      return mark({ label: (item.xLabel || item.x) + " / " + (item.yLabel || item.y), value: item.value, series: "强度" }, index, allSeries, unit, '<rect class="c18-heat-' + level + '" x="' + x + '" y="' + y + '" width="' + Math.max(1, cellWidth - 3) + '" height="' + Math.max(1, cellHeight - 3) + '" rx="2"></rect><text x="' + (x + cellWidth / 2) + '" y="' + (y + cellHeight / 2 + 4) + '" text-anchor="middle">' + esc(item.value) + "</text>", "sequential");
    }).join("");
    var labels = xs.map(function (label, index) { return '<text x="' + (110 + (index + .5) * cellWidth) + '" y="330" text-anchor="middle">' + esc(label) + "</text>"; }).join("") + ys.map(function (label, index) { return '<text x="98" y="' + (24 + (index + .5) * cellHeight + 4) + '" text-anchor="end">' + esc(label) + "</text>"; }).join("");
    return svg(cells + '<g class="c18-ticks">' + labels + "</g>", "heatmap");
  }
  function renderWordCloud(data, unit, palette) {
    var allSeries = seriesList(data), maximum = maxValue(data), positions = [[360,190],[250,125],[470,120],[215,230],[500,235],[340,90],[375,285],[135,170],[585,170],[150,285],[560,285],[300,245],[430,245],[275,165],[445,165]];
    var words = data.map(function (item, index) {
      var position = positions[index % positions.length], size = 14 + number(item.value) / maximum * 30;
      return mark(item, index, allSeries, unit, '<text class="c18-word" x="' + position[0] + '" y="' + position[1] + '" text-anchor="middle" style="font-size:' + size + 'px">' + esc(itemLabel(item, index)) + "</text>", palette);
    }).join("");
    return svg(words, "word-cloud");
  }
  function renderLiquid(data, unit, palette, totalLabel) {
    var value = Math.max(0, Math.min(100, number(data[0] && data[0].value))), y = 315 - value * 2.4;
    var item = Object.assign({}, data[0] || { label: "完成率", value: value }, { value: value, series: seriesName(data[0] || {}) });
    var allSeries = seriesList([item]);
    return svg('<circle class="c18-liquid-outline" cx="360" cy="190" r="128"></circle>' + mark(item, 0, allSeries, "%", '<path class="c18-liquid-wave" d="M232 ' + y + ' Q270 ' + (y - 13) + ' 308 ' + y + ' T384 ' + y + ' T460 ' + y + ' V318 H232 Z"></path>', palette) + '<text class="c18-liquid-label" x="360" y="184" text-anchor="middle">' + esc(totalLabel || itemLabel(item, 0)) + '</text><text class="c18-liquid-value" x="360" y="224" text-anchor="middle">' + value + "%</text>", "liquid", "is-liquid");
  }
  function renderHistogram(data, unit, palette) { return renderColumns("basic-column", data, unit, palette).replace('aria-label="basic-column"', 'aria-label="histogram"').replace('class="c18-svg ', 'class="c18-svg is-histogram '); }
  function renderCombo(data, unit, palette) {
    var bars = data.filter(function (item) { return item.mark !== "line"; }), lines = data.filter(function (item) { return item.mark === "line"; });
    return '<div class="c18-combo-layer">' + renderColumns("grouped-column", bars.length ? bars : data, unit, palette) + renderLineArea("basic-line", lines.length ? lines : data, unit, palette) + "</div>";
  }
  function graphic(type, props, legendState) {
    var data = props.data || [], unit = props.unit || "", palette = props.palette || (sequentialTypes.indexOf(type) >= 0 ? "sequential" : "categorical");
    if (type === "metric") return '<div class="c18-metrics" data-metric-layout="' + esc(props.metricLayout || "overview") + '" data-metric-chart="' + esc(props.metricChart || "none") + '">' + data.map(function(item, index) {
      var metricUnit = item.unit === undefined ? unit : item.unit;
      var trend = item.trend || "none", tone = item.trendTone || "neutral";
      var trendLabel = {up:"上升",down:"下降",flat:"持平",none:""}[trend];
      var toneLabel = {positive:"有利变化",negative:"不利变化",neutral:""}[tone];
      var trendSymbol = {up:"▲",down:"▼",flat:"—",none:""}[trend];
      var accessibleLabel = [item.label, item.value + metricUnit, item.change ? trendLabel : "", item.change, item.change ? toneLabel : "", item.description, props.metricChart === "area" && item.history ? "历史数据：" + item.history.map(function(point){return point.label + " " + point.value;}).join("，") : ""].filter(function(value) { return value !== undefined && value !== ""; }).join("，");
      var icon = item.icon ? '<span class="c18-metric-icon" aria-hidden="true">' + H.icon(item.icon, "c18-metric-symbol") + '</span>' : '';
      var change = item.change ? '<span class="c18-metric-change">' + (trendSymbol ? '<span class="c18-metric-trend" aria-hidden="true">' + trendSymbol + '</span>' : '') + '<span class="c18-metric-change-text">' + esc(item.change || "") + '</span></span>' : '';
      return '<button type="button" class="c18-mark c18-metric" data-chart-mark data-metric-trend="' + esc(trend) + '" data-metric-tone="' + esc(tone) + '" data-label="' + esc(item.label) + '" data-value="' + esc(item.value + metricUnit) + '" tabindex="0" aria-pressed="false" aria-label="' + esc(accessibleLabel) + '"><span class="c18-metric-heading">' + icon + '<span class="c18-metric-label">' + esc(item.label) + '</span></span><span class="c18-metric-reading"><strong class="c18-metric-value">' + esc(item.value) + '<small>' + esc(metricUnit) + '</small></strong>' + change + '</span>' + (item.description ? '<span class="c18-metric-description">' + esc(item.description) + '</span>' : '') + (props.metricChart === "area" ? '<span class="c18-metric-area" data-metric-area="' + index + '" aria-hidden="true"></span>' : '') + '</button>';
    }).join("") + '</div>';
    if (usesVChart(type)) return renderVChartHost(type, data, unit);
    if (["basic-column", "grouped-column", "stacked-column", "percent-stacked-column"].indexOf(type) >= 0) return renderColumns(type, data, unit, palette, legendState);
    if (["basic-bar", "grouped-bar", "stacked-bar"].indexOf(type) >= 0) return renderBars(type, data, unit, palette, legendState);
    if (["basic-line", "smooth-line", "step-line", "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area"].indexOf(type) >= 0) return renderLineArea(type, data, unit, palette);
    if (["rose", "pie", "donut", "nested-donut"].indexOf(type) >= 0) return renderCircular(type, data, unit, palette, props.showLabels !== false, props.showTotal === true, props.totalLabel, legendState);
    if (type === "radar") return renderRadar(data, unit, palette);
    if (type === "sankey") return renderSankey(data, unit, palette);
    if (type === "liquid") return renderLiquid(data, unit, palette, props.totalLabel);
    if (type === "scatter") return renderScatter(data, unit, palette);
    if (type === "histogram") return renderHistogram(data, unit, palette);
    if (type === "heatmap") return renderHeatmap(data, unit);
    if (type === "word-cloud") return renderWordCloud(data, unit, palette);
    return renderCombo(data, unit, palette);
  }
  function legendDomain(data, type) {
    if (type === "basic-funnel" || type === "conversion-funnel") return unique(funnelEntries(type, data).map(function (entry) { return entry.label; }));
    return ["rose", "pie", "donut", "nested-donut"].indexOf(type) >= 0 ? categoryList(data) : seriesList(data);
  }
  function legendMarkup(data, type, mode, position, palette) {
    if (usesVChart(type) || type === "metric") return "";
    var series = legendDomain(data, type);
    if (mode === "hide" || (mode !== "show" && series.length <= 1)) return "";
    return '<div class="c18-legend is-' + esc(position || "bottom") + (type === "basic-funnel" || type === "conversion-funnel" ? ' is-vchart-a11y' : '') + '" role="group" aria-label="图例">' + series.map(function (name, index) {
      return '<button type="button" class="c18-legend-item ' + seriesClass(name, series, palette) + '" data-chart-legend="s' + index + '" aria-pressed="true"><i></i><span>' + esc(name) + "</span></button>";
    }).join("") + "</div>";
  }
  function toolbarMarkup(mode) {
    if (mode !== "standard") return "";
    return '<div class="c18-toolbar" role="toolbar" aria-label="图表工具栏"><button type="button" data-viz-toolbar-action="filter" aria-label="筛选">' + H.icon("filter_alt", "c18-toolbar-icon") + '</button><button type="button" data-viz-toolbar-action="refresh" aria-label="刷新">' + H.icon("refresh", "c18-toolbar-icon") + '</button><button type="button" data-viz-toolbar-action="more" aria-label="更多">' + H.icon("more_vert", "c18-toolbar-icon") + '</button></div>';
  }
  function stateMarkup(state) {
    if (!state || state === "default" || state === "selected" || state === "disabled") return "";
    if (state === "loading") return '<div class="c18-state is-loading" role="status"><span class="spinner"></span><strong>正在加载</strong></div>';
    var label = state === "error" ? "加载失败" : state === "partial-data" ? "部分数据" : "暂无数据";
    return '<div class="c18-state is-' + esc(state) + '" role="status"><strong>' + label + "</strong></div>";
  }
  function canonicalSource(options) {
    var props = options || {}, type = normalizedType(props.variant || "basic-column");
    var palette = props.palette || (sequentialTypes.indexOf(type) >= 0 ? "sequential" : "categorical");
    var legend = legendMarkup(props.data || [], type, props.legend || "auto", props.legendPosition || "bottom", palette);
    var disabled = props.state === "disabled", selected = props.state === "selected";
    var axisTitles = !usesVChart(type) && axisTypes.indexOf(type) >= 0 && props.axisTitles !== "hide" ? '<div class="c18-y-axis-title">' + esc(props.yAxisTitle || "") + '</div><div class="c18-x-axis-title">' + esc(props.xAxisTitle || "") + "</div>" : "";
    var classes = "viz-spec is-reference viz-c18 is-" + type + (props.showFrame === false ? " is-frameless" : "") + (disabled ? " is-disabled" : "") + (selected ? " has-initial-selection" : "") + (axisTitles ? " has-axis-titles" : " has-no-axis-titles") + (legend ? " has-legend-" + (props.legendPosition || "bottom") : " has-legend-none");
    var header = '<header class="c18-header"><div class="c18-heading"><strong>' + esc(props.title || "") + '</strong><small>' + esc(props.description || "") + "</small></div>" + toolbarMarkup(props.toolbar || "hidden") + "</header>";
    var graphicMarkup = graphic(type, props);
    if (disabled) graphicMarkup = graphicMarkup.replace(/tabindex="0"/g, 'tabindex="-1" aria-disabled="true"');
    if (selected) graphicMarkup = graphicMarkup.replace('class="c18-mark ', 'class="c18-mark is-selected ').replace('aria-pressed="false"', 'aria-pressed="true"');
    var plot = '<div class="c18-plot-frame" data-chart-frame>' + axisTitles + graphicMarkup + "</div>";
    var tooltip = usesVChart(type) || type === "metric" ? "" : '<div class="viz-tooltip c18-tooltip" role="tooltip" hidden><strong data-viz-tooltip-label></strong><span data-viz-tooltip-value></span></div>';
    var markup = '<figure class="' + classes + '" data-viz-spec data-viz-variant="' + type + '" data-viz-palette="' + palette + '" aria-disabled="' + disabled + '">' + header + (props.legendPosition === "top" ? legend : "") + plot + (props.legendPosition !== "top" ? legend : "") + tooltip + stateMarkup(props.state) + "</figure>";
    return disabled ? markup.replace(/<button type="button"/g, '<button type="button" disabled aria-disabled="true"') : markup;
  }
  function bindCanonicalInteraction(root, config) {
    var options = config || {};
    var cleanups = [];
    var reflowTypes = ["basic-column", "grouped-column", "stacked-column", "percent-stacked-column", "basic-bar", "grouped-bar", "stacked-bar", "rose", "pie", "donut", "nested-donut"];
    var reflowGeneration = 0;
    function syncSvgTypography() {
      root.querySelectorAll(".c18-svg").forEach(function (svgNode) {
        var viewBox = String(svgNode.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
        var width = svgNode.getBoundingClientRect().width;
        var scale = viewBox.length === 4 && viewBox[2] > 0 ? width / viewBox[2] : 0;
        if (scale > 0) svgNode.style.setProperty("--c18-svg-axis-font-size", (12 / scale).toFixed(3) + "px");
      });
      var plot = root.querySelector(".c18-plot-frame"), xTitle = root.querySelector(".c18-x-axis-title"), yTitle = root.querySelector(".c18-y-axis-title"), chartSvg = plot && plot.querySelector(".c18-svg");
      if (plot && xTitle && yTitle && chartSvg) {
        var tickRects = Array.prototype.slice.call(root.querySelectorAll(".c18-grid text, .c18-ticks text")).map(function (node) { return node.getBoundingClientRect(); }).filter(function (rect) { return rect.width > 0 || rect.height > 0; });
        if (tickRects.length) {
          var plotRect = plot.getBoundingClientRect(), svgRect = chartSvg.getBoundingClientRect(), yTitleRect = yTitle.getBoundingClientRect();
          var bottomTick = tickRects.reduce(function (current, rect) { return rect.bottom > current.bottom ? rect : current; });
          var leftTick = tickRects.reduce(function (current, rect) { return rect.left < current.left ? rect : current; });
          var xShift = bottomTick.bottom + 16 - svgRect.bottom;
          var yLeft = leftTick.left - 16 - yTitleRect.width - plotRect.left;
          var currentPadding = parseFloat(global.getComputedStyle(plot).paddingLeft) || 16;
          var nextPadding = currentPadding;
          if (yLeft < -.25) nextPadding = currentPadding - yLeft;
          else if (currentPadding > 16.25 && yLeft > .25) nextPadding = Math.max(16, currentPadding - Math.min(yLeft, currentPadding - 16));
          if (Math.abs(nextPadding - currentPadding) > .25) plot.style.paddingLeft = nextPadding.toFixed(3) + "px";
          plot.style.setProperty("--c18-x-axis-title-shift", xShift.toFixed(3) + "px");
          plot.style.setProperty("--c18-y-axis-title-left", yLeft.toFixed(3) + "px");
          plot.style.setProperty("--c18-axis-title-row-size", Math.ceil(Math.max(24, xShift + 17)) + "px");
        }
      }
    }
    function isDisabled() { return root.getAttribute("aria-disabled") === "true"; }
    function currentTooltip() { return root.querySelector(".c18-tooltip"); }
    function emit(name, detail) { if (typeof options.emit === "function") options.emit(name, detail); }
    function hideTooltip() { var tooltip = currentTooltip(); if (tooltip) { tooltip.hidden = true; tooltip.removeAttribute("data-open"); } }
    function showTooltip(target, source) {
      var tooltip = currentTooltip();
      if (!target || !tooltip || isDisabled()) return;
      var label = tooltip.querySelector("[data-viz-tooltip-label]"), value = tooltip.querySelector("[data-viz-tooltip-value]");
      if (label) label.textContent = target.getAttribute("data-label") || target.getAttribute("aria-label") || "";
      if (value) value.textContent = target.getAttribute("data-value") || "";
      var rootRect = root.getBoundingClientRect(), rect = target.getBoundingClientRect();
      var virtualIndex = Number(target.dataset.vchartIndex), vchartHost = target.closest("[data-vchart]");
      if (vchartHost && Number.isFinite(virtualIndex)) {
        var canvasRect = vchartHost.getBoundingClientRect(), count = Math.max(1, vchartHost.querySelectorAll("[data-vchart-index]").length);
        rect = { left: canvasRect.left + canvasRect.width / 2, width: 0, top: canvasRect.top + (virtualIndex + .5) * canvasRect.height / count };
      }
      tooltip.style.left = Math.max(52, Math.min(rootRect.width - 52, rect.left - rootRect.left + rect.width / 2)) + "px";
      tooltip.style.top = Math.max(78, rect.top - rootRect.top) + "px";
      tooltip.hidden = false; tooltip.setAttribute("data-open", source || "pointer");
    }
    function selectMark(target, source) {
      if (!target || isDisabled()) return;
      root.querySelectorAll("[data-chart-mark]").forEach(function (markNode) { markNode.classList.remove("is-selected"); markNode.setAttribute("aria-pressed", "false"); });
      target.classList.add("is-selected"); target.setAttribute("aria-pressed", "true");
      var vchartHost = target.closest("[data-vchart]");
      if (!vchartHost) showTooltip(target, source);
      if (vchartHost && vchartHost.__b2bVChart) {
        var datum = vchartHost.__b2bVChartData && vchartHost.__b2bVChartData[Number(target.dataset.vchartIndex)];
        if (datum) {
          if (typeof vchartHost.__b2bVChart.clearSelected === "function") vchartHost.__b2bVChart.clearSelected();
          if (typeof vchartHost.__b2bVChart.setSelected === "function") vchartHost.__b2bVChart.setSelected(datum);
        }
      }
      emit("b2b:visualization-mark-select", { variant: root.dataset.vizVariant, label: target.dataset.label || "", value: target.dataset.value || "", series: target.dataset.series || null, source: source });
    }
    function bindMetricAreas() {
      var entries = new Map(), resizeFrame = 0, disposed = false;
      var resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(function() {
        if (resizeFrame) return;
        resizeFrame = global.requestAnimationFrame(function() {
          resizeFrame = 0;
          entries.forEach(function(entry, host) {
            var width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
            if (entry.width !== width || entry.height !== height) {
              entry.chart.resizeSync(width, height); entry.width = width; entry.height = height;
            }
          });
        });
      }) : null;
      function release(host) {
        var entry = entries.get(host); if (!entry) return;
        if (resizeObserver) resizeObserver.unobserve(host);
        entry.chart.release(); entries.delete(host);
        host.__c18MetricArea = null; host.__c18MetricAreaSpec = null; host.dataset.metricAreaReady = "released";
      }
      function create(host) {
        var namespace = global.VChart, Constructor = namespace && (namespace.VChart || namespace.default);
        if (!namespace || namespace.version !== "2.1.6" || typeof Constructor !== "function") throw new Error("C-18 metric areas require local VChart 2.1.6");
        var index = Number(host.dataset.metricArea), item = options.props.data[index];
        var width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
        var computed = global.getComputedStyle(root), color = computed.getPropertyValue("--b2b-chart-" + [6,5,1,3][index % 4]).trim();
        var hex = /^#([0-9a-f]{6})$/i.exec(color);
        var fade = hex ? "rgba(" + [0,2,4].map(function(offset){return parseInt(hex[1].slice(offset,offset+2),16);}).join(",") + ",0)" : "transparent";
        // Same native area/line marks as basic-area, with axes and interaction
        // removed for an overview sparkline. History remains caller-owned.
        var spec = {type:"area",width:width,height:height,autoFit:false,background:"transparent",padding:[4,2,2,2],animation:false,
          data:[{id:"metric-history",values:item.history.map(function(point){return {label:point.label,value:point.value};})}],
          xField:"label",yField:"value",color:[color],
          axes:[{orient:"bottom",type:"band",visible:false},{orient:"left",type:"linear",visible:false,zero:true}],
          legends:{visible:false},tooltip:{visible:false},point:{visible:false},
          line:{style:{stroke:color,lineWidth:2,curveType:"linear"}},
          area:{style:{curveType:"linear",fillOpacity:.28,fill:{gradient:"linear",x0:0,y0:0,x1:0,y1:1,stops:[{offset:0,color:color},{offset:1,color:fade}]}}}
        };
        var chart = new Constructor(spec,{dom:host,autoFit:false});
        entries.set(host,{chart:chart,width:width,height:height});
        host.__c18MetricArea=chart; host.__c18MetricAreaSpec=spec;
        try { chart.renderSync(); } catch(error) { release(host); throw error; }
        host.dataset.metricAreaReady="true";
        if (resizeObserver) resizeObserver.observe(host);
      }
      function reconcile() {
        if (disposed) return;
        var hosts = Array.prototype.slice.call(root.querySelectorAll("[data-metric-area]"));
        entries.forEach(function(_,host) { if (hosts.indexOf(host) < 0) release(host); });
        try { hosts.forEach(function(host) { if (!entries.has(host)) create(host); }); }
        catch(error) { entries.forEach(function(_,host){release(host);}); throw error; }
      }
      try { reconcile(); } catch(error) { if (resizeObserver) resizeObserver.disconnect(); throw error; }
      var mutationObserver = new MutationObserver(reconcile);
      mutationObserver.observe(root,{childList:true,subtree:true});
      var themeObserver = new MutationObserver(function(){entries.forEach(function(_,host){release(host);});reconcile();});
      themeObserver.observe(global.document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
      return function() {
        disposed=true; mutationObserver.disconnect(); themeObserver.disconnect();
        if(resizeObserver)resizeObserver.disconnect(); if(resizeFrame)global.cancelAnimationFrame(resizeFrame);
        entries.forEach(function(_,host){release(host);});
      };
    }
    function bindVCharts() {
      var active = null, observer = null, mutationObserver = null, radiusObserver = null, themeObserver = null, resizeFrame = 0;
      function releaseActive() {
        if (!active) return;
        if (resizeFrame) { global.cancelAnimationFrame(resizeFrame); resizeFrame = 0; }
        if (observer) { observer.disconnect(); observer = null; }
        if (active.chart) active.chart.release();
        if (active.host) {
          active.host.__b2bVChart = null;
          active.host.__b2bVChartData = null;
          active.host.__b2bVChartSpec = null;
          active.host.dataset.vchartReady = "released";
          active.host.dataset.vchartInstance = "released";
        }
        active = null;
      }
      function recreateActive() {
        if (!active || !active.host || !root.contains(active.host)) return;
        var host = active.host;
        var selected = host.querySelector("[data-vchart-index].is-selected");
        var selectedIndex = selected ? Number(selected.dataset.vchartIndex) : -1;
        releaseActive();
        create(host);
        if (selectedIndex >= 0 && active && active.host === host && active.chart && typeof active.chart.setSelected === "function") {
          var datum = active.host.__b2bVChartData && active.host.__b2bVChartData[selectedIndex];
          if (datum) active.chart.setSelected(datum);
        }
      }
      function sizeFor(host) {
        var width = Math.max(1, Math.round(host.clientWidth || host.parentElement && host.parentElement.clientWidth || 1));
        var height = width <= 420 ? Math.max(260, Math.round(width)) : Math.max(240, Math.round(width * 400 / 720));
        host.style.height = height + "px";
        return { width: width, height: height };
      }
      function resize() {
        if (!active) return;
        var size = sizeFor(active.host);
        if (size.width !== active.width || size.height !== active.height) {
          active.width = size.width; active.height = size.height;
          active.chart.resizeSync(size.width, size.height);
          active.host.dataset.vchartResizeCount = String(Number(active.host.dataset.vchartResizeCount || 0) + 1);
        }
      }
      function scheduleResize() {
        if (resizeFrame) return;
        resizeFrame = global.requestAnimationFrame(function () { resizeFrame = 0; resize(); });
      }
      function axesFor(type, props, tokens) {
        if (axisTypes.indexOf(type) < 0) return undefined;
        var horizontal = ["basic-bar", "grouped-bar", "stacked-bar"].indexOf(type) >= 0;
        if (horizontal) return [
          { orient: "bottom", type: "linear", title: { visible: props.axisTitles !== "hide", text: props.yAxisTitle || "" }, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: true, style: { stroke: tokens.grid } }, domainLine: { style: { stroke: tokens.grid } } },
          { orient: "left", type: "band", title: { visible: props.axisTitles !== "hide", text: props.xAxisTitle || "" }, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: false }, domainLine: { style: { stroke: tokens.grid } } }
        ];
        return [
          { orient: "bottom", type: "band", title: { visible: props.axisTitles !== "hide", text: props.xAxisTitle || "" }, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: false }, domainLine: { style: { stroke: tokens.grid } } },
          { orient: "left", type: "linear", title: { visible: props.axisTitles !== "hide", text: props.yAxisTitle || "" }, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: true, style: { stroke: tokens.grid } }, domainLine: { style: { stroke: tokens.grid } } }
        ];
      }
      function appearanceFor(type) {
        if (["rose", "pie", "donut", "nested-donut"].indexOf(type) >= 0) return "growAngle";
        if (["basic-line", "smooth-line", "step-line", "basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area", "radar", "basic-funnel", "conversion-funnel"].indexOf(type) >= 0) return "clipIn";
        if (type === "sankey") return "growIn";
        if (type === "liquid") return "wave";
        if (type === "scatter" || type === "word-cloud") return "scaleIn";
        if (type === "heatmap") return "fadeIn";
        return "grow";
      }
      function surfaceRadius(tokens) {
        var value = Number.parseFloat(tokens.surfaceRadius);
        return Number.isFinite(value) && value >= 0 ? value : 0;
      }
      function motionMilliseconds(value) {
        var text = String(value || "").trim(), parsed = Number.parseFloat(text);
        if (!Number.isFinite(parsed) || parsed < 0) return 120;
        return /ms$/i.test(text) ? parsed : /s$/i.test(text) ? parsed * 1000 : parsed;
      }
      function polarCornerRadius(size, padding, radius) {
        if (!radius) return 0;
        var drawableWidth = Math.max(1, size.width - padding[1] - padding[3]);
        var drawableHeight = Math.max(1, size.height - padding[0] - padding[2]);
        /* Pie/rose cornerRadius is a ratio of VChart's layout radius. Convert
         * the global pixel token instead of inventing a second visual scale. */
        return Math.min(1, radius / (Math.min(drawableWidth, drawableHeight) / 2));
      }
      function specFor(type, sourceData, props, size, colors, tokens) {
        var legendMode = props.legend || "auto", requestedOrient = props.legendPosition || "bottom";
        var legendVisible = legendMode === "show" || (legendMode !== "hide" && sourceData.length > 1);
        var orient = size.width <= 420 && requestedOrient === "right" ? "top" : requestedOrient;
        var reducedMotion = Boolean(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
        var categoryColorTypes = ["rose", "pie", "donut", "basic-funnel", "conversion-funnel", "word-cloud", "liquid"];
        var domain = type === "sankey" ? unique(sourceData.reduce(function (names, item) { return names.concat([String(item.source || ""), String(item.target || "")]); }, []).filter(Boolean)) : unique(sourceData.map(function (item) { return categoryColorTypes.indexOf(type) >= 0 ? item.label : item.series || item.label; }));
        var padding = orient === "right" ? [16, 112, 16, 16] : orient === "top" ? [legendVisible ? 48 : 16, 16, 16, 16] : [16, 16, legendVisible ? 8 : 18, 16];
        /* VChart's liquid `wave` preset animates its native wave channel while
         * preserving the computed fill height. The height-changing `grow` and
         * `waveGrow` presets are intentionally not selected for the pinned
         * 2.1.6 bundle because their completed geometry is defective. */
        var nativeAppear = !reducedMotion;
        /* The single-region template uses two adjacent blue bar tokens. Move
         * the third (line) series to the established orange chart token so its
         * continuous trend stays distinguishable against both bar groups. */
        var colorRange = type === "column-line-combo" ? (props.palette === "sequential" ? [colors[0], colors[3], colors[6]].concat(colors.slice(1, 3), colors.slice(4, 6), colors.slice(7)) : [colors[0], colors[1], colors[4]].concat(colors.slice(2, 4), colors.slice(5))) : colors;
        var base = {
          width: size.width,
          height: size.height,
          autoFit: false,
          background: "transparent",
          padding: padding,
          data: [{ id: "c18-" + type, values: sourceData }],
          color: { type: "ordinal", domain: domain, range: domain.map(function (_, index) { return colorRange[index % colorRange.length]; }) },
          legends: {
            visible: legendVisible,
            orient: orient,
            position: "middle",
            autoPage: size.width > 420,
            maxRow: 2,
            item: { spaceCol: size.width <= 420 ? 8 : 16, spaceRow: 4, shape: { space: 4, style: { size: size.width <= 420 ? 8 : 10 } }, label: { style: { fill: tokens.text, fontSize: size.width <= 420 ? 10 : 12 } } }
          },
          tooltip: { visible: true },
          /* VChart owns the entire entrance sequence. No CSS/DOM animation is
           * added around the canvas. The combo template intentionally retains
           * VChart's documented single-region default animation instead of
           * overriding the series with an unrelated storytelling timeline. */
          animation: nativeAppear
        };
        if (type !== "column-line-combo") {
          base.animationAppear = nativeAppear ? { preset: appearanceFor(type) } : false;
          if (type === "sankey" && nativeAppear) {
            base.animationAppear.duration = motionMilliseconds(tokens.motionFast);
            base.animationAppear.easing = "linear";
          }
        }
        var radius = surfaceRadius(tokens), polarRadius = polarCornerRadius(size, base.padding, radius);
        if (type === "basic-funnel" || type === "conversion-funnel") {
          var conversion = type === "conversion-funnel", outerLabelGutter = size.width <= 420 ? 84 : 126;
          base.type = "funnel";
          base.padding = orient === "right" ? [16, conversion ? outerLabelGutter : 96, 16, 16] : orient === "top" ? [legendVisible ? 48 : 16, conversion ? outerLabelGutter : 16, 18, 16] : [16, conversion ? outerLabelGutter : 16, legendVisible ? 8 : 18, 16];
          base.data[0].fields = conversion ? {} : { value: { sortIndex: 1, sortReverse: true } };
          base.categoryField = "label";
          base.valueField = "value";
          base.funnelOrient = "top";
          base.funnelAlign = "center";
          base.shape = "trapezoid";
          base.isTransform = conversion;
          base.isCone = false;
          base.gap = 0;
          base.maxSize = conversion ? (size.width <= 420 ? "92%" : "72%") : "92%";
          base.minSize = "0%";
          base.funnel = { style: { cursor: isDisabled() ? "not-allowed" : "pointer" }, state: { hover: { fillOpacity: .82 }, selected: { lineWidth: 2, stroke: tokens.surface } } };
          base.label = { visible: true, style: { fill: tokens.surface, fontSize: 12, fontWeight: 500 }, formatMethod: function (_, datum) { return datum.label + " " + datum.value + (props.unit || ""); } };
          base.outerLabel = { visible: conversion, position: conversion ? "right" : "left", alignLabel: conversion, spaceWidth: 0, style: { fill: tokens.text, fontSize: size.width <= 420 ? 10 : 12, maxLineWidth: size.width <= 420 ? 48 : 76 }, line: { visible: conversion, minLength: conversion ? (size.width <= 420 ? 10 : 16) : 0, style: { stroke: tokens.grid, lineWidth: 1 } }, formatMethod: function (_, datum) { return datum.label; } };
          if (conversion) {
            base.transform = { style: { fill: tokens.subtle } };
            base.transformLabel = { visible: true, style: { fill: tokens.text, fontSize: size.width <= 420 ? 10 : 12 } };
            base.transformRatioText = "转化率";
          }
          return base;
        }
        if (["basic-column", "grouped-column", "stacked-column", "percent-stacked-column"].indexOf(type) >= 0) {
          var groupedColumn = type === "grouped-column", stackedColumn = type === "stacked-column" || type === "percent-stacked-column";
          base.type = "bar";
          base.xField = groupedColumn ? ["label", "series"] : "label";
          base.yField = "value";
          base.seriesField = "series";
          base.stack = stackedColumn;
          base.percent = type === "percent-stacked-column";
          /* VChart owns stacked clipping. Individual segments stay square and
           * gapless; stackCornerRadius rounds only the composite outer ends. */
          base.barGapInGroup = stackedColumn ? 0 : undefined;
          base.stackCornerRadius = stackedColumn ? radius : undefined;
          base.bar = { style: { cornerRadius: stackedColumn ? 0 : radius } };
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (["basic-bar", "grouped-bar", "stacked-bar"].indexOf(type) >= 0) {
          var groupedBar = type === "grouped-bar";
          base.type = "bar";
          base.direction = "horizontal";
          base.xField = "value";
          base.yField = groupedBar ? ["label", "series"] : "label";
          base.seriesField = "series";
          base.stack = type === "stacked-bar";
          base.percent = false;
          base.barGapInGroup = type === "stacked-bar" ? 0 : undefined;
          base.stackCornerRadius = type === "stacked-bar" ? radius : undefined;
          base.bar = { style: { cornerRadius: type === "stacked-bar" ? 0 : radius } };
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (type === "nested-donut") {
          var outerValues = unique(sourceData.map(function (item) { return item.series; })).map(function (series, index) {
            return { label: series, value: sourceData.filter(function (item) { return item.series === series; }).reduce(function (total, item) { return total + item.value; }, 0), __c18NestedOuter: index };
          });
          var nestedDomain = unique(outerValues.map(function (item) { return item.label; }).concat(sourceData.map(function (item) { return item.label; })));
          base.type = "common";
          base.data = [{ id: "c18-nested-donut-outer", values: outerValues }, { id: "c18-nested-donut-inner", values: sourceData }];
          base.color = { type: "ordinal", domain: nestedDomain, range: nestedDomain.map(function (_, index) { return colors[index % colors.length]; }) };
          base.series = [
            { type: "pie", dataIndex: 0, categoryField: "label", valueField: "value", innerRadius: 0, outerRadius: .54, cornerRadius: polarRadius, label: { visible: false }, pie: { style: { stroke: tokens.surface, lineWidth: 2 } } },
            { type: "pie", dataIndex: 1, categoryField: "label", valueField: "value", innerRadius: .6, outerRadius: .84, cornerRadius: polarRadius, label: { visible: props.showLabels === true, style: { fill: tokens.text, fontSize: 12 } }, pie: { style: { stroke: tokens.surface, lineWidth: 2 } } }
          ];
          return base;
        }
        if (["rose", "pie", "donut"].indexOf(type) >= 0) {
          base.type = type === "rose" ? "rose" : "pie";
          base.categoryField = "label";
          base.valueField = "value";
          if (type === "rose") {
            base.seriesField = "label";
            base.outerRadius = .88;
            base.rose = { style: { cornerRadius: polarRadius } };
          }
          /* VChart's default pie outerRadius is .6. Pairing it with .56
           * produces an almost invisible ring, so define the full donut band. */
          base.innerRadius = type === "donut" ? .56 : 0;
          if (type === "pie" || type === "donut") base.outerRadius = .84;
          if (type === "pie" || type === "donut") base.cornerRadius = polarRadius;
          base.label = { visible: props.showLabels === true, style: { fill: tokens.text, fontSize: 12 } };
          if (type === "donut" && props.showTotal === true) {
            /* VChart's native pie indicator is the canonical total anatomy.
             * Keep the legacy C-18 hierarchy—secondary title, primary value—
             * while avoiding the surface-colored value that made the total
             * disappear against the donut's centre. */
            base.indicator = {
              visible: true,
              limitRatio: .4,
              title: { visible: true, autoFit: false, space: 4, style: { text: props.totalLabel || "总和", fill: tokens.text, fontSize: 13 } },
              content: [{ visible: true, style: { text: String(sourceData.reduce(function (total, item) { return total + item.value; }, 0)), fill: tokens.strongText, fontSize: 24, fontWeight: 600 } }]
            };
          }
          return base;
        }
        if (["basic-line", "smooth-line", "step-line"].indexOf(type) >= 0) {
          base.type = "line";
          base.xField = "label"; base.yField = "value"; base.seriesField = "series";
          /* VChart reads curveType from the mark style. `line.type` is not a
           * VChart line-series option and silently left smooth/step as lines. */
          base.line = { style: { lineWidth: 2, curveType: type === "smooth-line" ? "monotone" : type === "step-line" ? "stepAfter" : "linear" } };
          base.point = { visible: true };
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (["basic-area", "smooth-area", "step-area", "stacked-area", "percent-stacked-area"].indexOf(type) >= 0) {
          base.type = "area";
          base.xField = "label"; base.yField = "value"; base.seriesField = "series";
          base.stack = type === "stacked-area" || type === "percent-stacked-area";
          base.percent = type === "percent-stacked-area";
          var areaCurve = type === "smooth-area" ? "monotone" : type === "step-area" ? "stepAfter" : "linear";
          base.area = { style: { curveType: areaCurve } };
          base.line = { style: { curveType: areaCurve } };
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (type === "radar") {
          base.type = "radar";
          base.categoryField = "label"; base.valueField = "value"; base.seriesField = "series";
          /* VChart polar charts default to .6; the available chart frame has
           * room for a larger native radar without replacing its axes/labels. */
          base.outerRadius = .84;
          base.area = { visible: true }; base.point = { visible: true };
          return base;
        }
        if (type === "sankey") {
          var nodeNames = unique(sourceData.reduce(function (names, item) { return names.concat([String(item.source || ""), String(item.target || "")]); }, []).filter(Boolean));
          base.type = "sankey";
          /* VChart's sankey template addresses nodes by index. Keep C-18's
           * public source/target strings intact and adapt only the vendor data. */
          base.data = [{ id: "c18-sankey", values: [{
            nodes: nodeNames.map(function (nodeName) { return { nodeName: nodeName }; }),
            links: sourceData.map(function (item) {
              return Object.assign({}, item, {
                source: nodeNames.indexOf(String(item.source)),
                target: nodeNames.indexOf(String(item.target))
              });
            })
          }] }];
          base.categoryField = "nodeName"; base.sourceField = "source"; base.targetField = "target"; base.valueField = "value";
          base.nodeAlign = "justify";
          base.nodeGap = 8;
          base.nodeWidth = 10;
          base.minNodeHeight = 4;
          base.label = { visible: true, style: { fill: tokens.text, fontSize: size.width <= 420 ? 10 : 12 }, state: { blur: { fillOpacity: .15 } } };
          /* Use the Sankey series' documented native adjacency emphasis instead
           * of a hand-authored relationship hover. VChart 2.1.6 does not clear
           * hover-triggered emphasis on pointerout, so reserve the persistent
           * path state for click and keep ordinary hover transient. */
          base.link = { style: { round: true }, state: { hover: { fillOpacity: 1 }, blur: { fillOpacity: .08 } } };
          base.node = { style: { stroke: tokens.surface, lineWidth: 1 }, state: { hover: { stroke: tokens.strongText, lineWidth: 1 }, blur: { fillOpacity: .15, strokeOpacity: .15 } } };
          base.emphasis = { enable: true, trigger: "click", effect: "adjacency" };
          base.animationState = nativeAppear ? { duration: motionMilliseconds(tokens.motionFast), easing: "linear" } : false;
          return base;
        }
        if (type === "liquid") {
          base.type = "liquid";
          base.data = { id: "c18-liquid", values: sourceData.map(function (item) { return { value: Math.max(0, Math.min(1, item.value / 100)), label: item.label, __c18Index: item.__c18Index }; }) };
          base.valueField = "value";
          base.indicator = {
            visible: true,
            limitRatio: .4,
            title: { visible: true, autoFit: false, space: 4, style: { text: props.totalLabel || "完成率", fill: tokens.onPrimaryText, fontSize: 13 } },
            content: [{ visible: true, style: { text: String(sourceData[0] && sourceData[0].value || 0) + "%", fill: tokens.onPrimaryText, fontSize: 24, fontWeight: 600 } }]
          };
          base.legends.visible = false;
          return base;
        }
        if (type === "scatter") {
          base.type = "scatter";
          base.xField = "x"; base.yField = "y"; base.sizeField = "size"; base.seriesField = "series";
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (type === "histogram") {
          base.data = [{ id: "c18-histogram", values: sourceData.map(function (item, index) { return Object.assign({}, item, { x0: index, x1: index + 1, frequency: item.value }); }) }];
          base.type = "histogram";
          base.xField = "x0"; base.x2Field = "x1"; base.yField = "frequency"; base.seriesField = "series";
          base.bar = { style: { stroke: tokens.surface, lineWidth: 1, cornerRadius: radius } };
          base.axes = axesFor(type, props, tokens);
          return base;
        }
        if (type === "heatmap") {
          base.type = "common";
          /* Keep the matrix, cell text and colour legend inside VChart.  The
           * label's smartInvert is the vendor-native contrast algorithm, not
           * a hand-authored light/dark text layer. */
          base.series = [{
            type: "heatmap",
            xField: "xLabel",
            yField: "yLabel",
            valueField: "value",
            label: { visible: true, position: "inside", smartInvert: true, style: { fontSize: size.width <= 420 ? 9 : 12, fontWeight: 500 } },
            cell: { style: { fill: { field: "value", scale: "color" }, stroke: tokens.surface, lineWidth: 1, cornerRadius: radius } }
          }];
          /* Heatmaps encode magnitude with a sequential single-hue scale.
             Legacy palette selection does not override the heatmap scale.
             Other charts retain their categorical/sequential palette choices. */
          base.color = { type: "linear", domain: [{ dataId: "c18-heatmap", fields: ["value"] }], range: [1,2,3,4].map(function(step) { return global.getComputedStyle(root).getPropertyValue("--c18-heat-" + (props.heatmapPalette || "blue") + "-" + step).trim(); }) };
          base.axes = [
            { orient: "bottom", type: "band", bandPadding: 0, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: false }, domainLine: { visible: false } },
            { orient: "left", type: "band", bandPadding: 0, label: { style: { fill: tokens.axis, fontSize: 12 } }, grid: { visible: false }, domainLine: { visible: false } }
          ];
          base.legends = { visible: legendVisible, type: "color", field: "value", orient: orient, position: "middle" };
          return base;
        }
        if (type === "word-cloud") {
          base.type = "wordCloud";
          base.nameField = "label"; base.valueField = "value"; base.seriesField = "label";
          base.legends.visible = false;
          return base;
        }
        base.type = "common";
        base.data = [
          { id: "c18-column-line-combo-bar", values: sourceData.filter(function (item) { return item.mark !== "line"; }) },
          { id: "c18-column-line-combo-line", values: sourceData.filter(function (item) { return item.mark === "line"; }) }
        ];
        base.series = [
          /* VChart's combination/single-region template: two bar series and
           * one line in the same region, with the vendor's native default
           * appearance motion left intact. */
          { type: "bar", dataIndex: 0, xField: ["label", "series"], yField: "value", seriesField: "series", label: { visible: true }, bar: { style: { cornerRadius: radius } } },
          { type: "line", dataIndex: 1, xField: "label", yField: "value", seriesField: "series", label: { visible: true }, point: { visible: true }, stack: false }
        ];
        base.axes = axesFor(type, props, tokens);
        return base;
      }
      function create(host) {
        var namespace = global.VChart, VChartConstructor = namespace && (namespace.VChart || namespace.default);
        if (!namespace || namespace.version !== "2.1.6" || typeof VChartConstructor !== "function") throw new Error("C-18 VChart variants require local @visactor/vchart@2.1.6");
        var type = host.dataset.vchartKind;
        if (!usesVChart(type)) throw new Error("C-18 VChart host has an unsupported type: " + type);
        if (type === "liquid" && !namespace.__c18LiquidRegistered) {
          if (typeof namespace.registerLiquidChart !== "function") throw new Error("C-18 liquid requires the bundled VChart liquid registration");
          namespace.registerLiquidChart(); namespace.__c18LiquidRegistered = true;
        }
        var canvasHost = host.querySelector("[data-vchart-container]"), marks = Array.prototype.slice.call(host.querySelectorAll("[data-vchart-index]"));
        var sourceData = vchartEntries(type, options.props.data || []);
        var computed = global.getComputedStyle(root);
        var categoricalColors = [1,2,3,4,5,6,7,8].map(function (index) { return computed.getPropertyValue("--b2b-chart-" + index).trim(); });
        var sequentialColors = [1,2,3,4,5].map(function (index) { return computed.getPropertyValue("--b2b-chart-funnel-" + index).trim(); }).concat([500,300,100].map(function (step) { return computed.getPropertyValue("--b2b-blue-" + step).trim(); }));
        var colors = options.props.palette === "sequential" ? sequentialColors : categoricalColors;
        var tokens = { text: computed.getPropertyValue("--b2b-color-text-secondary").trim(), strongText: computed.getPropertyValue("--b2b-color-text-primary").trim(), onPrimaryText: computed.getPropertyValue("--b2b-color-on-primary").trim(), axis: computed.getPropertyValue("--b2b-chart-axis").trim(), grid: computed.getPropertyValue("--b2b-chart-grid").trim(), surface: computed.getPropertyValue("--b2b-color-bg-surface").trim(), subtle: computed.getPropertyValue("--b2b-color-bg-subtle").trim(), surfaceRadius: computed.getPropertyValue("--b2b-radius-surface").trim(), motionFast: computed.getPropertyValue("--b2b-motion-fast").trim(), heatBlue50: computed.getPropertyValue("--b2b-blue-50").trim(), heatBlue300: computed.getPropertyValue("--b2b-blue-300").trim(), heatBlue600: computed.getPropertyValue("--b2b-blue-600").trim(), heatBlue900: computed.getPropertyValue("--b2b-blue-900").trim() };
        if (colors.some(function (color) { return !color; }) || Object.keys(tokens).some(function (key) { return !tokens[key]; })) throw new Error("C-18 VChart variants require the existing C-18 chart tokens");
        var size = sizeFor(host);
        canvasHost.style.position = "absolute"; canvasHost.style.inset = "0";
        var spec = specFor(type, sourceData, options.props || {}, size, colors, tokens);
        var chart = new VChartConstructor(spec, { dom: canvasHost, autoFit: false });
        active = { host: host, chart: chart, width: size.width, height: size.height, theme: global.document.documentElement.getAttribute("data-theme") || "" };
        host.__b2bVChart = chart; host.__b2bVChartData = sourceData; host.__b2bVChartSpec = spec; host.__b2bVChartPaletteRange = spec.color && Array.isArray(spec.color.range) ? spec.color.range.slice() : colors.slice(); host.dataset.vchartPalette = options.props.palette; host.dataset.vchartInstance = "active";
        function markFor(event) {
          var datum = event && event.datum || {}, index = Number(datum.__c18Index);
          if (!Number.isFinite(index)) index = sourceData.findIndex(function (item) { return item.label === datum.label && item.value === number(datum.value); });
          return index >= 0 ? marks[index] : null;
        }
        chart.on("pointerover", { level: "mark" }, function (event) {
          var target = markFor(event); if (!target || isDisabled()) return;
          /* Sankey owns related-node/link emphasis in VChart. Calling the
           * generic setHovered bridge here would replace that native effect
           * with a single-mark hover and leave adjacent paths unhighlighted. */
          if (type !== "sankey" && typeof chart.setHovered === "function") chart.setHovered(event.datum);
          host.dataset.vchartHover = event.event && event.event.pointerType === "touch" ? "touch" : "pointer";
        });
        chart.on("pointerout", { level: "mark" }, function () { if (type !== "sankey" && typeof chart.clearHovered === "function") chart.clearHovered(); delete host.dataset.vchartHover; });
        chart.on("click", { level: "mark" }, function (event) { selectMark(markFor(event), "pointer"); });
        chart.on("tooltipShow", function () { host.dataset.vchartTooltip = "visible"; });
        chart.on("tooltipHide", function () { host.dataset.vchartTooltip = "hidden"; });
        chart.on("legendItemClick", function (event) {
          var selected = typeof chart.getLegendSelectedDataByIndex === "function" ? chart.getLegendSelectedDataByIndex(0) : [];
          emit("b2b:visualization-legend-toggle", { series: event && event.value || null, visible: selected.slice(), source: "pointer" });
        });
        try { chart.renderSync(); }
        catch (error) {
          chart.release(); active = null; host.__b2bVChart = null; host.__b2bVChartData = null; host.__b2bVChartSpec = null;
          host.dataset.vchartReady = "error"; host.dataset.vchartInstance = "released";
          throw error;
        }
        host.dataset.vchartReady = "true";
        host.dataset.vchartRenderer = chart.getCanvas() ? "canvas" : "unknown";
        if (root.classList.contains("has-initial-selection") && sourceData[0] && typeof chart.setSelected === "function") chart.setSelected(sourceData[0]);
        if (typeof global.ResizeObserver === "function") { observer = new global.ResizeObserver(scheduleResize); observer.observe(host); }
      }
      function reconcile() {
        var type = root.dataset.vizVariant;
        var host = usesVChart(type) && root.querySelector('[data-vchart][data-vchart-kind="' + type + '"]');
        if (active && active.host === host) return;
        releaseActive();
        if (host) create(host);
      }
      reconcile();
      if (typeof global.MutationObserver === "function") {
        mutationObserver = new global.MutationObserver(reconcile);
        mutationObserver.observe(root, { childList: true, subtree: true });
        /* VChart stores geometry in its render spec. Recreate only this canvas
         * when the global radius preset changes so native marks track the
         * existing token just as the CSS chart surface already does. */
        radiusObserver = new global.MutationObserver(function () {
          var host = active && active.host;
          if (!host || !root.contains(host)) return;
          recreateActive();
        });
        radiusObserver.observe(global.document.documentElement, { attributes: true, attributeFilter: ["data-radius"] });
        themeObserver = new global.MutationObserver(function () {
          var currentTheme = global.document.documentElement.getAttribute("data-theme") || "";
          if (!active || active.theme === currentTheme) return;
          recreateActive();
        });
        themeObserver.observe(global.document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      }
      return function () { if (mutationObserver) mutationObserver.disconnect(); if (radiusObserver) radiusObserver.disconnect(); if (themeObserver) themeObserver.disconnect(); releaseActive(); };
    }
    function reflowLegendGraphic() {
      var props = options.props || {}, type = normalizedType(props.variant || root.dataset.vizVariant || "basic-column");
      if (reflowTypes.indexOf(type) < 0) return false;
      var plot = root.querySelector(".c18-plot-frame"), current = plot && plot.querySelector(".c18-svg:not(.is-legend-leaving)");
      if (!plot || !current) return false;
      plot.querySelectorAll(".c18-svg.is-legend-leaving").forEach(function (node) { node.remove(); });
      var domain = legendDomain(props.data || [], type);
      var hidden = Array.prototype.slice.call(root.querySelectorAll("[data-chart-legend][aria-pressed=false]")).map(function (button) { return domain[Number(String(button.dataset.chartLegend || "").replace(/^s/, ""))]; }).filter(Boolean);
      var template = global.document.createElement("template");
      template.innerHTML = graphic(type, props, { domain: domain, hidden: hidden });
      var next = template.content.firstElementChild;
      if (!next) return false;
      var selectedMark = current.querySelector("[data-chart-mark].is-selected");
      var generation = ++reflowGeneration;
      current.classList.add("is-legend-leaving");
      next.classList.add("is-legend-entering");
      plot.appendChild(next);
      if (selectedMark) {
        var nextSelected = Array.prototype.slice.call(next.querySelectorAll("[data-chart-mark]")).find(function (markNode) { return markNode.dataset.label === selectedMark.dataset.label && markNode.dataset.series === selectedMark.dataset.series; });
        if (nextSelected) { nextSelected.classList.add("is-selected"); nextSelected.setAttribute("aria-pressed", "true"); }
      } else if (root.classList.contains("has-initial-selection")) {
        var firstNextMark = next.querySelector("[data-chart-mark]");
        if (firstNextMark) { firstNextMark.classList.add("is-selected"); firstNextMark.setAttribute("aria-pressed", "true"); }
      }
      hideTooltip();
      syncSvgTypography();
      root.dataset.legendReflow = "animating";
      var reduceMotion = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion || typeof next.animate !== "function") {
        current.remove(); next.classList.remove("is-legend-entering"); root.dataset.legendReflow = "settled"; return true;
      }
      var leaving = current.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.985)" }], { duration: 120, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
      var entering = next.animate([{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "scale(1)" }], { duration: 120, easing: "cubic-bezier(.2,0,0,1)", fill: "forwards" });
      Promise.allSettled([leaving.finished, entering.finished]).then(function () {
        current.remove(); next.classList.remove("is-legend-entering");
        if (generation === reflowGeneration) root.dataset.legendReflow = "settled";
        syncSvgTypography();
      });
      return true;
    }
    function toggleLegend(button, source) {
      if (!button || isDisabled()) return;
      var key = button.dataset.chartLegend, visible = button.getAttribute("aria-pressed") === "false";
      button.setAttribute("aria-pressed", String(visible)); button.classList.toggle("is-hidden", !visible);
      var vchartHost = root.querySelector("[data-vchart]");
      if (vchartHost && vchartHost.__b2bVChart && typeof vchartHost.__b2bVChart.setLegendSelectedDataByIndex === "function") {
        var domain = legendDomain(options.props.data || [], vchartHost.dataset.vchartKind);
        var selected = Array.prototype.slice.call(root.querySelectorAll("[data-chart-legend][aria-pressed=true]")).map(function (legendNode) { return domain[Number(String(legendNode.dataset.chartLegend || "").replace(/^s/, ""))]; }).filter(Boolean);
        vchartHost.__b2bVChart.setLegendSelectedDataByIndex(0, selected);
      }
      if (!reflowLegendGraphic()) root.querySelectorAll('[data-series="' + key + '"]').forEach(function (node) { if (!node.hasAttribute("data-chart-legend")) node.classList.toggle("is-series-hidden", !visible); });
      emit("b2b:visualization-legend-toggle", { series: key, visible: visible, source: source });
    }
    function onPointerOver(event) { showTooltip(event.target.closest("[data-chart-mark]"), event.pointerType === "touch" ? "touch" : "pointer"); }
    function onPointerOut(event) { var markNode = event.target.closest("[data-chart-mark]"); if (markNode && !markNode.contains(event.relatedTarget)) hideTooltip(); }
    function onFocusIn(event) { showTooltip(event.target.closest("[data-chart-mark]"), "keyboard"); }
    function onFocusOut(event) { if (!root.contains(event.relatedTarget)) hideTooltip(); }
    function onClick(event) {
      var legendButton = event.target.closest("[data-chart-legend]"); if (legendButton) return toggleLegend(legendButton, "pointer");
      var toolbarButton = event.target.closest("[data-viz-toolbar-action]"); if (toolbarButton) return emit("b2b:visualization-toolbar-action", { action: toolbarButton.dataset.vizToolbarAction, source: "pointer" });
      selectMark(event.target.closest("[data-chart-mark]"), "pointer");
    }
    function onKeydown(event) {
      var markNode = event.target.closest("[data-chart-mark]"), legendButton = event.target.closest("[data-chart-legend]"), toolbarButton = event.target.closest("[data-viz-toolbar-action]");
      if (event.key === "Escape") { hideTooltip(); return; }
      if ((event.key === "Enter" || event.key === " ") && markNode) { event.preventDefault(); selectMark(markNode, "keyboard"); return; }
      if ((event.key === "Enter" || event.key === " ") && legendButton) { event.preventDefault(); toggleLegend(legendButton, "keyboard"); return; }
      if ((event.key === "Enter" || event.key === " ") && toolbarButton) { event.preventDefault(); emit("b2b:visualization-toolbar-action", { action: toolbarButton.dataset.vizToolbarAction, source: "keyboard" }); return; }
      if (markNode && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault(); var marks = Array.prototype.slice.call(root.querySelectorAll("[data-chart-mark]:not(.is-series-hidden)")), index = marks.indexOf(markNode), delta = event.key === "ArrowRight" ? 1 : -1;
        if (marks.length) marks[(index + delta + marks.length) % marks.length].focus();
      }
    }
    [["pointerover", onPointerOver], ["pointerout", onPointerOut], ["pointerdown", onPointerOver], ["focusin", onFocusIn], ["focusout", onFocusOut], ["click", onClick], ["keydown", onKeydown]].forEach(function (pair) { root.addEventListener(pair[0], pair[1]); cleanups.push(function () { root.removeEventListener(pair[0], pair[1]); }); });
    syncSvgTypography();
    // Both owners observe their own host hooks so update() can cross between
    // metric and chart variants without leaving stale canvases or listeners.
    try { cleanups.push(bindVCharts()); cleanups.push(bindMetricAreas()); }
    catch (error) { cleanups.forEach(function(cleanup){cleanup();}); throw error; }
    if (typeof ResizeObserver === "function") {
      var typographyObserver = new ResizeObserver(syncSvgTypography);
      typographyObserver.observe(root);
      cleanups.push(function () { typographyObserver.disconnect(); });
    }
    if (isDisabled()) root.querySelectorAll("[data-chart-mark], [data-chart-legend], [data-viz-toolbar-action]").forEach(function (node) { node.tabIndex = -1; node.setAttribute("aria-disabled", "true"); });
    if (root.classList.contains("has-initial-selection")) { var first = root.querySelector("[data-chart-mark]"); if (first) { first.classList.add("is-selected"); first.setAttribute("aria-pressed", "true"); } }
    return function () { cleanups.forEach(function (cleanup) { cleanup(); }); };
  }

  H.dataVisualizationCanonicalTypes = Object.freeze(canonicalTypes.slice());
  H.sourceDataVisualizationFromData = canonicalSource;
  H.bindDataVisualization = bindCanonicalInteraction;
})(window);
