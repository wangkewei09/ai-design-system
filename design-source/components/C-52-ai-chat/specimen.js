(function(global){
  'use strict';
  var D=global.B2BDesignSource,A=D.componentApiDocs,mounted=null,observer=null,revision=0;
  var events=['input','send','stop','retry','copy','model-change','attachment-request','attachment-remove','history-toggle','conversation-select','new-conversation','resource-open'].map(function(n){return 'b2b:chat-'+n;});
  var config={id:'C-52',title:'AI聊天框',introduction:'用于 AI 助手、知识问答和工作侧栏。参考 Codex 的对话布局，通过参数配置历史记录、消息、工具状态、资源卡与输入区。',categories:[{name:'完整面板',description:'适合独立对话页面，新对话的欢迎语和建议居中，输入区始终位于底部。'},{name:'侧栏聊天',description:'适合与业务内容并排，保持完整消息与输入结构。'}],variants:[{key:'panel',label:'完整面板',category:'完整面板'},{key:'sidebar',label:'侧栏聊天',category:'侧栏聊天'}],variantCoverage:['panel','sidebar'],slotSelector:'#c52-chat-slot',controlsHeading:'选择聊天框的外观',controlsEyebrow:'样式与内容',initialSelection:{variant:'panel',size:'medium',state:'idle',content:'welcome',historyMode:'auto'},controlGroups:[
    {key:'variant',label:'形态',options:[{value:'panel',label:'完整面板'},{value:'sidebar',label:'侧栏聊天'}]},
    {key:'size',label:'尺寸',options:[{value:'small',label:'小'},{value:'medium',label:'中（默认）'},{value:'large',label:'大'}]},
    {key:'state',label:'状态',options:[{value:'idle',label:'默认'},{value:'generating',label:'生成中'},{value:'error',label:'错误'},{value:'disabled',label:'禁用'}]},
    {key:'historyMode',label:'历史记录',options:[{value:'auto',label:'自动（默认）'},{value:'open',label:'展开'},{value:'closed',label:'收起'}]},
    {key:'content',label:'内容',options:[{value:'welcome',label:'空白欢迎'},{value:'conversation',label:'消息对话'},{value:'code',label:'代码回复'},{value:'tools',label:'工具状态'},{value:'attachments',label:'附件'}]}
  ],events:events,showParameterDescriptions:true};
  config.resolveSelection=function(s){
    var history=[{id:'current',title:'组件样式优化',group:'今天'},{id:'dashboard',title:'数据看板布局调整',group:'今天'},{id:'buttons',title:'按钮与图标样式',group:'昨天'},{id:'loading',title:'加载状态与骨架屏',group:'昨天'},{id:'review',title:'产品需求梳理',group:'过去 7 天'}];
    var activeId=s.content==='welcome'?null:(Object.prototype.hasOwnProperty.call(s,'activeConversationId')?s.activeConversationId:'current');
    var selected=history.find(function(h){return h.id===activeId;});
    var reply='可以从以下三个方面调整：\n\n- **信息层级**：突出主要操作，让用户一眼找到重点。\n- **内容组织**：将相关内容放在一起，减少来回查找。\n- **状态反馈**：让每个操作都有明确的结果。';
    if(s.content==='code')reply='用一个简单的函数整理消息数据：\n\n```javascript\nconst messages = items.map(item => ({\n  id: item.id,\n  role: "assistant",\n  content: item.text\n}));\n```\n\n通过 `messages` 传入需要展示的内容。';
    var messages=s.content==='welcome'?[]:[{id:'user-1',role:'user',content:s.content==='code'?'帮我写一个整理消息的函数。':'帮我梳理一下这个页面的改进方向。'},{id:'assistant-1',role:'assistant',content:s.state==='generating'?'我会先查看页面结构，再梳理可以改进的地方。':reply}];
    if(messages.length&&selected&&activeId!=='current'&&s.content==='conversation'){messages[0].content='请帮我梳理'+selected.title+'。';messages[1].content='关于**'+selected.title+'**，可以先明确目标，再整理内容与操作，最后检查状态反馈。';}
    if(messages.length&&(s.content==='tools'||s.content==='conversation'))messages[1].tools=s.content==='tools'?[{id:'read',title:'查看页面结构',status:'success',detail:'已读取标题、内容和操作区域。'},{id:'analyze',title:'分析信息层级',status:'running',detail:'正在分析主要操作与内容分组。'},{id:'check',title:'检查响应式布局',status:'pending',detail:'等待前一步完成。'},{id:'fetch',title:'读取远程参考',status:'error',detail:'暂时无法读取参考内容。'}]:[{id:'read',title:'查看页面结构',status:s.state==='generating'?'running':'success',detail:'标题 → 主要操作 → 内容区 → 状态反馈'}];
    if(messages.length&&s.state!=='generating'){messages[1].elapsed='1分 25秒';if(s.content==='conversation')messages[1].resources=[{id:'preview',title:'网页预览',description:'网站',kind:'website'}];}
    if(s.state==='error')messages=messages.filter(function(m){return m.role==='user';});
    var props={variant:s.variant,size:s.size,title:selected?selected.title:'AI 助手',description:'一起把想法变成结果',messages:messages,value:s.draft!==undefined?s.draft:'',status:s.state==='disabled'?'idle':s.state,errorMessage:'暂时无法生成回复，请稍后重试。',model:s.model||'GPT-6 Astra 高',models:['GPT-6 Astra 高','通用模型'],attachments:s.attachments!==undefined?s.attachments:s.content==='attachments'?[{id:'doc',name:'颜色规范.sketch',kind:'file'},{id:'image',name:'页面参考.png',kind:'image'}]:[],placeholder:'随心输入，Enter 发送，Shift + Enter 换行',history:history,activeConversationId:activeId,historyMode:s.historyMode||'auto',suggestions:['帮我整理思路','分析一份文档','写一段代码'],disabled:s.state==='disabled'};
    return {label:s.variant==='panel'?'完整面板':'侧栏聊天',category:'AI聊天框',description:'新对话无会话标题和历史选中项；标题、说明和建议按钮居中，输入框位于底部。有消息后显示对话布局。',interaction:'历史切换与新建对话通过公开事件更新示例参数；生产数据由调用方维护。资源打开仅派发事件。',props:props,parameterKeys:Object.keys(props)};
  };
  function updatePreview(next){
    var docs=mounted;
    queueMicrotask(function(){if(docs&&docs===mounted&&docs.isConnected){var state=docs._componentApiDocsState;if(state&&state.instance)state.instance.update(config.resolveSelection(next).props);}});
    return next;
  }
  config.syncSelectionFromEvent=function(name,event,s){
    if(name==='b2b:chat-history-toggle')return Object.assign({},s,{historyMode:event.detail.historyMode});
    if(name==='b2b:chat-new-conversation')return updatePreview(Object.assign({},s,{content:'welcome',state:'idle',activeConversationId:null,draft:'',attachments:[],historyMode:mounted.querySelector('.source-ai-chat').getBoundingClientRect().width<=680?'closed':s.historyMode}));
    if(name==='b2b:chat-conversation-select'){
      var narrow=mounted.querySelector('.source-ai-chat').getBoundingClientRect().width<=680;
      return updatePreview(Object.assign({},s,{content:'conversation',state:'idle',activeConversationId:event.detail.id,draft:'',attachments:[],historyMode:narrow?'closed':s.historyMode}));
    }
    if(name==='b2b:chat-input')return Object.assign({},s,{draft:event.detail.value});
    if(name==='b2b:chat-model-change')return Object.assign({},s,{model:event.detail.model});
    if(name==='b2b:chat-attachment-remove')return Object.assign({},s,{attachments:event.detail.attachments});
    return null;
  };
  config.isSelectionAllowed=function(s){return s.content!=='welcome'||(s.state!=='generating'&&s.state!=='error');};
  config.invalidSelectionReason=function(){return '新对话尚未发送消息，没有生成中或失败状态。';};
  config.normalizeSelection=function(s,changed){if(changed==='content'){delete s.attachments;delete s.draft;delete s.activeConversationId;if(s.content==='welcome')s.state='idle';}return s;};
  async function mount(scope){var root=scope||document;if(root.closest&&root.closest('[data-component-api-docs-id="C-52"]'))return;var card=root.matches&&root.matches('article[data-component-card="C-52"]')?root:root.querySelector&&root.querySelector('article[data-component-card="C-52"]');if(!card)return;var preview=card.querySelector(':scope > .component-preview');if(!preview)return;var n=++revision;if(observer)observer.disconnect();if(mounted){A.destroy(mounted);mounted.remove();}preview.hidden=true;preview.insertAdjacentHTML('afterend',A.markup(config));mounted=preview.nextElementSibling;var docs=mounted;observer=new MutationObserver(function(){if(!docs.isConnected){A.destroy(docs);if(mounted===docs){mounted=null;observer.disconnect();}}});observer.observe(document.body,{childList:true,subtree:true});await A.mount(config,docs);if(n!==revision)A.destroy(docs);}
  D.registerComponent('C-52',{renderSpecimen:function(){return '';},mountSpecimen:mount});
  document.addEventListener('b2b:specimens-rendered',function(e){mount(e.detail&&e.detail.root||document);});
})(window);
