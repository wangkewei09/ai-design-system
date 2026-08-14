(function loadTemplateContracts() {
  "use strict";
  var script = document.currentScript;
  var base = new URL("./", script.src);
  var tags = [];
  var version = "20260731-template-cleanup-v3";
  for (var index = 1; index <= 14; index += 1) {
    var directory = "T-" + String(index).padStart(2, "0");
    tags.push('<script src="' + new URL(directory + "/contract.js?v=" + version, base).href + '"><\/script>');
  }
  document.write(tags.join(""));
})();
