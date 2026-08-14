(function loadComponentContracts() {
  "use strict";
  var base = new URL("./", document.currentScript.src);
  var version = document.currentScript.dataset.version || new URL(document.currentScript.src).searchParams.get("v") || "";
  window.B2BDesignSource.componentManifest.forEach(function (component) {
    var contractUrl = new URL(component.directory + "/contract.js", base);
    if (version) contractUrl.searchParams.set("v", version);
    document.write('<script src="' + contractUrl.href + '"></script>');
  });
})();
