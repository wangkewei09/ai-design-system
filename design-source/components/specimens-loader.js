(function loadComponentSpecimens() {
  "use strict";
  var base = new URL("./", document.currentScript.src);
  var version = document.currentScript.dataset.version || "";
  window.B2BDesignSource.componentManifest.forEach(function (component) {
    if (component.id === "C-18") {
      var sourceUrl = new URL(component.directory + "/source.js", base);
      if (version) sourceUrl.searchParams.set("v", version);
      document.write('<script src="' + sourceUrl.href + '"><\/script>');
    }
    var specimenUrl = new URL(component.directory + "/specimen.js", base);
    if (version) specimenUrl.searchParams.set("v", version);
    document.write('<script src="' + specimenUrl.href + '"></script>');
  });
})();
