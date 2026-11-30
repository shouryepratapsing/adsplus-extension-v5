var CONFIG_KEY = "adsplus_cfg";
var controls = ["enabled"];
chrome.storage.local.get([CONFIG_KEY], function (stored) {
  var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
  document.getElementById("enabled").checked = config.enabled !== false;
});
function savePopupSettings() {
  chrome.storage.local.get([CONFIG_KEY], function (stored) {
    var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
    controls.forEach(function (id) {
      config[id] = document.getElementById(id).checked;
    });
    delete config.link;
    delete config.video;
    delete config.sticky;
    chrome.storage.local.set({ adsplus_cfg: config });
  });
}
controls.forEach(function (id) {
  document.getElementById(id).addEventListener("change", savePopupSettings);
});
document.getElementById("opts").addEventListener("click", function () {
  chrome.runtime.openOptionsPage();
});
