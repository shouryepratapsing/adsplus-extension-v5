# Ads+ Extension V5.1.3 — Staging test build

Manifest V3 test build for ChatGPT, Claude, and Gemini. This branch uses the Ads+ **staging API** and the custom user dashboard `https://user.adsplusprof.me`. It is not a production or browser-store release.

## Install for a friend test
1. Download this branch as a ZIP from the branch archive URL below.
2. Extract the ZIP on a desktop computer.
3. Open Chrome or Edge extensions settings and enable Developer Mode.
4. Choose **Load unpacked** and select the extracted extension folder.
5. Open the Ads+ extension popup and choose **Connect Ads+ account**.
6. Sign in on `user.adsplusprof.me` with the Google account to which rewards should belong.
7. Use the same browser installation when testing ChatGPT, Claude, and Gemini.

Branch archive: https://github.com/shouryepratapsing/adsplus-extension-v5/archive/refs/heads/staging-test-v5-1-3-account-link.zip

## Staging API flow
- Reads runtime flags from `GET /v1/config`.
- Registers a device using `POST /v1/devices/register`.
- Links the device to the signed-in user through `POST /v1/devices/link`.
- Requests sponsored links through `POST /v1/ads/serve`.
- Tracks clicks through the API `/go/{serve_id}` route.
- Records an impression after at least five seconds of visible sponsored placement via `POST /v1/ad-impressions`.

The popup can check account-link status and disconnect the current PC. Video and bottom/sticky ad modes are deliberately absent.

## Friend test checklist
1. Install the unpacked ZIP in desktop Chrome or Edge and switch **Extension ON**.
2. Click **Connect Ads+ account**. Sign in to `https://user.adsplusprof.me` with the Google account that should receive rewards.
3. Return to the extension popup and click **Check connection**. It must show that the account is connected.
4. Open `https://chatgpt.com`, submit a normal prompt, and look for the clearly labelled **Sponsored** link near the submitted message.
5. Keep that sponsored placement visible in the foreground tab for at least **5 seconds**. This is the verified-impression threshold.
6. Repeat on `https://claude.ai` and `https://gemini.google.com`, using the same browser installation.
7. Open the user dashboard and check **Earnings / Wallet**. Each verified ₹1 staging impression should create **₹0.65 pending** for the linked user; the ₹0.35 remainder is the platform share.
8. Click the sponsored link once to test redirect/click tracking.
9. After testing, open the extension popup and choose **Disconnect this PC**. Check connection status again.

## Test limits and expectations
- This temporary staging campaign is capped at **₹5 total**: at most five verified impressions at ₹1 each, across all testers/devices. Stop testing when five impressions are reached.
- The user's ₹0.65 per verified impression is **pending for 30 days**. It will not be immediately withdrawable. The staging test budget is not cash and no real UPI payment should be attempted.
- The campaign expires after 24 hours from its creation. If it has expired or the maximum budget is spent, no sponsored link will be returned.
- A click alone does not create an impression. The sponsored placement must remain visible for at least five seconds.
- For this first test, use desktop Chrome or Edge. The mobile selector detects a mobile viewport/user agent, but ordinary Chrome on Android does not load desktop Chrome extensions; test mobile only in a compatible extension-supporting browser.
- If the sponsored link does not appear, confirm the extension is ON, account is connected, the platform is enabled, the tab is foregrounded, and the campaign is still active. Do not use prompt contents as test data or share any private conversation.

## Important
Staging flags and campaigns are separate from production. No ad is shown while platform/mobile/link flags are disabled or there is no active eligible staging campaign. Do not submit this branch to Chrome Web Store or Firefox AMO.