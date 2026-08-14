(function loadLayoutContracts() {
  "use strict";
  var script = document.currentScript;
  var base = new URL("./", script.src);
  var tags = [];
  var version = "20260731-navigation-grid-v27";
  for (var index = 1; index <= 7; index += 1) {
    var id = "L-" + String(index).padStart(2, "0");
    tags.push('<script src="' + new URL(id + "/contract.js?v=" + version, base).href + '"><\/script>');
  }
  document.write(tags.join(""));
})();
