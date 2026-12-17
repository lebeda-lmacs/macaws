# Macaws Infotech — comprehensive production audit

**Date:** 17 December 2026. **Production target:** https://macaws-website-omega.vercel.app/  
**Local source:** `D:\macaws-website`. **Verdict:** **NEEDS IMPROVEMENT**.

## A. Executive summary

Production is operational: ten content pages return 200, the job landing route redirects to Career, and all thirteen requested legacy aliases resolve. Tested navigation, sliders, accordions, galleries, informational dialogs, video playback and back-to-top worked. Visitor forms are intentionally absent and were not classified as missing functionality.

Twenty real Google Lighthouse audits completed against the Vercel deployment. The unweighted performance averages were **80.9 mobile** and **97.8 desktop**; ranges were **69–91 mobile** and **95–100 desktop**. Homepage mobile LCP was **8.378 seconds**, with **7,719,385 bytes** transferred and the hero video identified as LCP. All ten mobile lab LCP values exceeded 2.5 seconds; all desktop values met that target. All lab CLS values were below 0.019. Actual INP/field Core Web Vitals were unavailable.

Confirmed launch concerns include two broken footer legal links, contrast failures on four pages, invalid statistic ARIA, missing descriptions on every content route, unfinished template content and a minor 320px footer overlap. The register contains **1 High, 8 Medium, 7 Low and 4 Informational findings**, including opportunities and limitations. No Critical issue was confirmed.

HTTPS, HSTS, MIME protection, framing protection and restrictive origin controls are present. Inline script/style CSP allowances are a hardening opportunity, not demonstrated XSS. The local production dependency audit found zero advisories; the full local tree found one Moderate advisory affecting development-only semver copies.

**Custom-domain recommendation:** resolve or explicitly accept the media, broken navigation, accessibility and content findings before public launch. Decide the permanent-domain SEO/indexing policy before connecting the custom domain. Availability alone does not establish launch readiness.

## B. Testing methodology

### Scope, tools and conditions

All production HTTP, browser, performance, security, SEO and network measurements target **https://macaws-website-omega.vercel.app**. No PHP-site measurements are included. The separate PHP site was not needed for this production audit. Local findings are distinguished from deployed observations; no authenticated deployment-to-Git SHA mapping was available.

The initial project status was clean. A baseline path/length/SHA-256 fingerprint covered **26,554 existing files**, including Git metadata, source, assets, dependencies and existing build output. Combined baseline SHA-256:

```text
718f212898e66839f8cb8291f6d38be8948fe3ce276a82ad9afc555ae2dc0c08
```

- Windows; Node **22.18.0**; isolated headless Microsoft Edge **159.0.4402.55**, controlled with Chrome DevTools Protocol.
- Actual **Google Lighthouse 13.6.0**, using Edge DevTools' bundled Lighthouse worker through a CDP bridge. No package installation. Accessibility engine **axe-core 4.14.0**.
- Twenty sequential Lighthouse runs, one per route/profile, approximately **07:02–07:08 UTC / 12:32–12:38 IST**. No concurrent browser test workload. Storage/cache reset enabled; prior HTTP checks had warmed some CDN entries. These are not guaranteed first-ever edge visits.
- Mobile: Moto G Power emulation, **412×823, DPR1.75**; simulated RTT **150ms**, throughput **1,638.4 Kbps**, **4× CPU slowdown**.
- Desktop: **1350×940, DPR1**; simulated RTT **40ms**, throughput **10,240 Kbps**, **1× CPU**.
- Throttling method: **simulate**. Default configuration UA text mentions Chrome136, but actual recorded host/network engine was Chrome/Edge159. Pilot host benchmark index: **2073.5**.
- Bundled DevTools default `ignoreStatusCode=true` retained; independent HTTP checks confirmed every scored content route was 200 at the expected destination. No 404 page was scored as content.
- Safe GET/HEAD sweeps, HTML and header inspection, Navigation/Resource Timing, TLS checks, source/lockfile/existing-output analysis, read-only npm audit, ESLint and TypeScript.
- **90 responsive page checks:** ten content routes × nine widths; **27 additional dialog-fit checks**; an Android touch-emulation tap/swipe test; seven temporary screenshots visually reviewed.
- Browser profile, screenshots, scripts, caches and JSON evidence were stored only in an audit-owned external OS temporary directory, then consolidated into this report and cleaned up. No other repository artifacts were created.

PageSpeed Insights API returned **429 RESOURCE_EXHAUSTED**, daily quota limit 0. This did not prevent the twenty actual Lighthouse runs. No authenticated CrUX, Search Console, RUM, private Vercel dashboard or physical mobile device was available.

Read-only local verification:

```text
node node_modules/eslint/bin/eslint.js . --max-warnings=0 --no-cache
node node_modules/typescript/bin/tsc --noEmit --incremental false
npm audit --json [cache/logs outside repository]
npm audit --omit=dev --json [cache/logs outside repository]
```

ESLint and TypeScript passed. The full npm audit returned its expected advisory result. No build/dev/typegen command, auto-fix, formatter, dependency change, commit, push, deployment, form submission or external communication was performed.

## C. Route inventory

Every path below is on the Vercel target. “Headers ms” is elapsed client time to response headers per hop in the sequential Node GET sweep, not isolated server execution. Total includes download and sums recorded hop durations. All successful content destinations were subsequently rendered and checked at nine viewport widths.

| Requested path | Status chain | Final path | Headers ms per hop | Sum total ms | Browser rendering |
|---|---|---|---|---|---|
| / | 200 | / | 275.9 | 285.4 | Expected destination renders |
| /about | 200 | /about | 44.3 | 46.4 | Expected destination renders |
| /industries | 200 | /industries | 623.3 | 626.7 | Expected destination renders |
| /contact | 200 | /contact | 518.4 | 524.7 | Expected destination renders |
| /solutions | 200 | /solutions | 464.2 | 474.4 | Expected destination renders |
| /network-security | 200 | /network-security | 496.5 | 502.0 | Expected destination renders |
| /services | 200 | /services | 495.1 | 499.3 | Expected destination renders |
| /media | 200 | /media | 503.1 | 507.0 | Expected destination renders |
| /technology-partners | 200 | /technology-partners | 484.8 | 497.7 | Expected destination renders |
| /career | 200 | /career | 500.0 | 503.8 | Expected destination renders |
| /job-details | 307 → 200 | /career | 715.8 → 147.1 | 868.0 | Expected destination renders |
| /index.php | 308 → 200 | / | 36.4 → 56.0 | 99.7 | Expected destination renders |
| /about.php | 308 → 200 | /about | 37.0 → 60.3 | 104.3 | Expected destination renders |
| /industries.php | 308 → 200 | /industries | 35.0 → 50.5 | 89.5 | Expected destination renders |
| /contact.php | 308 → 200 | /contact | 33.7 → 86.9 | 124.6 | Expected destination renders |
| /solutions1 | 308 → 200 | /solutions | 38.2 → 35.6 | 79.9 | Expected destination renders |
| /solutions1.php | 308 → 200 | /solutions | 34.6 → 125.8 | 165.2 | Expected destination renders |
| /solutions.php | 308 → 200 | /network-security | 35.9 → 42.4 | 83.1 | Expected destination renders |
| /network-security.php | 308 → 200 | /network-security | 34.2 → 40.1 | 81.6 | Expected destination renders |
| /services.php | 308 → 200 | /services | 46.8 → 37.0 | 88.3 | Expected destination renders |
| /media.php | 308 → 200 | /media | 37.2 → 40.4 | 83.0 | Expected destination renders |
| /technology-partners.php | 308 → 200 | /technology-partners | 37.9 → 39.4 | 85.6 | Expected destination renders |
| /career.php | 308 → 200 | /career | 36.2 → 42.9 | 84.1 | Expected destination renders |
| /job-details.php | 308 → 307 → 200 | /career | 32.1 → 286.4 → 38.6 | 359.4 | Expected destination renders |

Important distinctions:

- `/solutions.php` maps to **/network-security** in the actual configured legacy mapping; `/solutions1` and `/solutions1.php` map to **/solutions**. Naming alone was not used to assume equivalence.
- `/job-details.php` has two redirects, 308 then 307; destination works, but an extra network hop remains.
- **/job-details/[id] was not tested with an invented ID.** Local jobs are empty and production Career has no genuine vacancy link. Valid-record behavior remains unverified.
- Ten content destinations plus the job landing route cover eleven implemented route families; route counts alone do not establish content parity.

Auxiliary routes:

