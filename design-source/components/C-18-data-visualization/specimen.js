(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;

  function chartCell(label, type, options) { return H.cell(label, H.sourceDataVisualization(type, options), "viz-chart-cell"); }

  function renderSpecimen() {
    return H.row("参考色板", [
      H.cell("分类色按截图顺序使用", '<div class="viz-palette is-reference"><i class="chart-1"></i><i class="chart-2"></i><i class="chart-3"></i><i class="chart-4"></i><i class="chart-5"></i><i class="chart-6"></i><i class="chart-7"></i><i class="chart-8"></i></div>'),
      H.cell("漏斗图五级同色序列", '<div class="viz-palette is-reference is-funnel"><i class="funnel-1"></i><i class="funnel-2"></i><i class="funnel-3"></i><i class="funnel-4"></i><i class="funnel-5"></i></div>')
    ], "色值来自数据可视化截图实色区取样，不使用自定义渐变") +
    H.row("折线图", [chartCell("基础折线", "line"), chartCell("双折线", "multi-line")], "折线、数据点、图例与坐标轴均按截图复刻") +
    H.row("折线变体", [chartCell("平滑折线", "smooth-line"), chartCell("阶梯折线", "step-line")], "只在数据语义符合时使用平滑或阶梯连线") +
    H.row("柱状图", [chartCell("基础柱状", "bar"), chartCell("分组柱状", "grouped-bar")], "系列顺序固定为蓝、天蓝、青绿") +
    H.row("堆叠柱状", [chartCell("数值堆叠", "stacked-bar"), chartCell("100% 堆叠", "percent-stacked")], "数值堆叠看总量，百分比堆叠看构成") +
    H.row("横向条形", [chartCell("长分类名优先横向条形", "horizontal-bar")], "单系列蓝色，不为每个分类分配不同颜色") +
    H.row("饼图与环图", [chartCell("饼图", "pie"), chartCell("环图", "donut")], "外部标签与图例配色一致") +
    H.row("多层构成", [chartCell("嵌套环图", "nested-donut")], "内外层仅在层级关系明确时使用") +
    H.row("漏斗图", [chartCell("连续漏斗", "funnel"), chartCell("分段漏斗", "segmented-funnel")], "五阶段使用截图中的深蓝明度序列") +
    H.row("分布与关系", [chartCell("散点图", "scatter"), chartCell("雷达图", "radar")], "散点大小、雷达网格和节点样式与截图对齐") +
    H.row("面积图", [chartCell("折线面积", "area"), chartCell("平滑面积", "smooth-area")], "面积填充使用主蓝透明色，不增加新渐变") +
    H.row("复合图表", [chartCell("堆叠面积", "stacked-area"), chartCell("柱线混合", "combo")], "堆叠面积保留四层边界与节点；柱线混合使用双轴、两组柱和两条折线");
  }

  D.registerComponent("C-18", { renderSpecimen: renderSpecimen });
})();
