(function registerComponentSpecimen() {
  "use strict";
  var D = window.B2BDesignSource;
  var H = D.componentSpecimenHelpers;
  var docsApi = D.componentApiDocs;
  var docsRevision = 0;

  function renderSpecimen() {
    var cell = H.cell;
    var row = H.row;
    var button = H.button;
    var drawerSpec = H.drawerSpec;
        return row("使用规则", [
          cell("临时任务 · 保留父窗体", drawerSpec({ title: "Create sub-object", form: true, size: "small" })),
          cell("附加面板 · 控制父窗体", drawerSpec({ title: "Display settings", body: "控制原页面的展示方式。", mode: "push" }))
        ], "抽屉从屏幕侧边滑入；完成后平滑回到原任务") + row("组成要素", [
          cell("1 · 标题", drawerSpec({ title: "Side pull window title", actions: false })),
          cell("2 · 描述（可选）", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", actions: false })),
          cell("3 · 关闭（可选）", drawerSpec({ title: "Close control", actions: false })),
          cell("4 · 内容", drawerSpec({ title: "Content", form: true, actions: false })),
          cell("5 · 容器", drawerSpec({ title: "Container", body: "承载标题、内容和操作。", actions: false })),
          cell("6 · 按钮（可选）", drawerSpec({ title: "Operation area", body: "操作区固定吸底。" }))
        ]) + row("控件类型 · 模态 / 非模态", [
          cell("模态抽屉", drawerSpec({ mode: "overlay", title: "Required form", form: true, primary: "Save" })),
          cell("非模态抽屉", drawerSpec({ mode: "push", title: "Detail information", body: "只展示信息；空白处、关闭或其他操作均可退出。", actions: false }))
        ], "表单或必选操作使用模态；无强制操作、只展示信息时使用非模态") + row("控件类型 · 覆盖型 / 挤压型", [
          cell("覆盖型抽屉", drawerSpec({ mode: "overlay", title: "Filter", form: true })),
          cell("挤压型抽屉", drawerSpec({ mode: "push", title: "Comments", body: "与父内容左右联动并常驻。", actions: false }))
        ], "覆盖型使用 #000 55% 遮罩；挤压型与内容同层级、通常无投影，建议仅用小尺寸") + row("组件结构 · 标题区", [
          cell("基础", drawerSpec({ title: "Side pull window title", actions: false })),
          cell("带标签", drawerSpec({ title: "Side pull window title", tag: true, actions: false })),
          cell("图标 / 文字操作", drawerSpec({ title: "Side pull window title", operations: true, actions: false })),
          cell("辅助信息", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", actions: false })),
          cell("头像", drawerSpec({ title: "Side pull window title", avatar: true, description: "Description text", actions: false })),
          cell("Tabs", drawerSpec({ title: "Side pull window title", tabs: true, actions: false, size: "medium" }))
        ], "标题建议不超过 20 个字符，辅助信息不超过一行；标题操作最多显示 3 个") + row("内容区", [
          cell("标题固定吸顶 / 内容独立滚动 / 操作固定吸底", drawerSpec({ title: "Side pull window title", description: "Description text or auxiliary information", form: true, scroll: true, size: "medium" }))
        ], "内容滚动时标题区与内容区域间距为 0px") + row("操作区", [
          cell("右对齐 · 主操作居右", drawerSpec({ title: "Right aligned", body: "Operation area", align: "right", primary: "Save", secondary: "Cancel" })),
          cell("左对齐 · 主操作居左", drawerSpec({ title: "Left aligned", body: "Operation area", align: "left", primary: "Send to System Group", secondary: "Clear" })),
          cell("无操作区", drawerSpec({ title: "Read-only detail", body: "内容区四周使用一致间距。", actions: false }))
        ]) + row("使用场景", [
          cell("覆盖型 · 详情 / 筛选 / 表单", drawerSpec({ mode: "overlay", title: "Target Align Preview", form: true })),
          cell("挤压型 · 评论 / 左右联动", drawerSpec({ mode: "push", title: "Comments", body: "内容常驻页面右侧。", actions: false }))
        ]) + row("通用样式规则 · 抽屉尺寸", [
          cell("Small · 350px", drawerSpec({ size: "small", title: "Small size", description: "350px wide" })),
          cell("Medium · 480px", drawerSpec({ size: "medium", title: "Medium size", description: "480px wide" })),
          cell("Large · 680px", drawerSpec({ size: "large", title: "Large size", description: "680px wide" }))
        ], "高度与窗口等高；Web 内容间距 24px，PC 间距 20px；有操作区时内容与操作区间距为 0") + row("标题尺寸", [
          cell("Web 导航高度 · 56px", drawerSpec({ title: "Side pull window title", description: "14px Regular · N600", actions: false })),
          cell("PC 标题区 · 68px", drawerSpec({ title: "Side pull window title", avatar: true, operations: true, actions: false })),
          cell("标题 / Tag 间距 · 4px", drawerSpec({ title: "Side pull window title", tag: true, actions: false })),
          cell("标题 / Tabs 间距 · 16px", drawerSpec({ title: "Side pull window title", tabs: true, actions: false, size: "medium" }))
        ], "标题区与右侧操作最小间距 40px；图标按钮 20px、最多 3 个；头像 40px、与标题间距 8px") + row("状态说明", [
          cell("操作超过 3 个 · 收入 More", drawerSpec({ title: "Side window title", operations: true, tag: true, actions: false })),
          cell("Tabs 溢出 · Hover More", drawerSpec({ title: "Side window title", tabs: true, actions: false, size: "small" }))
        ], "More 悬停展开菜单；剩余页签从菜单中选择") + row("交互说明", [
          cell("点击打开 / 关闭 · 滑入滑出", '<div class="drawer-interaction-demo"><button class="b2b-button is-primary" type="button" data-demo-drawer-toggle aria-expanded="false">打开抽屉</button><aside class="demo-drawer" aria-hidden="true"><header><strong>Interactive drawer</strong></header><p>抽屉从右侧平滑滑入。</p></aside></div>'),
          cell("操作区内容 · 四周 24px", drawerSpec({ title: "Operation spacing", body: "Content", primary: "Main button", secondary: "Secondary button" }))
        ]);
  }

  var variantOptions = [{value:'overlay',label:'覆盖型',category:'右侧抽屉'},{value:'push',label:'挤压型',category:'右侧抽屉'}];
  function invalidSelectionReason(s){
    if(s.variant==='push' && (s.size!=='small' || s.modality==='modal'))return '挤压型使用小尺寸、非模态';
    if(s.header==='tabs' && s.content==='form')return 'Tabs 与表单分别展示';
    if(s.footer==='none' && s.align==='left')return '无操作区无需设置对齐';
    return '';
  }
  function resolveSelection(s){
    var p={variant:s.variant,size:s.size,modal:s.modality==='modal',title:s.content==='form'?'编辑项目':'项目详情',actions:s.footer!=='none',align:s.align,primary:'保存',secondary:s.footer==='single'?'':'取消'};
    p.body=s.content==='long'?Array.from({length:24},function(_,i){return '阶段 '+(i+1)+'：确认项目目标、交付范围与负责人，记录当前进度并同步给协作成员。';}).join('\n\n'):'查看项目进度、负责人和近期协作动态。';
    if(s.content==='form')p.fields=[{id:'name',label:'项目名称',value:'组件库更新'},{id:'owner',label:'负责人',value:'王晓明'},{id:'team',label:'所属团队',value:'产品设计'},{id:'date',label:'计划完成时间',value:'2026-09-30'}];
    if(s.header==='description' || s.header==='avatar')p.description='产品设计团队 · 更新于今天 10:30';
    if(s.header==='avatar')p.avatarText='王';
    if(s.header==='tag')p.tag='进行中';
    if(s.header==='actions')p.headerActions=[{id:'edit',label:'编辑'},{id:'share',label:'分享'},{id:'copy',label:'复制链接'},{id:'archive',label:'归档'}];
    if(s.header==='icons')p.headerActions=[{id:'edit',label:'编辑',icon:'edit'},{id:'share',label:'分享',icon:'share'},{id:'download',label:'下载',icon:'download'}];
    if(s.header==='tabs'){p.tabs=['概览','成员','动态','文件','审批','日志'].map(function(label,i){return{id:'tab-'+i,label:label,content:label+'\n\n'+p.body};});p.body='';}
    return {category:'右侧抽屉',label:(s.variant==='push'?'挤压型':'覆盖型')+' · '+s.size+' · '+(p.modal?'模态':'非模态'),description:'标题与底部操作固定，正文独立滚动。覆盖型保留原页面，挤压型与内容并列。',interaction:'抽屉从右侧滑入、滑出。点击空白处或 X 关闭，关闭后可重新打开；Tabs 复用 C-41，支持点击、方向键和横向滚动，不显示左右箭头。',props:p,parameterKeys:Object.keys(p)};
  }
  var docsConfig={id:'C-46',title:'Drawer 抽屉',introduction:'从页面右侧展开，用于查看详情或完成辅助任务。结构与尺寸遵循 System 抽屉规范，按钮、输入框、头像、标签和动效沿用组件库。',categories:[{name:'覆盖型',description:'覆盖父页面；模态时使用 55% 黑色遮罩；点击空白处或 X 关闭。'},{name:'挤压型',description:'小尺寸 350px，与父内容并列且无投影；窄屏改为覆盖展示。'}],variants:variantOptions.map(function(v){return{key:v.value,label:v.label,category:v.category};}),controlsEyebrow:'全部变体与真实交互',controlsHeading:'选择抽屉结构与内容',controlGroups:[
    {key:'variant',label:'类型',options:variantOptions},
    {key:'size',label:'尺寸',options:[{value:'small',label:'Small · 350px'},{value:'medium',label:'Medium · 480px'},{value:'large',label:'Large · 680px'}]},
    {key:'modality',label:'遮罩与焦点',options:[{value:'modal',label:'模态'},{value:'nonmodal',label:'非模态'}]},
    {key:'header',label:'标题区',options:[{value:'basic',label:'基础'},{value:'tag',label:'带标签'},{value:'actions',label:'文字操作'},{value:'icons',label:'图标操作'},{value:'description',label:'辅助信息'},{value:'avatar',label:'头像'},{value:'tabs',label:'Tabs'}]},
    {key:'content',label:'内容',options:[{value:'standard',label:'详情'},{value:'form',label:'表单'},{value:'long',label:'长内容'}]},
    {key:'footer',label:'操作区',options:[{value:'actions',label:'双按钮'},{value:'single',label:'单按钮'},{value:'none',label:'无操作区'}]},
    {key:'align',label:'操作对齐',options:[{value:'right',label:'右对齐'},{value:'left',label:'左对齐'}]}
  ],initialSelection:{variant:'overlay',size:'medium',modality:'modal',header:'basic',content:'form',footer:'actions',align:'right'},variantCoverage:['overlay','push'],invalidSelectionReason:invalidSelectionReason,isSelectionAllowed:function(s){return !invalidSelectionReason(s);},resolveSelection:resolveSelection,events:['b2b:drawer-close','b2b:drawer-action','b2b:drawer-tab-change'],slotSelector:'#drawer-slot'};

  function mountSpecimen(scope) {
    var root = scope || document;
    if (root.closest && root.closest('[data-component-api-docs-id="C-46"]')) return Promise.resolve([]);
    var card = root.matches && root.matches('article[data-component-card="C-46"]') ? root : root.querySelector && root.querySelector('article[data-component-card="C-46"]');
    if (!card) return Promise.resolve([]);
    var preview = card.querySelector(":scope > .component-preview");
    if (!preview) return Promise.resolve([]);
    docsRevision += 1;
    var current = docsRevision;
    var old = card.querySelector(':scope > .component-api-docs[data-component-api-docs-id="C-46"]');
    if (old) {
      docsApi.destroy(old);
      old.remove();
    }
    preview.hidden = true;
    preview.insertAdjacentHTML("afterend", docsApi.markup(docsConfig));
    var docs = preview.nextElementSibling;
    return docsApi.mount(docsConfig, docs).then(function (result) {
      return current === docsRevision ? result : [];
    });
  }

  document.addEventListener("b2b:specimens-rendered", function (event) {
    mountSpecimen(event.detail && event.detail.root ? event.detail.root : document);
  });
  D.registerComponent("C-46", { renderSpecimen: renderSpecimen, mountSpecimen: mountSpecimen });
})();