| Path | HTTP | Headers ms | Assessment |
|---|---|---|---|
| /privacy-policy | 404 | 41.6 | Broken visible footer destination |
| /terms-of-service | 404 | 36.7 | Broken visible footer destination |
| /audit-not-found | 404 | 59.4 | Expected real 404; noindex |
| /robots.txt | 404 | 40.1 | Discovery endpoint absent |
| /sitemap.xml | 404 | 35.7 | Discovery endpoint absent |
| /favicon.ico | 404 | 31.5 | Conventional path missing; explicit PNG works |
| /assets/images/favicons/favicon.png | 200 | 282.7 | Configured icon loads |
| /assets/images/favicons/apple-touch-icon.png | 200 | 272.2 | Configured icon loads |
| /assets/images/favicons/site.webmanifest | 404 | 38.4 | Optional manifest not configured |

No unexpected content-route 500 or missing resource was observed. The two legal paths were the broken internal destinations encountered during browser navigation/scrolling. This is not an exhaustive enumeration of all possible unlinked URLs.

## D. Performance results

These are **laboratory values**, not real-user percentiles. Scores are 0–100. FCP/LCP/SI/TTI are seconds; TBT is milliseconds. TTI is Lighthouse's supplied `interactive` metric, not actual INP.

| Route | Profile | Perf | A11y | Best practices | SEO | FCP s | LCP s | TBT ms | CLS | SI s | TTI s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | desktop | 95 | 93 | 100 | 91 | 0.316 | 1.151 | 19.0 | 0.0011 | 1.746 | 1.151 |
| / | mobile | 69 | 93 | 100 | 91 | 1.137 | 8.378 | 290.5 | 0.0000 | 1.936 | 8.587 |
| /about | desktop | 97 | 96 | 100 | 91 | 0.285 | 0.736 | 24.0 | 0.0114 | 1.637 | 0.736 |
| /about | mobile | 78 | 96 | 100 | 91 | 0.993 | 3.729 | 388.0 | 0.0000 | 4.023 | 3.749 |
| /career | desktop | 100 | 96 | 100 | 91 | 0.273 | 0.736 | 6.5 | 0.0067 | 0.445 | 0.744 |
| /career | mobile | 81 | 96 | 100 | 91 | 0.933 | 3.558 | 397.0 | 0.0189 | 1.255 | 3.566 |
| /contact | desktop | 98 | 100 | 100 | 91 | 0.276 | 0.609 | 3.0 | 0.0043 | 1.550 | 0.609 |
| /contact | mobile | 90 | 100 | 100 | 91 | 0.935 | 2.756 | 232.5 | 0.0000 | 3.868 | 2.769 |
| /industries | desktop | 97 | 100 | 100 | 91 | 0.276 | 0.778 | 10.5 | 0.0026 | 1.603 | 0.787 |
| /industries | mobile | 81 | 100 | 100 | 91 | 0.937 | 3.799 | 268.0 | 0.0000 | 3.998 | 3.881 |
| /media | desktop | 100 | 100 | 100 | 91 | 0.273 | 0.764 | 1.0 | 0.0022 | 0.624 | 0.764 |
| /media | mobile | 87 | 100 | 100 | 91 | 0.933 | 4.042 | 68.0 | 0.0051 | 1.436 | 4.061 |
| /network-security | desktop | 98 | 96 | 100 | 91 | 0.284 | 0.607 | 13.0 | 0.0029 | 1.629 | 0.629 |
| /network-security | mobile | 84 | 96 | 100 | 91 | 0.955 | 2.922 | 377.0 | 0.0000 | 3.990 | 3.005 |
| /services | desktop | 99 | 100 | 100 | 91 | 0.278 | 0.683 | 0.5 | 0.0027 | 1.054 | 0.711 |
| /services | mobile | 91 | 100 | 100 | 91 | 0.934 | 3.034 | 140.0 | 0.0000 | 4.001 | 3.260 |
| /solutions | desktop | 95 | 100 | 100 | 91 | 0.286 | 1.263 | 11.0 | 0.0028 | 1.620 | 1.271 |
| /solutions | mobile | 73 | 100 | 100 | 91 | 0.982 | 4.462 | 385.0 | 0.0000 | 4.193 | 4.462 |
| /technology-partners | desktop | 99 | 100 | 100 | 91 | 0.284 | 0.911 | 13.0 | 0.0022 | 0.368 | 0.933 |
| /technology-partners | mobile | 75 | 100 | 100 | 91 | 0.971 | 4.725 | 357.0 | 0.0045 | 1.489 | 4.815 |

CPU and transfer diagnostics:

| Route | Profile | Main-thread ms | JS execution ms | Long tasks | Transfer B | JS B | CSS B | Requests |
|---|---|---|---|---|---|---|---|---|
| / | desktop | 744.1 | 248.4 | 2 | 5477666 | 169318 | 16846 | 79 |
| / | mobile | 2347.9 | 527.8 | 8 | 7719385 | 164941 | 9339 | 45 |
| /about | desktop | 600.4 | 199.0 | 3 | 862095 | 170285 | 16247 | 57 |
| /about | mobile | 1970.8 | 558.7 | 7 | 843258 | 165351 | 11689 | 30 |
| /career | desktop | 486.5 | 189.4 | 1 | 613050 | 169517 | 16220 | 46 |
| /career | mobile | 1755.4 | 559.8 | 7 | 590143 | 165327 | 12314 | 27 |
| /contact | desktop | 462.0 | 178.8 | 1 | 461549 | 169742 | 16222 | 46 |
| /contact | mobile | 1527.9 | 551.7 | 5 | 436397 | 165595 | 10147 | 27 |
| /industries | desktop | 567.9 | 195.1 | 2 | 935290 | 169696 | 16610 | 61 |
| /industries | mobile | 1753.3 | 530.6 | 5 | 821134 | 165633 | 10964 | 32 |
| /media | desktop | 439.1 | 140.5 | 1 | 723531 | 169914 | 16633 | 48 |
| /media | mobile | 1514.7 | 554.9 | 4 | 701061 | 166759 | 12294 | 25 |
| /network-security | desktop | 538.3 | 167.7 | 2 | 628411 | 172537 | 16609 | 47 |
| /network-security | mobile | 1928.4 | 590.7 | 6 | 610599 | 168926 | 12315 | 26 |
| /services | desktop | 423.7 | 166.0 | 1 | 646203 | 169833 | 16497 | 46 |
| /services | mobile | 1606.0 | 634.8 | 4 | 636438 | 166993 | 12473 | 29 |
| /solutions | desktop | 573.1 | 216.5 | 1 | 2850142 | 172135 | 16242 | 66 |
| /solutions | mobile | 2214.2 | 684.2 | 6 | 2822948 | 169015 | 12457 | 41 |
| /technology-partners | desktop | 563.1 | 243.8 | 1 | 917815 | 171482 | 16284 | 81 |
| /technology-partners | mobile | 2604.1 | 944.6 | 7 | 896605 | 166505 | 12306 | 63 |

Totals reflect the Lighthouse collection window, including observed media ranges and prefetch activity. Viewport, media timing and responsive delivery cause mobile/desktop differences; totals do not imply that the full 38MB corporate video was always fetched.

All twenty runs had no run warnings or failed-resource rows during initial collection. Later scrolling exposed legal-link prefetch errors; section M records those separately. Main-thread work matters on slower CPUs, but media is the homepage's clearest critical bottleneck. Necessary render-blocking CSS is present: shared homepage mobile CSS transferred **9,339B**, decoded **37,170B**. Its existence alone is not a defect.

## E. Core Web Vitals

| Metric | Good target | Observed evidence | Conclusion |
|---|---|---|---|
| LCP | ≤2.5s | Mobile 2.756–8.378s; desktop 0.607–1.263s | All mobile lab values miss; all desktop lab values meet |
| CLS | ≤0.1 | All twenty lab values <0.019 | All lab values meet |
| INP | ≤200ms | No verified field dataset | Unavailable; no field pass claim |
| TBT diagnostic | Common lab guidance ≤200ms | Mobile 68–397ms; 8/10 above 200ms | Not equivalent to real-user INP |

