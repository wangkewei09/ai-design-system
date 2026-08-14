(function registerNavigationMenuProductionApi(global) {
  "use strict";

  var runtime = global.B2B && global.B2B.components && global.B2B.components.runtime;
  var source = global.B2BDesignSource && global.B2BDesignSource.navigationMenuSource;
  if (!runtime) throw new Error("C-12 renderer requires components/runtime/core.js");
  if (!source) throw new Error("C-12 renderer requires C-12-navigation-menu/source.js");

  runtime.define({
    id: "C-12",
    name: "navigationMenu",
    styles: ["shared/popup-layout.css", "C-01-button-overview/styles.css", "C-02-basic-button/styles.css", "C-04-icon-button/styles.css", "C-08-dropdown-menu/styles.css", "C-16-scrollbar/styles.css", "C-32-avatar/styles.css", "C-33-badge/styles.css", "C-12-navigation-menu/styles.css"],
    contract: global.B2B.components.contracts && global.B2B.components.contracts["C-12"],
    api: global.B2B.components.apiSchemas && global.B2B.components.apiSchemas["C-12"],
    create: source.create
  });
})(window);
