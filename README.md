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

## Important
Staging flags and campaigns are separate from production. No ad is shown while platform/mobile/link flags are disabled or there is no active eligible staging campaign. Do not submit this branch to Chrome Web Store or Firefox AMO.
