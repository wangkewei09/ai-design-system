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
