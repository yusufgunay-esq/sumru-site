# Tern · Sumru

**The light browser for Windows 11.** Half the memory with ten tabs open, a tenth of the data on a news page, no account and no telemetry.

by [Yusuf Günay](https://yusufgunay-esq.github.io/). Site: [English](https://yusufgunay-esq.github.io/sumru-site/) · [Türkçe](https://yusufgunay-esq.github.io/sumru-site/tr/) · [Downloads](https://github.com/yusufgunay-esq/sumru-site/releases/latest)

<div align="center">

<img src="assets/img/icon-192.png" width="88" alt="The Sumru and Tern mark: a pale seabird over two bands of sea">

<img src="assets/img/en/yeni.webp" width="760" alt="Tern on its new tab at night: a sailboat on dark water under a low moon">

</div>

---

Tern is a browser for Windows 11 x64, and its argument is subtraction. It runs on the browser engine Windows 11 already ships, so pages are laid out and painted exactly as they are in the browser that came with the system. Everything it adds is spent on what it refuses to download and refuses to start: ads and trackers stopped inside the engine before they leave, tabs that sleep instead of eating memory, an account screen that does not exist, and a new tab page that asks nothing of a network.

This repository is the product site: English at `/`, Turkish at `/tr/`, where the browser is called **Sumru**. The source of the browser itself is a separate, private repository. This site is closed too: it is here to be read and to be served, not reused.

## The site shows numbers, not adjectives

Every speed and weight claim on the page comes from one measurement file, taken on one laptop against the browser Windows 11 provides, with clean profiles and a median of three runs on 22 November 2026:

| | Tern | Windows default |
|---|---|---|
| Ten restored tabs, idle | **317 MB** · 7 processes | 599 MB · 21 processes |
| A Turkish news front page, first 15 s | **3.3 MB** · 112 requests · 12 hosts | 47.5 MB · 560 requests · 180 hosts |
| The same front page, ready to read | **4.7 s** | 11.9 s |
| Cold window | **0.885 s** median | not compared here |

The page explains the method in its own words, links nothing to a private file, and says plainly where Tern is the wrong browser (other operating systems, a different engine, a cloud of ours, a store catalogue of extensions). That honesty is the design.

## How it is built

Static HTML, one small stylesheet, one small script. No framework, no bundler, no CDN, no analytics, no cookie, no third party request. Fonts are self-hosted WOFF2 (Instrument Serif, Instrument Sans, IBM Plex Mono, all SIL OFL 1.1, latin and latin-ext subsets so Turkish is drawn, not substituted). The screenshots are real frames captured from the app itself, light and dark, English and Turkish.

```
node araclar/build.mjs        # index.html, tr/index.html, 404.html, sitemap, llms.txt, robots, IndexNow key
```

The build writes both languages from one template in `araclar/build.mjs`, so they never drift, and injects the real weight of everything the site ships into the page's closing line.

### Screenshots

`araclar/kare-al.sh` starts the built app against a scratch profile (`TERN_VERI_KOKU`), draws the window itself and pastes the WebView2 page capture into it, because a screen copy on a busy machine catches whatever window happens to be in front. Run it from Git Bash with the app built in Release. Then convert the `-kare.png` files to WebP at 1180 px wide.

## Checks before shipping

```bash
node araclar/build.mjs
node <gunay-studio>/skills/monetizasyon/scripts/geo-seo-denet.mjs .      # 0 errors
node <gunay-studio>/skills/tasarim/scripts/serve.mjs . --port 4719
node <gunay-studio>/skills/tasarim/scripts/shoot.mjs http://127.0.0.1:4719/ --crawl --nav
node <gunay-studio>/skills/tasarim/scripts/audit.mjs http://127.0.0.1:4719/
```

Both language pages pass (2/2), with 0 console errors and 0 axe violations; on a throttled phone the LCP stays under 2.5 s and CLS is 0. The audit checks `og:image` at its absolute production URL, so it reports a failure until the site is live; the files are 1200×630 per language. Expected GEO warnings: no `aggregateRating` (there are no real reviews yet, and inventing one is not allowed) and the same for the 404 page.

## Publishing

GitHub Pages serves `main` from the repository root, so every push is a deploy. After a push, tell IndexNow about the two URLs (Bing feeds ChatGPT Search; Google is served by the sitemap and Search Console):

```bash
curl -s -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json' \
  -d '{"host":"yusufgunay-esq.github.io","key":"3d151448324b4563e511f733cb0412a4","keyLocation":"https://yusufgunay-esq.github.io/sumru-site/3d151448324b4563e511f733cb0412a4.txt","urlList":["https://yusufgunay-esq.github.io/sumru-site/","https://yusufgunay-esq.github.io/sumru-site/tr/"]}'
```

Still to do once, by hand: verify the hostname in Google Search Console and submit `sitemap.xml`.

## The browser, in one line

Free for personal use. Companies, public offices, schools and associations need an Organization License (400 TL or 12 USD per device per year, minimum five devices, thirty days of evaluation); schools and non profits may ask for a free one. No licence key phones home; the obligation is legal, not a popup. Downloaded builds are not code signed yet, so Windows may warn once: every release ships SHA-256 checksums.

## Known limits and what it does not do

- **Other operating systems.** Windows 11 x64 only.
- **A new rendering engine.** It drives the engine Windows 11 already ships, on purpose.
- **A cloud of ours.** Backup is an encrypted file in a folder you choose; whatever carries it cannot read it.
- **A store catalogue of extensions.** Chromium extensions install from a file, signature verified; there is no catalogue to browse.
- **An account, a feed, sponsored tiles or telemetry.** There is nothing to sign in to and nothing to switch off in a dashboard.

## Licence and attribution

The site, its text, drawings, screenshots and design are proprietary, All Rights Reserved, published for viewing only. Sumru, Tern and the logo are trademarks of Yusuf Günay. Nothing here may be copied, redistributed, rebuilt for distribution, used for a derivative product, or used to train an AI or machine learning model without written permission. See `LICENSE`.

The product's third party components, models and filter lists keep their own licences and are listed on the site itself under "What Tern stands on", and in full in `THIRD_PARTY_NOTICES.md` next to the executable. Fonts remain under the SIL Open Font License 1.1.

A browser by [Yusuf Günay](https://yusufgunay-esq.github.io/). © 2026. All rights reserved.
