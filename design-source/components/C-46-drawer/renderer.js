(function registerDrawerRenderer(global) {
  "use strict";
  var components=global.B2B.components, runtime=components.runtime;
  function assertProps(p){
    runtime.assertEnum(p.variant,['overlay','push'],'C-46 variant');
    runtime.assertEnum(p.size,['small','medium','large'],'C-46 size');
    runtime.assert(p.variant!=='push' || (p.size==='small' && !p.modal),'C-46 push requires small and nonmodal');
    runtime.assert(p.title.trim().length>0,'C-46 title cannot be empty');
    runtime.assert(!p.actions || p.primary.trim().length>0,'C-46 primary cannot be empty');
    function entries(list,keys,name){
      runtime.assert(Array.isArray(list),'C-46 '+name+' must be an array');
      var ids=new Set();list.forEach(function(item){runtime.assert(item && typeof item==='object' && !Array.isArray(item),'C-46 invalid '+name+' item');Object.keys(item).forEach(function(k){runtime.assert(keys.includes(k),'C-46 unknown '+name+' field '+k);runtime.assert(typeof item[k]==='string','C-46 '+name+'.'+k+' must be string');});runtime.assert(item.id && item.label && !ids.has(item.id),'C-46 '+name+' requires unique id and label');ids.add(item.id);});
    }
    entries(p.fields,['id','label','value','placeholder'],'fields');entries(p.tabs,['id','label','content'],'tabs');entries(p.headerActions,['id','label','icon'],'headerActions');
    runtime.assert(!p.fields.length || !p.tabs.length,'C-46 fields and tabs are mutually exclusive');
    runtime.assert(!p.activeTabId || p.tabs.some(function(t){return t.id===p.activeTabId;}),'C-46 activeTabId must match tabs');
  }
  components.canonicalAdapter.define({
    id:'C-46',name:'drawer',rawProps:true,
    defaults:{size:'medium',modal:true,title:'抽屉标题',body:'',description:'',avatarText:'',tag:'',fields:[],tabs:[],activeTabId:'',headerActions:[],closable:true,actions:true,align:'right',primary:'确认',secondary:'取消'},
    styles:['C-41-tabs/styles.css','C-33-badge/styles.css','C-01-button-overview/styles.css','C-04-icon-button/styles.css','C-46-drawer/styles.css','C-10-color-picker/styles.css','C-02-basic-button/styles.css','C-21-input/styles.css','C-32-avatar/styles.css','C-42-tag/styles.css'],
    render:function(p,h){assertProps(p);return h.drawerSpec(Object.assign({},p,{rebuilt:true,mode:p.variant,tagText:p.tag}));},
    bind:function(root,p){return global.B2BDesignSource.componentSpecimenHelpers.bindDrawer(root,p,function(event,detail){runtime.emit(root,event,detail);});},
    update:function(){runtime.assert(false,'C-46 drawer does not support update(); destroy and recreate the instance');},
    validate:function(root,p){var errors=[],drawer=root.querySelector(':scope > .source-drawer');
      if(!root.matches('.source-drawer-stage.is-'+p.variant))errors.push('C-46 stage mode mismatch');
      if(!drawer || !drawer.classList.contains('is-'+p.size))errors.push('C-46 size mismatch');
      if(!drawer || !drawer.querySelector(':scope > header') || !drawer.querySelector(':scope > main'))errors.push('C-46 fixed header/main missing');
      if(Boolean(drawer.querySelector(':scope > footer'))!==p.actions)errors.push('C-46 footer mismatch');
      if(Boolean(drawer.querySelector('[data-drawer-close]'))!==p.closable)errors.push('C-46 close mismatch');
      if(root.querySelectorAll('[data-drawer-field]').length!==p.fields.length)errors.push('C-46 fields mismatch');
      if(root.querySelectorAll('[data-component-renderer="tabs"]').length!==(p.tabs.length?1:0))errors.push('C-46 requires exactly one C-41 Tabs instance when configured');
      if(p.tabs.length && (!drawer.querySelector('header [data-component-renderer="tabs"]') || drawer.querySelectorAll('main [role="tabpanel"]').length!==p.tabs.length))errors.push('C-46 Tabs navigation belongs in header and panels in main');
      return errors;
    }
  });
})(window);