No field Core Web Vitals verdict is possible. [Web Vitals measurement guidance](https://web.dev/articles/vitals-measurement-getting-started) distinguishes real-user metrics from lab testing; [Lighthouse TBT guidance](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time) explains the diagnostic. No real-user INP was inferred from TBT.

## F. Loading and network timings

Initial ten route header times ranged **44.3–623.3ms**. Homepage was 275.9ms HIT and About 44.3ms HIT. Eight routes reported PRERENDER with approximately 464–623ms. This demonstrates cache/state variation, not a proven application cold start.

Repeated GETs:

| Route | Headers ms | Total ms | Edge |
|---|---|---|---|
| / | 48.1 | 55.1 | HIT |
| /contact | 43.9 | 45.9 | HIT |
| /network-security | 42.6 | 45.6 | HIT |

One fresh curl8.13.0/Schannel homepage GET recorded DNS **23.436ms**, TCP **6.160ms**, TLS **61.485ms**, first byte from start **132.470ms**, HTML download **20.322ms**, total **152.792ms**; HTTP200 and successful certificate validation. That client used HTTP/1.1; independent browser/TLS checks show HTTP/2 support.

Warm unthrottled browser navigations at 390px, reusing connections/cache:

| Route | Request TTFB ms | Headers from nav ms | HTML download ms | DOMContentLoaded ms | Load ms | Encoded HTML B | Decoded HTML B |
|---|---|---|---|---|---|---|---|
| / | 26.3 | 33.4 | 7.9 | 95.2 | 541.7 | 10252 | 90882 |
| /about | 27.6 | 34.1 | 6.2 | 90.9 | 215.1 | 10687 | 68422 |
| /industries | 26.5 | 31.3 | 7.1 | 77.7 | 239.7 | 6137 | 43723 |
| /contact | 26.8 | 33.8 | 5.0 | 77.5 | 158.5 | 5955 | 34791 |
| /solutions | 26.3 | 37.9 | 6.3 | 70.3 | 235.4 | 8209 | 75566 |
| /network-security | 26.4 | 32.6 | 10.4 | 90.5 | 168.7 | 6511 | 85335 |
| /services | 26.8 | 38.7 | 14.6 | 122.2 | 218.4 | 6092 | 36151 |
| /media | 26.2 | 35.5 | 5.6 | 77.2 | 151.8 | 5728 | 50240 |
| /technology-partners | 27.4 | 38.0 | 7.2 | 101.5 | 346.3 | 9582 | 126678 |
| /career | 26.9 | 33.0 | 20.0 | 85.3 | 156.5 | 5631 | 30650 |

DNS/connect/TLS entries were zero for reused connections, not zero cold-connection cost. DCL/load do not measure hydration completion or all below-fold media.

Homepage mobile raw collection waterfall examples, **unthrottled collection timings**, distinct from Lighthouse simulated metric values:

| Resource | Type | Start ms | End ms | Transfer B | HTTP |
|---|---|---|---|---|---|
| / | Document | 0.0 | 164.0 | 11001 | 200 |
| /_next/static/immutable/chunks/0-hnuhqfskn1-.css | Stylesheet | 224.7 | 278.7 | 9339 | 200 |
| /_next/static/immutable/chunks/220yihr713_el.js | Script | 224.8 | 531.1 | 4382 | 200 |
| /_next/static/immutable/chunks/2siv79qb9uxm0.js | Script | 224.9 | 279.0 | 8127 | 200 |
| /_next/static/immutable/chunks/3histzk7cowt4.js | Script | 225.0 | 684.4 | 47347 | 200 |
| /_next/static/immutable/chunks/116cbcpp62ppl.js | Script | 225.1 | 329.3 | 74299 | 200 |
| /_next/static/immutable/chunks/turbopack-19dr8k-3m82lf.js | Script | 225.2 | 281.8 | 4557 | 200 |
| /_next/static/immutable/chunks/24n-y3j3zvsi4.js | Script | 225.2 | 332.1 | 7929 | 200 |
| /_next/static/immutable/chunks/2ctnq3cuac4ka.js | Script | 225.3 | 308.7 | 11289 | 200 |
| /_next/static/immutable/chunks/30rdlp0uc95_4.js | Script | 225.4 | 348.2 | 7011 | 200 |
| /videos/Macaw1.mp4 | Media | 239.9 | 1832.7 | 3316193 | 206 |
| /assets/videos/corporate-video.mp4 | Media | 241.8 | 460.4 | 2425491 | 206 |
| /fonts/nunito-sans.woff2 | Font | 300.0 | 781.4 | 31387 | 200 |
| /fonts/saira.woff2 | Font | 300.4 | 776.5 | 33064 | 200 |

Shared CSS/JS are followed by hero and corporate-video requests, fonts and other images. The video LCP competes with below-fold media. Exact hydration completion was not separately instrumented; main-thread diagnostics and successful interactions do not supply that duration.

Browser requests reported **h2**; HTML/JS/CSS samples used **Brotli**. MP4 **206** range requests are normal. HTTP/3 was not measured. Vercel IDs indicated **bom1**; no multi-region infrastructure or global percentile conclusion was available.

## G. Image and media audit

Major observed production deliveries:

| Resource / usage | Delivered format | Size / delivery evidence | Assessment |
|---|---|---|---|
| /videos/Macaw1.mp4 — hero | video/mp4 | 3,313,916B file; mobile transfer 3,316,193B | Autoplay LCP; dominant critical media |
| /assets/videos/corporate-video.mp4 | video/mp4 | 38,067,745B full; 2,425,491B mobile initial transfer | preload=metadata still transferred substantial data |
| /videos/slider1.jpg — hidden slide | image/jpeg | 363,578B file; 363,955B mobile transfer | Downloaded despite initial video slide |
| /videos/slider2.jpg — hidden slide | JPEG | 353,823B mobile transfer | Additional initial hero image cost |
| /assets/images/services/endpoint-security.png | PNG | 307,820B mobile home transfer | Raw CSS media, no responsive optimizer |
| /assets/images/services/network-security.png | PNG | 245,296B mobile home transfer | Raw CSS media |
| /assets/images/services/server-security.png | PNG | 232,595B mobile home transfer | Raw CSS media |
| /assets/images/resources/corporate-video.jpg | JPEG | 102,713B mobile transfer; 1920×1080 | Potential oversized mobile poster |
| Solutions backgrounds/illustrations | Mixed raw source formats | 2,822,948B mobile page total; estimated image savings 1,524KiB | Largest non-video image opportunity |
| Partners banner / pattern | Source background images | 424,178B / 90,828B mobile transfers | Estimated image savings 287KiB |
| About background variants | image/webp | 1920×1097 / 78,748B; 3840×2194 / 177,118B | Already converted; high-DPR handset selects larger variant |
| Next Image logo w640 q75 | image/webp | 17,580B; Vary: Accept; responsive srcset | Optimizer working |
| /fonts/nunito-sans.woff2 | font/woff2 | 31,076B | Local, font-display: swap |
| /fonts/saira.woff2 | font/woff2 | 32,888B | Local, font-display: swap |
| /downloads/corporate-profile.pdf | application/pdf | 1,418,752B; 200; %PDF- signature | Download verified |

Homepage image savings estimate: approximately **615KiB**. Solutions examples include roughly 323KB robotic-automation, 307KB endpoint, 259KB NGFW, 255KB DLP and 245KB network backgrounds. These estimates are not guaranteed savings or guaranteed LCP improvements.

Both MP4s already have **moov before media data**: hero at byte24; corporate at byte48. Missing fast-start metadata is not the established cause. Review initial loading/playback, encoding/resolution and range behavior instead of prescribing a misplaced-atom fix.

Next Image is used for many images, and responsive srcset/sizes and lazy-loading behavior are configured. Production WebP output was directly checked. CSS backgrounds, posters and slider imagery do not receive responsive optimization merely because other components use Next Image. Target actual raw/critical downloads; lazy loading is not universally absent.

Nine gray 555×600 gallery images load successfully but appear to be retained placeholders. Career has no genuine vacancy record; no vacancies/application functionality were invented. Publicly stored unused legacy assets do not automatically enter browser payloads; this audit does not claim every public file is used.

The verified PDF GET SHA-256:

```text
36a15929accd2f51716e21e78815d0dd19eb7a78decf567635dc4a4e4f90c233
```

## H. JavaScript and CSS audit

There are **50 source files** and **15 client-marked files**, including the motion hook. Pages, layout and footer already use server components. A broad architecture rewrite is not justified by these measurements.

Client-marked inventory:

- `src/app/network-security/network-accordions.tsx`
- `src/app/solutions/portfolio-card.tsx`
- `src/app/technology-partners/partner-grid.tsx`
- `src/components/custom-cursor.tsx`
- `src/components/floating-controls.tsx`
- `src/components/remaining/dialog.tsx`
- `src/components/remaining/image-gallery.tsx`
- `src/components/reveal.tsx`
- `src/components/site-header.tsx`
- `src/lib/use-motion-control.ts`
- `src/sections/hero-slider.tsx`
- `src/sections/service-offerings.tsx`
- `src/sections/solutions.tsx`
- `src/sections/statistics.tsx`
- `src/sections/technology-partners.tsx`

Mobile initial JS transfer was approximately **165–169KB** per run. Production shared chunks decoded to **229,797B** and **165,913B**, transferring approximately 74KB and 47KB in the homepage trace. Shared startup/hydration and effects contribute work; individual small components were not independently profiled.

Homepage Lighthouse estimated approximately **27KiB unused JS** in a framework chunk. This is coverage-based, not proof those bytes are removable. Unused-CSS diagnostics did not identify quantified savings; no unsupported duplication/removal claim is made. No production jQuery, Bootstrap, remote Google Fonts or third-party analytics request was observed in tested navigations.

Existing local build files, with file/gzip sizes below, are **not** the production Brotli waterfall. Deployed chunk names differ. Do not substitute local gzip sizes for measured network transfer.

| Existing local build file | File bytes | Gzip estimate bytes |
|---|---|---|
| .next/static/chunks/03jhlv5q6oudd.js | 5384 | 1922 |
| .next/static/chunks/06u3fo34cc4ga.js | 229321 | 72190 |
| .next/static/chunks/0cz1d0mv5g_q7.js | 112594 | 39627 |
| .next/static/chunks/0d5-zwjgwmyyy.js | 13459 | 3741 |
| .next/static/chunks/0hk200ddq9wja.css | 10314 | 2517 |
| .next/static/chunks/1-hxrudkhdksq.js | 5433 | 2066 |
| .next/static/chunks/103y82gsv5_4_.js | 25837 | 7514 |
| .next/static/chunks/12zzghlqdi8c5.js | 13756 | 3515 |
| .next/static/chunks/2-nh6z-2rva8u.js | 24352 | 7375 |
| .next/static/chunks/2eqo7m781tx24.js | 4753 | 1775 |
| .next/static/chunks/2p0ldthc8ls28.js | 3840 | 1491 |
| .next/static/chunks/2r12y4yevcz6j.css | 2637 | 979 |
| .next/static/chunks/2xroc19hs7aqp.js | 165913 | 46159 |
| .next/static/chunks/2_y__wplnok3-.css | 6105 | 1640 |
| .next/static/chunks/39iva1td3t5dk.js | 20138 | 6489 |
| .next/static/chunks/3o9_2oruwack-.js | 632 | 432 |
| .next/static/chunks/3u0k_1eryrgqj.js | 34406 | 10627 |
| .next/static/chunks/3_u3iuc8eqxpp.css | 37170 | 8566 |
| .next/static/chunks/43do9o12rmzry.css | 1281 | 542 |
| .next/static/chunks/turbopack-2lihmh2pdnr2x.js | 10548 | 4165 |
| .next/static/vf8S5-jOLQmBThy9fs-J1/_buildManifest.js | 219 | 154 |
| .next/static/vf8S5-jOLQmBThy9fs-J1/_clientMiddlewareManifest.js | 96 | 66 |
| .next/static/vf8S5-jOLQmBThy9fs-J1/_ssgManifest.js | 80 | 64 |

The existing local build prerender inventory contains all ten content pages; inspected homepage timestamp **2026-12-17T06:51:35.219Z**. Its redirect manifest includes all thirteen aliases. No new build was run; no authenticated deployment-to-Git/local-artifact equivalence was established.

- **ESLint PASS**, no-cache and max-warnings zero.
- **TypeScript PASS**, no emit/incremental writes.
- Existing build inspected only; no fresh production-build result claimed.
- No active application API route or visitor submission handler was identified.
- Local inspected browser source maps were absent/disabled. Two deployed chunks had no sourceMappingURL; their .map HEAD requests were 403.
- Client effects, Reveal wrappers and unused icon variants are profiling opportunities, not proven dominant costs.

## I. Security audit

### Actual headers across all ten content routes

```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

No production unsafe-eval or broad external-origin allowance was observed. object-src/frame-src/frame-ancestors, base-uri and form-action are restrictive. CSP **frame-ancestors 'none'** supplies framing protection, so absence of X-Frame-Options is not an independent vulnerability. COOP/CORP absence is not automatically a defect for the site's observed features.

Inline script/style allowances reduce injection defense. No exploitable XSS was demonstrated. Tightening requires compatibility/cache tests: [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy) describes nonce/rendering tradeoffs; blindly adding nonces can change static rendering/CDN behavior.

### Transport

- Validated HTTPS; **TLS1.3**, **TLS_AES_128_GCM_SHA256**, ALPN **h2**, authorized certificate.
- Subject **\*.vercel.app**, issuer **Google Trust Services WR1**.
- Valid **31 Oct 2026 11:46:10 GMT – 29 Jan 2027 11:46:09 GMT**.
- HTTP homepage **308** to same-host HTTPS.
- No mixed-content request observed.
- This certificate does not verify a future custom-domain certificate; HSTS header text is not proof of preload-list registration.

### Source and passive exposure checks

No credential literal assignment candidates were found in the scoped active source/config scan; no local env files were present in that scan. No active dangerouslySetInnerHTML, eval/new Function, exposed client secret candidate, or browser local/session storage use was found. Negative searches do not prove that all code/platform settings are secret-free.

HEAD `/.env`, `/.git/HEAD`, `/package.json` and `/next.config.ts` returned 404; no sensitive body was fetched. Two observed deployed chunk .map paths returned **403**, **no-store**. Sampled blank-target external links use isolation attributes. No confirmed open redirect or unsafe HTML sink was identified.

Public HTML Access-Control-Allow-Origin: * is not by itself a credential leak: responses observed contain public information and no session cookie/private content. No Set-Cookie was observed. No authentication bypass, exploit execution, intrusive scan or load test occurred.

### Dependency security and maintenance

Installed local versions: Next **16.5.0**, React/React DOM **19.3.1**, TypeScript **5.9.3**, Tailwind **4.3.3**, ESLint **9.39.5**.

- Full local audit: **one Moderate advisory**, [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6), development-only semver **6.3.1** and **7.8.5**. Patched versions include **6.3.2** and **7.8.6**.
- Production-only audit: **zero advisories**, all severities.
- sharp's semver **7.8.6** is patched, unlike the two tooling copies.
- ESLint9.39.5 is marked deprecated/no longer supported; lint still passes.
- These results describe local installed/locked dependencies, not an authenticated deployed SBOM. No updates or audit fix were run.

## J. SEO audit

| Route | Observed title | H1s | Description | Canonical / social / JSON-LD | Indexability |
|---|---|---|---|---|---|
| / | Macaws Infotech \|\| Homepage | 3 | Absent | Absent | No observed noindex |
| /about | Macaws Infotech \|\| About | 1 | Absent | Absent | No observed noindex |
| /industries | Macaws Infotech \|\| Industries | 1 | Absent | Absent | No observed noindex |
| /contact | Macaws Infotech \|\| Contact Page | 1 | Absent | Absent | No observed noindex |
| /solutions | Macaws Infotech \|\| Solutions | 1 | Absent | Absent | No observed noindex |
| /network-security | Macaws Infotech \|\| Solutions \|\| Network Security | 1 | Absent | Absent | No observed noindex |
| /services | Macaws Infotech \|\| Services | 1 | Absent | Absent | No observed noindex |
| /media | Macaws Infotech \|\| Media | 1 | Absent | Absent | No observed noindex |
| /technology-partners | Macaws Infotech \|\| Technology Partners | 1 | Absent | Absent | No observed noindex |
| /career | Macaws Infotech \|\| Career | 1 | Absent | Absent | No observed noindex |

Titles are unique. All ten descriptions are missing; all twenty Lighthouse SEO scores are **91**. Canonical, OG, Twitter/X and JSON-LD are absent. No canonical incorrectly points at PHP because none is emitted.

The final custom domain is **pending**. Do not automatically canonicalize to Vercel or the PHP host. Agree the permanent hostname, temporary-domain indexing policy and canonical/metadataBase/social URLs before transition.

Other findings:
- robots.txt/sitemap.xml are 404. Missing robots.txt does not block every crawler; no blocking content-page meta/X-Robots directive was observed.
- Explicit PNG favicon/Apple Touch paths are 200. Conventional /favicon.ico404 does not establish absence of a working favicon.
- Manifest is not configured; PWA installability is optional.
- Home has three H1s, one per slide; other pages one. Multiple H1s alone are not asserted to invalidate SEO.
- No automated missing-alt finding; semantic usefulness of every image description remains a content/manual-review question.
- Unknown path returns a real404 with noindex, not a soft404.
- Five banners contain unrelated repair-service copy; Network Security uses Lorem Ipsum, partner dialogs repeat boilerplate, eleven portfolio dialogs lack detail and gallery images are gray. Source fidelity does not prove production content readiness.
- Search indexing/backlinks/Search Console data were unavailable. No ranking impact was fabricated.

## K. Accessibility audit

Lighthouse/axe scores: **Home93**, **About96**, **Network Security96**, **Career96**, other six pages **100**, both profiles. No score establishes full WCAG2.2AA compliance.

| Page / element | Observed rule / evidence | Mobile instances | Target |
|---|---|---|---|
| Home statistic/offerings text | Contrast #848383 / #f7f7f9 = 3.53:1 | 8 | 4.5:1 normal text |
| About founder text | Contrast #848383 / white = 3.78:1 | 3 | 4.5:1 |
| Network accordion labels | Color contrast; 18px bold | 12 | 4.5:1; below large-text threshold |
| Career empty-state text | Color contrast; 18px bold | 1 | 4.5:1 |
| Home statistic divs | aria-label prohibited on generic div; child aria-hidden | 4 | Valid accessible text/semantics |

Counts describe tested states, not exhaustive scans of every open/hover state. Statistics are 26+, 200+, 99% and 10M; their screen-reader interpretation needs valid semantic verification.

Exercised keyboard checks passed for skip link as first destination, dropdown Escape/focus restoration, mobile drawer Escape/navigation-close, modal opening/naming/Escape/opener restoration, gallery keyboard controls and visible focus in the tested paths. Reduced-motion pause/resume behavior was checked.

Two initial single-button-dialog Tab assertions flagged activeElement outside the dialog. Follow-up saw native modal AX nodes “AWS” and “Endpoint Security”, blocked background-navigation focus attempts, and successful Escape/opener restoration. Tab sometimes moved activeElement to BODY/browser UI then returned to Close. **This does not establish focus escape into interactive background content.** It is retained as a test limitation rather than a confirmed modal trapping failure.

Corporate video has no text tracks; meaningful audio was not transcribed/reviewed, so a missing-caption WCAG failure was not established. Screen readers, physical devices and complete WCAG2.2AA coverage remain unverified. Inline phone/credit links under24px high fall under possible inline-link exceptions; no automatic target-size failure was asserted.

## L. Responsive audit

All ten content pages at each width; grid viewport height900:

| Width px | Pages checked | Horizontal overflow | Broken images | Fonts | Supplemental dialogs fit |
|---|---|---|---|---|---|
| 320 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 360 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 390 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 430 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 768 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 1024 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 1280 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 1440 | 10 | None detected | None detected | Loaded | 3 / 3 |
| 1920 | 10 | None detected | None detected | Loaded | 3 / 3 |

Across **90 page/viewport checks**, no horizontal overflow, broken image or visitor form/data-entry control was detected. Across **27 supplemental dialog checks**, Media, Partners and Solutions fit viewport bounds; a bounds check alone does not establish readability of every passage.

Seven screenshots were reviewed: Home320/Home1920/Contact1440/About768/Media-dialog320/Partner-dialog320/Footer320. General layout held. A confirmed minor320px footer issue: WhatsApp covers the final Terms-link characters; see UX-01.

Android/MotoG touch emulation at **390×844, DPR2** opened the drawer with a tap and changed hero **1 of3 → 2 of3** with a horizontal swipe. This supplements viewport resizing but is not physical Android/iOS/Safari testing. Video sizing and image completion were inspected; every crop's editorial approval and device-specific decoder behavior were not established.

## M. Functionality and reliability

| Feature / journey | Result | Scope |
|---|---|---|
| Desktop header / Resources | Open, Escape and focus return passed | Desktop browser |
| Mobile navigation / Resources / Contact | Open, Escape, submenu and close-after-navigation passed | 390px; touch supplement |
| Hero | Next/previous/pause/resume/swipe passed | Reduced motion checked |
| Partner strip | Pause state held | Motion control |
| Home solutions | Expand/return; five groups cycle | Informational interactions |
| Dialogs | Open, close, Escape and opener restore passed | Home/Services/Media/Partners/Solutions |
| Gallery | Next and keyboard previous passed | Media |
| Accordions | 36 controls; group state passed | Network Security |
| Back-to-top | Passed | Home after scroll |
| Corporate video | Muted play decoded/played | No audio transcription |
| Repeated SPA navigation | Eight transitions, two cycles passed | Home/About/Industries/Contact/Home |
| PDF | 200, signature/hash verified | Corporate profile |
| Legacy aliases | 13/13 resolve | GET redirect checks |
| Privacy / Terms | Failed, 404 | Footer |
| Contact actions | URLs inspected; not activated | No calls/emails/messages |

Initial suite: **43 assertions; 41 passed and two naive modal focus assertions flagged**. Follow-up in K explains why these two are not confirmed background-focus defects. Supplementary checks covered focus blocking, 27 dialog dimensions and touch gestures.

No runtime exception, hydration mismatch, failed font or broken image was recorded. Observed failed same-site requests were legal prefetches: **49 Privacy + 39 Terms GET404s**, with matching resource-error console logs during the90-page sweep. The88 corresponding log entries are not88 additional failures. Lighthouse's initial windows did not include these later footer-triggered requests.

Contact destinations inspected, without communication:

| Displayed label | Exact production destination | Behavior |
|---|---|---|
| sales@macawasinfotech.com | mailto:sales@macawasinfotech.com | Native tel/mailto |
| +91-(033)-23242727 | tel:+9103323242727 | Native tel/mailto |
| sales@macawasinfotech.com | mailto:sales@macawasinfotech.com | Native tel/mailto |
| +91 98300 60984 | tel:+919830060984 | Native tel/mailto |
| +91 80170 22422 | tel:+918017022422 | Native tel/mailto |
| WhatsApp floating control | https://wa.me/+919830060984 | New tab; noopener noreferrer |

Email spelling is reproduced exactly: **sales@macawasinfotech.com**. Domain/mailbox ownership or delivery was not verified, and no correction was inferred from branding.

Ordinary external HEAD checks: LinkedIn200, Facebook200, LMACS200, Twitter301→200. A resolved page does not verify account ownership. No telephone, mailto or WhatsApp URL was activated.

## N. Vercel deployment assessment

Observed server: Vercel, with x-vercel-id/cache and x-nextjs-prerender evidence. Ten public content routes appear in local static output and production prerender/cache observations.

- HTML **public, max-age=0, must-revalidate** coexists with CDN HIT/PRERENDER and Age values. Browser freshness differs from CDN caching; do not infer noCDN cache.
- Hashed JS/CSS **public,max-age=31536000,immutable**, Brotli, CDN HIT.
- Named fonts/media/PDF **public, max-age=0, must-revalidate**, often edgeHIT. Longer browser caching needs versioning/update strategy.
- Job landing temporary redirect: **private, no-cache, no-store, max-age=0, must-revalidate**, edgeMISS; appropriate.
- Optimizer delivers WebP and Vary: Accept, restrictive image CSP. One selected variant HEAD wasMISS; a singleMISS does not establish broken optimizer caching.
- No private/session response observed. Public CORS is not inherently credential leakage.
- Absence of vercel.json is not a defect for a working zero-configuration Next deployment.
- Private Vercel settings, preview protection, environment variables, monitoring/rollback, DNS, future custom-domain certificate and deployment provenance were not inspected.

See [Vercel cache-control guidance](https://vercel.com/docs/caching/cache-control-headers) for the browser/edge distinction.

Representative actual asset HEAD evidence:

| Production path | HTTP | Content type | Length B if supplied | Cache-Control | Edge |
|---|---|---|---|---|---|
| /_next/static/immutable/chunks/220yihr713_el.js | 200 | application/javascript; charset=utf-8 | Not supplied | public,max-age=31536000,immutable | HIT |
| /_next/static/immutable/chunks/2siv79qb9uxm0.js | 200 | application/javascript; charset=utf-8 | Not supplied | public,max-age=31536000,immutable | HIT |
| /_next/static/immutable/chunks/0-hnuhqfskn1-.css | 200 | text/css; charset=utf-8 | Not supplied | public,max-age=31536000,immutable | HIT |
| /_next/image?url=%2Fassets%2Fimages%2Fresources%2Flogo-1.png&w=640&q=75&dpl=dpl_8nQb6qdSaNazFKtt55vBmfkbF73n | 200 | image/webp | 17580 | public, max-age=0, must-revalidate | MISS |
| /fonts/nunito-sans.woff2 | 200 | font/woff2 | 31076 | public, max-age=0, must-revalidate | HIT |
| /fonts/saira.woff2 | 200 | font/woff2 | 32888 | public, max-age=0, must-revalidate | HIT |
| /videos/slider1.jpg | 200 | image/jpeg | 363578 | public, max-age=0, must-revalidate | HIT |
| /assets/images/backgrounds/about-background-1920.webp | 200 | image/webp | 78748 | public, max-age=0, must-revalidate | HIT |
| /assets/images/backgrounds/about-background-3840.webp | 200 | image/webp | 177118 | public, max-age=0, must-revalidate | HIT |
| /videos/Macaw1.mp4 | 200 | video/mp4 | 3313916 | public, max-age=0, must-revalidate | HIT |
| /assets/videos/corporate-video.mp4 | 200 | video/mp4 | 38067745 | public, max-age=0, must-revalidate | HIT |
| /downloads/corporate-profile.pdf | 200 | application/pdf | 1418752 | public, max-age=0, must-revalidate | MISS |
| /.env | 404 | text/html; charset=utf-8 | Not supplied | public, max-age=0, must-revalidate | HIT |
| /.git/HEAD | 404 | text/html; charset=utf-8 | Not supplied | public, max-age=0, must-revalidate | HIT |
| /package.json | 404 | text/html; charset=utf-8 | Not supplied | public, max-age=0, must-revalidate | HIT |
| /next.config.ts | 404 | text/html; charset=utf-8 | Not supplied | public, max-age=0, must-revalidate | HIT |
| /_next/static/immutable/chunks/220yihr713_el.js.map | 403 | text/plain | Not supplied | no-store | — |
| /_next/static/immutable/chunks/2siv79qb9uxm0.js.map | 403 | text/plain | Not supplied | no-store | — |

## O. Prioritized action plan and finding register

Recommendations describe later owner-approved work. No changes were made to implement them.

### 1. Critical issues

**None confirmed.** No intrusive security tests, exploit execution, authentication bypass or load tests were performed. This is not a claim that unknown vulnerabilities cannot exist.

### 2. High-impact improvements

1. **PERF-01:** reduce critical homepage video cost and re-measure mobile LCP.
2. **FUNC-01:** resolve the two visible legal destinations using approved content/navigation.
3. **A11Y-01 / A11Y-02:** correct contrast and statistic semantics.
4. **CONTENT-01:** obtain approval for template banners, accordion descriptions, partner details and gallery/portfolio content.
5. **SEO-01:** supply accurate page-specific descriptions; pair domain transition with SEO-03.

### 3. Medium-priority improvements

Review raw responsive media (**PERF-02**), corporate-video preload (**PERF-03**) and measured mobile main-thread work (**PERF-04**). Obtain real-user data and test a genuine job detail only when an authentic record exists.

### 4. Low-priority optimizations

Review browser caching after asset versioning, inline-CSP hardening tradeoffs, development dependency maintenance, crawl discovery and the minor footer overlap. Complete physical-device, assistive-technology and video-accessibility review.

### Detailed findings

Each entry distinguishes a confirmed defect, potential improvement, observation or unverified item. Severity reflects this site's observed exposure; a Moderate development advisory does not automatically mean a Medium public production vulnerability.

#### PERF-01 — Performance

- **Severity:** High. **Classification:** Confirmed lab defect.
- **Affected:** Production homepage, mobile.
- **Evidence / actual value:** Lighthouse 13.6.0: Performance 69, LCP 8,377.528ms. LCP element is video.hero-video. Total observed payload 7,719,385B; hero video transfer 3,316,193B.
- **Expected target / behavior:** Lab LCP ≤2,500ms; reduce critical initial media bytes.
- **Root cause / likely cause:** The autoplaying first-slide MP4 is the LCP resource; mobile simulated 4G must fetch/decode it alongside other media.
- **Recommended action:** Evaluate a lightweight responsive poster as initial/mobile LCP, defer video playback/loading appropriately, and retain the existing pause/reduced-motion behavior. Re-measure after an approved change.
- **Expected impact:** Largest mobile first-view improvement opportunity.
- **Confidence:** High for measurements; medium for exact savings.
- **Source / evidence:** [src/sections/hero-slider.tsx:37](D:/macaws-website/src/sections/hero-slider.tsx:37); [src/lib/site-content.ts:37](D:/macaws-website/src/lib/site-content.ts:37)

#### PERF-02 — Media delivery

- **Severity:** Medium. **Classification:** Confirmed opportunity.
- **Affected:** Homepage, Solutions, About, Technology Partners and other banner pages.
- **Evidence / actual value:** Solutions mobile transfers 2,822,948B; Lighthouse estimates 1,524KiB image-delivery savings. Homepage loads slider1.jpg (~364KB), slider2.jpg (~354KB), and three CSS PNG backgrounds (~785KB including headers). About mobile selects the 3840px WebP (177,118B); Technology Partners banner is ~424KB.
- **Expected target / behavior:** Deliver appropriately sized, efficient images; avoid fetching hidden-slide/below-fold imagery before needed.
- **Root cause / likely cause:** CSS background URLs bypass next/image responsive optimization and are fetched despite their content being below the fold or a slide not being active. image-set chooses by density rather than small-screen width.
- **Recommended action:** Review responsive background variants/modern formats and defer non-visible slide/card media while preserving visual identity. Keep already effective next/image delivery.
- **Expected impact:** Lower mobile LCP, transfer and data use; exact savings require re-testing.
- **Confidence:** High for observed bytes; medium for implementation-specific savings.
- **Source / evidence:** [src/sections/hero-slider.tsx:36](D:/macaws-website/src/sections/hero-slider.tsx:36); [src/sections/solutions.tsx:11](D:/macaws-website/src/sections/solutions.tsx:11); [src/app/about/about.module.css:150](D:/macaws-website/src/app/about/about.module.css:150); [src/app/solutions/page.tsx:16](D:/macaws-website/src/app/solutions/page.tsx:16)

#### PERF-03 — Video loading

- **Severity:** Medium. **Classification:** Confirmed opportunity.
- **Affected:** Homepage corporate video below the fold.
- **Evidence / actual value:** Mobile Lighthouse observes 2,425,491B transferred for the corporate video during initial audit; full file HEAD length is 38,067,745B. Source uses preload=metadata. Both MP4s already have moov atoms near the start.
- **Expected target / behavior:** A below-fold, user-controlled video should not consume multiple MB before it is useful.
- **Root cause / likely cause:** Browser media metadata/buffering behavior still downloads substantial data despite preload=metadata; this is not a missing-fast-start defect.
- **Recommended action:** Assess preload=none and deferred source attachment on visibility/user intent, using the existing poster; assess efficient encodes separately with approval.
- **Expected impact:** Reduces competing initial bandwidth without removing the video.
- **Confidence:** High for observed transfer; medium for exact browser-dependent savings.
- **Source / evidence:** [src/sections/company-introduction.tsx:16](D:/macaws-website/src/sections/company-introduction.tsx:16)

#### PERF-04 — JavaScript / main thread

- **Severity:** Medium. **Classification:** Potential improvement supported by lab data.
- **Affected:** Mobile shared application and client widgets.
- **Evidence / actual value:** 8/10 mobile TBT values exceed 200ms; mobile main-thread diagnostics are ~1.51–2.60s and JS execution ~0.53–0.94s. Initial JS transfers are ~165–169KB mobile. Homepage unused-JS estimate is 27KiB.
- **Expected target / behavior:** Reduce long tasks and unnecessary critical client work; TBT is a lab diagnostic, not actual INP.
- **Root cause / likely cause:** Shared framework hydration/render work and client effects occur on a simulated 4× slower CPU. Attribution to individual effects is not established.
- **Recommended action:** Profile hydration/client effects, Reveal wrappers, cursor/motion setup and shared icon branches; defer noncritical work where evidence supports it. Retain server-rendered pages and legitimate interactive components.
- **Expected impact:** Potentially lower TBT and improve responsiveness; no guaranteed INP change is claimed.
- **Confidence:** High for diagnostics, medium/low for component-level attribution.
- **Source / evidence:** [src/components/reveal.tsx:7](D:/macaws-website/src/components/reveal.tsx:7); [src/components/custom-cursor.tsx:8](D:/macaws-website/src/components/custom-cursor.tsx:8); [src/components/icon.tsx:13](D:/macaws-website/src/components/icon.tsx:13); [src/lib/use-motion-control.ts:10](D:/macaws-website/src/lib/use-motion-control.ts:10)

#### PERF-05 — Caching

- **Severity:** Low. **Classification:** Potential improvement.
- **Affected:** Public fonts, named images/videos and PDF.
- **Evidence / actual value:** Sample public assets return Cache-Control: public, max-age=0, must-revalidate, while hashed JS/CSS correctly return public,max-age=31536000,immutable. Edge HIT is observed for many public assets.
- **Expected target / behavior:** Avoid unnecessary browser revalidation for safely versioned immutable media while preserving update correctness.
- **Root cause / likely cause:** Non-hashed public asset paths use the platform's conservative delivery policy.
- **Recommended action:** Consider explicit asset versioning before longer browser TTLs. Review optimizer/CDN headers separately; do not set one-year immutable caching on changeable filenames blindly.
- **Expected impact:** Better repeat-visit efficiency; current CDN delivery is already working.
- **Confidence:** High for headers; medium for traffic impact.
- **Source / evidence:** public/fonts/; public/assets/; next.config.ts

#### A11Y-01 — Accessibility

- **Severity:** Medium. **Classification:** Confirmed automated defect.
- **Affected:** Homepage, About, Network Security, Career.
- **Evidence / actual value:** axe-core 4.14.0 via Lighthouse reports contrast 3.53:1 (#848383 on #f7f7f9) and 3.78:1 (#848383 on white) where 4.5:1 is required. Mobile examples: 8 homepage, 3 founder-text, 12 accordion, 1 vacancy-state instances.
- **Expected target / behavior:** WCAG AA normal-text contrast ≥4.5:1; large text ≥3:1 where applicable.
- **Root cause / likely cause:** The heading gray is also used for smaller normal text/18px bold text.
- **Recommended action:** Adjust the affected text colors or qualifying typography after design review, preserving the site's identity, and re-run contrast checks in all states.
- **Expected impact:** Improves readability and resolves observed AA contrast failures.
- **Confidence:** High.
- **Source / evidence:** [src/app/globals.css:5](D:/macaws-website/src/app/globals.css:5),114,149,272; [src/app/about/about.module.css:286](D:/macaws-website/src/app/about/about.module.css:286); [src/components/remaining/pages.module.css:69](D:/macaws-website/src/components/remaining/pages.module.css:69),83

#### A11Y-02 — Accessibility / ARIA

- **Severity:** Medium. **Classification:** Confirmed automated defect.
- **Affected:** Four homepage statistic values.
- **Evidence / actual value:** aria-prohibited-attr reports aria-label on div.stat-value without a valid labeling role. The numeric child span is aria-hidden=true.
- **Expected target / behavior:** Expose statistic values through valid semantic/text content with an accessible label relationship.
- **Root cause / likely cause:** A generic div carries a prohibited aria-label while the visible numeric text is hidden from assistive technology.
- **Recommended action:** Use accessible text/appropriate semantics and remove the conflicting ARIA pattern; validate the accessibility tree with a screen reader.
- **Expected impact:** Makes the 26+, 200+, 99% and 10M figures reliably available to assistive technology.
- **Confidence:** High for prohibited attribute; actual screen-reader interpretation was not tested.
- **Source / evidence:** [src/sections/statistics.tsx:32](D:/macaws-website/src/sections/statistics.tsx:32)

#### UX-01 — Responsive layout

- **Severity:** Low. **Classification:** Confirmed minor defect.
- **Affected:** 320px homepage footer.
- **Evidence / actual value:** At scroll bottom, Terms link bounds x146.09–250.81, y859.88–884.88 overlap WhatsApp bounds x240–285, y835–880. Screenshot confirms the final characters are covered.
- **Expected target / behavior:** Floating controls should leave footer text/links unobscured.
- **Root cause / likely cause:** Fixed mobile controls use right:20px, bottom:20px without corresponding footer clearance.
- **Recommended action:** Reserve mobile bottom/right clearance or adjust floating placement responsively while retaining WhatsApp.
- **Expected impact:** Improves small-screen readability/tap access. This partial overlap is not asserted to be a complete WCAG focus-obscuration failure.
- **Confidence:** High.
- **Source / evidence:** [src/app/globals.css:196](D:/macaws-website/src/app/globals.css:196),279–280; [src/components/floating-controls.tsx:17](D:/macaws-website/src/components/floating-controls.tsx:17)

#### SEC-01 — Security / CSP

- **Severity:** Low. **Classification:** Defense-in-depth opportunity.
- **Affected:** All ten content responses.
- **Evidence / actual value:** Actual CSP includes script-src 'self' 'unsafe-inline' and style-src 'self' 'unsafe-inline'. Production unsafe-eval is absent. No active application HTML-injection sink or untrusted data-entry surface was found.
- **Expected target / behavior:** A stricter script policy can reduce the impact of an injection flaw if one is introduced.
- **Root cause / likely cause:** Static Next.js bootstrap/RSC scripts and inline styles use an inline-compatible policy.
- **Recommended action:** Evaluate build-compatible hashes/nonces only with functional/cache testing. Nonces can force dynamic rendering and change CDN behavior; do not tighten blindly.
- **Expected impact:** Additional XSS defense; no exploitable XSS was demonstrated.
- **Confidence:** High for policy, limited for exploitability assessment.
- **Source / evidence:** next.config.ts:7–20

#### SEC-02 — Dependency security

- **Severity:** Low. **Classification:** Confirmed local development advisory.
- **Affected:** Local development dependency tree.
- **Evidence / actual value:** npm audit reports one Moderate advisory, GHSA-rfgr-cjwv-66j6 / CVE-2026-137201, affecting dev semver 6.3.1 and is-bun-module's semver 7.8.5. Production-only audit reports zero advisories.
- **Expected target / behavior:** Use patched transitive versions through a reviewed dependency update; advisory patches include 6.3.2 and 7.8.6.
- **Root cause / likely cause:** Development tooling retains vulnerable semver versions. The advisory concerns range-parsing ReDoS and has a local attack vector.
- **Recommended action:** Resolve through a controlled dependency/tooling update with normal tests; no audit fix was run.
- **Expected impact:** Reduces development/CI exposure, not an established public production exploit.
- **Confidence:** High for installed lockfile exposure; deployed package identity was not independently authenticated.
- **Source / evidence:** package-lock.json:4393,6020; https://github.com/advisories/GHSA-rfgr-cjwv-66j6

#### MAINT-01 — Tooling maintenance

- **Severity:** Low. **Classification:** Confirmed maintenance observation.
- **Affected:** ESLint development dependency.
- **Evidence / actual value:** Installed/locked ESLint 9.39.5 is marked deprecated with a no-longer-supported notice. The audit's ESLint run still passes.
- **Expected target / behavior:** Maintain supported tooling through a compatibility-reviewed maintenance plan.
- **Root cause / likely cause:** The project pins the ESLint 9 major line.
- **Recommended action:** Plan a supported tooling migration separately; avoid changing dependencies during this audit.
- **Expected impact:** Maintains future compatibility/security support; no current lint failure.
- **Confidence:** High for package metadata.
- **Source / evidence:** package.json:27; package-lock.json:3404

#### SEO-01 — SEO

- **Severity:** Medium. **Classification:** Confirmed missing metadata.
- **Affected:** All ten public content pages.
- **Evidence / actual value:** Every content page lacks a meta description; all 20 Lighthouse SEO scores are 91 and flag meta-description. Titles are present and unique.
- **Expected target / behavior:** Accurate page-specific descriptions matching approved business copy.
- **Root cause / likely cause:** Root and route Metadata objects define titles/icons but no descriptions.
- **Recommended action:** Add verified descriptions in a later approved change, without inventing business claims.
- **Expected impact:** Improves search-result presentation and metadata completeness; ranking gains are not guaranteed.
- **Confidence:** High.
- **Source / evidence:** [src/app/layout.tsx:9](D:/macaws-website/src/app/layout.tsx:9); src/app/*/page.tsx metadata

#### SEO-02 — SEO / crawl discovery

- **Severity:** Low. **Classification:** Confirmed configuration gap.
- **Affected:** /robots.txt and /sitemap.xml.
- **Evidence / actual value:** Both URLs return real HTTP 404 HTML responses. Content pages have no noindex directive and remain indexable; missing robots.txt is not a blanket crawler block.
- **Expected target / behavior:** An explicit crawl policy and sitemap appropriate to the final public domain.
- **Root cause / likely cause:** No corresponding App Router metadata routes/static public files are configured.
- **Recommended action:** Publish these after the canonical-domain decision; list only genuine public routes, not invented job IDs or broken legal pages.
- **Expected impact:** Clearer discovery and deployment-domain crawl policy.
- **Confidence:** High for 404s; field search/indexing impact is unverified.
- **Source / evidence:** src/app/; public/

#### SEO-03 — SEO / domain and sharing

- **Severity:** Low. **Classification:** Prelaunch configuration opportunity.
- **Affected:** All public content pages.
- **Evidence / actual value:** No canonical, Open Graph, Twitter/X metadata or JSON-LD was observed. No canonical incorrectly points to the PHP host. Custom-domain intent remains pending.
- **Expected target / behavior:** Metadata should use the owner-selected permanent domain and approved organization/share information.
- **Root cause / likely cause:** The current metadata is minimal and the custom domain is not connected.
- **Recommended action:** Decide the permanent hostname before setting canonical/metadataBase/social URLs. Decide whether the temporary Vercel hostname should remain indexable. Add suitable structured data only from verified facts.
- **Expected impact:** Avoids future domain duplication and improves shared-link presentation; absence of JSON-LD alone is not noncompliance.
- **Confidence:** High for observed absence; final domain policy unverified.
- **Source / evidence:** [src/app/layout.tsx:9](D:/macaws-website/src/app/layout.tsx:9); route Metadata objects

#### FUNC-01 — Functionality / network

- **Severity:** Medium. **Classification:** Confirmed defect.
- **Affected:** Shared footer → /privacy-policy and /terms-of-service.
- **Evidence / actual value:** Both linked routes return 404. During the 90-page responsive sweep, 49 Privacy and 39 Terms prefetch GET failures were recorded, with matching browser resource-error logs.
- **Expected target / behavior:** Visible navigation should resolve to meaningful approved content or avoid advertising nonexistent destinations.
- **Root cause / likely cause:** The footer links target routes with no implementation.
- **Recommended action:** Provide owner-approved legal pages or adjust the inactive navigation pending content approval; do not invent legal text.
- **Expected impact:** Removes broken visitor journeys and recurring prefetch/network errors.
- **Confidence:** High.
- **Source / evidence:** [src/components/site-footer.tsx:24](D:/macaws-website/src/components/site-footer.tsx:24)

#### CONTENT-01 — Content quality / SEO

- **Severity:** Medium. **Classification:** Confirmed unfinished production content.
- **Affected:** Solutions, Network Security, Services, Media, Technology Partners.
- **Evidence / actual value:** Five shared banners say 'Professional Smartphone Laptop Repair Services in Germany Since 2000'. Network Security repeats Lorem Ipsum in two panel types across 12 groups. Partner dialogs repeat Bangalore sales/recruitment bullets. Media shows gray 555x600 images; 11 portfolio dialogs say further details are unavailable.
- **Expected target / behavior:** Public business pages should contain approved, relevant company information and intentionally chosen media.
- **Root cause / likely cause:** Legacy template/source placeholders and incomplete detail content were retained.
- **Recommended action:** Have the content owner confirm/rewrite or intentionally label these sections and supply approved media/details. Source fidelity does not establish production content readiness.
- **Expected impact:** Improves credibility, information usefulness and content/search quality.
- **Confidence:** High for displayed text/media; intended business copy is not known.
- **Source / evidence:** [src/components/remaining/page-shell.tsx:6](D:/macaws-website/src/components/remaining/page-shell.tsx:6); [src/app/network-security/network-accordions.tsx:12](D:/macaws-website/src/app/network-security/network-accordions.tsx:12)–13; [src/lib/remaining/partners.json:6](D:/macaws-website/src/lib/remaining/partners.json:6); src/app/media/page.tsx; [src/app/solutions/portfolio-card.tsx:26](D:/macaws-website/src/app/solutions/portfolio-card.tsx:26)

#### OBS-01 — Measurement coverage

- **Severity:** Informational. **Classification:** Unavailable measurement.
- **Affected:** Real-user Core Web Vitals / PageSpeed Insights.
- **Evidence / actual value:** PSI API returned 429 RESOURCE_EXHAUSTED with daily quota limit 0. No authenticated CrUX, Search Console or verified RUM dataset was available.
- **Expected target / behavior:** Use real-user p75 field data for actual INP and a field CWV verdict.
- **Root cause / likely cause:** Measurement service quota/access limitation, not a measured website defect.
- **Recommended action:** Obtain field data when available; retain lab values as lab values. Do not infer real-user INP from TBT.
- **Expected impact:** Limits conclusions about real traffic/geographies.
- **Confidence:** High for tool limitation; real-user performance unknown.
- **Source / evidence:** Public PSI API response; Lighthouse lab output

#### OBS-02 — Deployment coverage

- **Severity:** Informational. **Classification:** Unverified settings.
- **Affected:** Private Vercel account settings, final custom domain and deployment provenance.
- **Evidence / actual value:** Public response headers and source were available; Vercel dashboard/environment/protection/monitoring settings and an authenticated deployment-to-Git SHA mapping were not accessed.
- **Expected target / behavior:** Review these with the project owner before the domain transition.
- **Root cause / likely cause:** Audit scope/access is passive and read-only.
- **Recommended action:** Verify final DNS/domain/indexing, deployment protections and operational monitoring with authorized account access later.
- **Expected impact:** No certification of unobservable platform settings is possible.
- **Confidence:** High for access limitation; underlying settings unknown.
- **Source / evidence:** Observable Vercel headers; next.config.ts; no vercel.json required

#### OBS-03 — Route coverage

- **Severity:** Informational. **Classification:** Legitimately skipped route.
- **Affected:** /job-details/[id].
- **Evidence / actual value:** Local jobs array is empty and production Career exposes no genuine job detail links. /job-details and its PHP redirect were tested without IDs.
- **Expected target / behavior:** Test a valid detail page only when an authentic record exists.
- **Root cause / likely cause:** No genuine ID was available.
- **Recommended action:** Test the dynamic detail route after a real verified record is supplied; do not create fixtures or guess IDs during this audit.
- **Expected impact:** Valid-record rendering/application-link behavior remains unverified.
- **Confidence:** High for current empty-state observation.
- **Source / evidence:** [src/lib/remaining/jobs.ts:18](D:/macaws-website/src/lib/remaining/jobs.ts:18); production /career

#### OBS-04 — Accessibility / browser coverage

- **Severity:** Informational. **Classification:** Unverified manual coverage.
- **Affected:** Physical mobile browsers, screen readers and video caption requirements.
- **Evidence / actual value:** Tests used Edge desktop with viewport/device/touch emulation; no physical Safari/Android device or screen reader was used. Corporate video has no text tracks; meaningful audio content was not transcribed/reviewed.
- **Expected target / behavior:** Manual assistive-technology/device testing and caption review where applicable.
- **Root cause / likely cause:** Available test environment and non-invasive audit limits.
- **Recommended action:** Review with NVDA/VoiceOver and physical devices, and supply captions/transcripts if required by the video's meaningful audio.
- **Expected impact:** Automated scores and browser AX checks do not establish complete WCAG 2.2 AA compliance.
- **Confidence:** High for testing limitation; untested behavior unknown.
- **Source / evidence:** Browser inspection; [src/sections/company-introduction.tsx:16](D:/macaws-website/src/sections/company-introduction.tsx:16)

## P. Final verdict

**NEEDS IMPROVEMENT.**

Production testing succeeded for ten content pages, the job landing redirect, thirteen legacy aliases, twenty Lighthouse runs, ninety responsive page checks and the documented interactions. Desktop lab performance is strong; mobile first-view media and some CPU work need attention. Field Core Web Vitals, complete accessibility compliance, private platform settings and valid-record job details remain unverified.

A public custom-domain launch should follow resolution or explicit acceptance of the media, legal navigation, accessibility and content findings, plus agreement on the permanent-domain indexing/canonical policy. This audit neither deploys nor approves a deployment.

### Final read-only verification

The only working-tree file created by this audit is **D:\macaws-website\docs\complete-production-audit.md**, after confirming it did not already exist. All **26,554 baseline file records** were rechecked by path, length and SHA-256, including dependencies, existing build output and Git metadata. **No existing file contents changed. All pre-existing source, configuration, dependency, asset and build files remained unchanged.** Git status showed only the new report. The baseline fingerprint is recorded in section B.

The full filesystem comparison also detected an environment bookkeeping exception: **two baseline internal Codex checkpoint refs were removed and two replacement refs appeared**, under `.git/refs/codex/turn-diffs/captures/` and `.git/refs/codex/turn-diffs/checkpoints/`. These internal checkpoint paths rotated during report creation; they are not application edits or a user Git commit. Thus an assertion that every Git-internal filename remained identical would be inaccurate. The other **26,552 baseline files** retained identical contents; no ordinary working-tree file was removed or renamed. No commit, push or deployment was performed.

No source, configuration, dependency or asset change was made. Audit-owned external temporary files/browser profile were cleaned up. No form submission, telephone/email action or WhatsApp communication occurred.

### Remaining limitations

- No real-user INP/p75 field dataset; PSI quota unavailable. No multi-region benchmark, HTTP/3 measurement or separately instrumented hydration-completion time.
- One Lighthouse run per route/profile; no fabricated medians or field distributions.
- No physical Android/iOS/Safari or screen-reader testing; audio/caption requirements not established.
- No authentic job ID available; valid-record route not tested.
- No private Vercel/DNS/environment/monitoring access, authenticated deployment-to-Git identity or deployed SBOM.
- Passive header/source/GET/HEAD checks are not penetration testing or security certification.
- Results are a dated snapshot, not a guarantee about future deployments.

