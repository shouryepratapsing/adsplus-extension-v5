# Ads+ Extension V5.1.2

Manifest V3 browser extension for ChatGPT, Claude, and Gemini. The only ad format is a clearly labeled sponsored link.

## Install from source
1. Extract the Chrome ZIP bundle.
2. Open the browser's extensions page and enable Developer Mode if available.
3. Select **Load unpacked** and choose the extracted folder.
4. Open ChatGPT, Claude, or Gemini.

## Production API
The extension uses `https://api.adsplusprof.me` and reads `GET /v1/config` before serving. The server controls platform and mobile eligibility; missing/disabled flags fail closed.

- Registers a persistent extension device with `POST /v1/devices/register`.
- Requests an eligible sponsored link from `POST /v1/ads/serve`.
- Opens the server-tracked `/go/{serve_id}` destination.
- Records an impression only after the sponsored link remains visible for five seconds using `POST /v1/ad-impressions`.
- Shows no fallback/demo ad when the server is unavailable or there is no eligible campaign.

Ads+ does not read, change, or inspect user prompts or AI responses. Video ads, bottom/sticky ads, and referral/coupon features are not part of this release.

Production flags remain disabled until a real advertiser campaign and end-to-end verification are complete. A generated Firefox XPI bundle is unsigned and must be submitted to AMO for signing/review before distribution.
