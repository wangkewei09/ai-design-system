(function(global){
  'use strict';
  var components=global.B2B.components,R=components.runtime,S=global.B2BDesignSource.aiChatSource;
  R.define({id:'C-52',name:'aiChat',styles:['C-49-alert/styles.css','C-52-ai-chat/styles.css','C-23-select/styles.css','C-04-icon-button/styles.css','C-06-split-button-menu-button/styles.css','C-08-dropdown-menu/styles.css','C-02-basic-button/styles.css','shared/popup-layout.css'],create:function(input){
    var source=S.create(input),root=source.element;
    root.setAttribute('data-component-reference','C-52');root.setAttribute('data-component-renderer','aiChat');
    return R.createInstance(root,{update:function(next){source.update(next);},validate:function(){var errors=source.validate();if(root.closest('.component-spec-board,.specimen-cell,.specimen-stage'))errors.push('C-52 must mount outside specimen board');if(root.querySelectorAll('textarea').length!==1)errors.push('C-52 requires exactly one composer');return errors;},onDestroy:function(){source.destroy();}});
  }});
})(window);
