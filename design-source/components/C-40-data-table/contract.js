(function registerComponentContractConfig() {
  "use strict";
  var D = window.B2BDesignSource;
  D.componentContractConfigs = D.componentContractConfigs || [];
  D.componentContractConfigs.push(["C-40", "Data Table", "展示可比较记录以及排序、筛选、选择和操作。", "table", "表头|行|列|选择|排序筛选|固定列|行操作|批量操作|分页", "basic|selection|fixed|tree|grouped|editable", "compact-36|standard-44|comfortable-52", "default|hover|selected|sorted|filtered|expanded|loading|empty|error|disabled", "表头与行统一使用 14/22px；除选择与展开控制列外，表头、文本、时间、标签、状态、操作、金额、百分比、Quantity 与总结数值均统一左对齐；选择列 40px、展开热区 28px；排序使用紧凑上下双三角并支持默认/升序/降序；列筛选与更多操作均使用脱离滚动容器的固定定位浮层，保留表格滚动条并使用四级浮层投影；树形及嵌套表格使用实心三角展开符，箭头随层级在主列内缩进并控制真实父子行显隐；普通展开表只有存在详情的行显示箭头，详情使用结构化信息区；多级表头使用明确分组、正确 rowspan/colspan 并与正文共享 colgroup；固定列表格宽度随容器自适应，内容始终额外保留横向滚动区，固定左侧选择列与主列、固定右侧操作列，滚动阴影由视口级连续遮罩统一绘制并贯穿表头与内容区；所有表格标签直接使用 C-42 默认 24px；行操作直接使用 C-03/C-04 文字样式；业务表格的 columns/rows/cells/actions 由调用方提供严格结构化内容，不接受 HTML；分页所有权必须显式选择 external（由外部 C-15 唯一拥有）或 internal（由 C-40 根据 total/current/pageSize 唯一拥有）。", "table.*|checkbox.C-11|button.C-02.C-03.C-04|menu.C-08|pagination.C-15|input.C-21|avatar.C-32|tag.C-42"]);
})();
