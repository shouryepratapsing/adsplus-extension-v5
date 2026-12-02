'use strict';
var CONFIG_KEY = "adsplus_cfg";
var controls = ["enabled"];

function sendBackgroundMessage(type) {
  return new Promise(function (resolve, reject) {
    chrome.runtime.sendMessage({ type: type }, function (response) {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
        return;
      }
      if (!response || response.ok !== true) {
        reject(new Error(response && response.error ? response.error : "request_failed"));
        return;
      }
      resolve(response.data || {});
    });
  });
}

function setAccountStatus(message) {
  var el = document.getElementById("account-status");
  if (el) el.textContent = message;
}

function showAccountButtons(linked) {
  document.getElementById("account-connect").hidden = !!linked;
  document.getElementById("account-disconnect").hidden = !linked;
}

async function refreshAccountStatus() {
  setAccountStatus("Checking your Ads+ connection…");
  try {
    var status = await sendBackgroundMessage("ADSPLUS_GET_ACCOUNT_STATUS");
    if (status.linked) {
      setAccountStatus("Connected. Verified ad rewards from this PC will sync to your Ads+ account.");
      showAccountButtons(true);
    } else if (status.revoked) {
      setAccountStatus("This PC was disconnected. Connect again to sync rewards.");
      showAccountButtons(false);
    } else {
      setAccountStatus("Not connected. Connect and sign in with the same Google account you use in the Ads+ app.");
      showAccountButtons(false);
    }
  } catch (error) {
    setAccountStatus("Could not check connection: " + (error.message || "Please try again."));
    showAccountButtons(false);
  }
}

document.getElementById("account-connect").addEventListener("click", async function () {
  var button = this;
  button.disabled = true;
  setAccountStatus("Opening secure Ads+ sign-in…");
  try {
    await sendBackgroundMessage("ADSPLUS_CONNECT_ACCOUNT");
    setAccountStatus("Sign in with Google in the opened tab. Use the same account as your Ads+ app.");
  } catch (error) {
    setAccountStatus(error.message || "Could not open the sign-in page.");
  } finally {
    button.disabled = false;
  }
});

document.getElementById("account-disconnect").addEventListener("click", async function () {
  var button = this;
  button.disabled = true;
  try {
    await sendBackgroundMessage("ADSPLUS_DISCONNECT_ACCOUNT");
    setAccountStatus("This PC has been disconnected from your Ads+ account.");
    showAccountButtons(false);
  } catch (error) {
    setAccountStatus(error.message || "Could not disconnect this PC.");
  } finally {
    button.disabled = false;
  }
});

document.getElementById("account-refresh").addEventListener("click", refreshAccountStatus);

chrome.storage.local.get([CONFIG_KEY], function (stored) {
  var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
  document.getElementById("enabled").checked = config.enabled !== false;
});

document.getElementById("enabled").addEventListener("change", function () {
  chrome.storage.local.get([CONFIG_KEY], function (stored) {
    var config = stored && stored[CONFIG_KEY] ? stored[CONFIG_KEY] : {};
    config.enabled = document.getElementById("enabled").checked;
    delete config.link;
    delete config.video;
    delete config.sticky;
    chrome.storage.local.set({ adsplus_cfg: config });
  });
});

document.getElementById("opts").addEventListener("click", function () {
  chrome.runtime.openOptionsPage();
});

refreshAccountStatus();
