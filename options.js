var CONFIG_KEY = "adsplus_cfg";
var controls = ["enabled"];
function setStatus(message, error) {
  var el = document.getElementById("st");
  if (!el) return;
  el.textContent = message;
  el.style.color = error ? "#f87171" : "#10b981";
}
function loadConfig() {
  chrome.storage.local.get([CONFIG_KEY], function (stored) {
    var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
    controls.forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.checked = config.enabled !== false;
    });
  });
}
document.getElementById("save").addEventListener("click", function () {
  chrome.storage.local.get([CONFIG_KEY], function (stored) {
    var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
    controls.forEach(function (id) { config[id] = document.getElementById(id).checked; });
    // Preserve only the master switch; server policy controls all ad behaviour.
    delete config.ads;
    delete config.link;
    delete config.video;
    delete config.sticky;
    chrome.storage.local.set({ adsplus_cfg: config }, function () {
      setStatus(chrome.runtime.lastError ? chrome.runtime.lastError.message : "Saved. Ads are served by the Ads+ API.", !!chrome.runtime.lastError);
    });
  });
});
loadConfig();
