# Homepage mobile LCP remediation

**Project:** D:\macaws-website  
**Date:** 17 December 2026  
**Reference production deployment:** https://macaws-website-omega.vercel.app/  
**Changed build tested:** http://localhost:3100/ using Next.js production mode.

## Outcome

The original video-loading problem is **substantially reduced locally**, but the strict **mobile LCP ≤2.5s target is not met**. This is not a claim of full resolution or an improved deployed score.

Four Lighthouse mobile runs of the final implementation measured LCP **3.58–4.11s**, median **4.01s**, with median Performance **84**. The same-host local baseline was **8.98s / Performance 69**: median LCP improved **55.3%**.

The earlier production audit recorded **8.378s / Performance 69**. The final local median is approximately **52.1% lower**, but local HTTP/1.1 and deployed HTTPS/HTTP2 are different delivery environments. That contextual comparison does not replace a post-deployment verification.

Desktop final median LCP was **0.95s**, Performance **99**. All eight final Lighthouse runs recorded **CLS 0**. The final eight viewport checks also recorded **CLS 0**, with working autoplay and no horizontal overflow.

**No commit, push or deployment occurred.** The deployed website retains its old code. Approval and a subsequent production retest are still required before calling the production issue resolved.

## Root cause and baseline inspection

### Original implementation

The production-rendered video was:

```html
<video class="hero-video" src="/videos/Macaw1.mp4"
  preload="metadata" muted loop playsinline aria-hidden="true"></video>
```

- H.264 Main video with AAC audio, **900×500**, **25fps**, **10.88s**, **3,313,916B**, approximately **2.44Mbps** total container bitrate.
- It had **no poster** and no HTML autoplay attribute. Autoplay was performed by a React effect calling play() after hydration.
- The initial HTML therefore exposed the full MP4 before a poster could paint. preload=metadata did not prevent the later autoplay request from downloading the video.
- Hero copy/layout were server-prerendered. JavaScript was necessary for playback and interaction, not for producing the static headings. The existing reduced-motion hook initially pauses motion during hydration.
- The actual production audit LCP node and the new local baseline both identified **video.hero-video**. This was verified, not assumed.
- Production inspection confirmed 900×500 playback and a 10.88-second duration. A safe production GET later produced the same SHA-256 as the preserved local original.

The two hidden slide backgrounds also downloaded immediately, at High priority: slider1.jpg **363,578B** and slider2.jpg **353,401B**. Their combined **716,979B** did not contribute to the initial visible slide. The below-fold corporate video used preload=metadata; the earlier production audit observed approximately **2.43MB** of initial video traffic from that source. Initial CSS/JS, fonts and solution-card backgrounds competed for bandwidth and processing.

A poster-only experiment did not substantially change simulated mobile LCP: it remained approximately **8.83s**. Deferring hidden slide images until after the initial poster paint produced the important additional improvement. The final remedy addresses both first-visual availability and resource competition.

### Baseline evidence

| Measurement | Environment | Performance | FCP s | LCP s | TBT ms | CLS |
|---|---|---|---|---|---|---|
| Historical production audit, mobile | Vercel; Lighthouse13.6.0 | 69 | 1.137 | 8.378 | 290.5 | 0 |
| Historical production audit, desktop | Vercel; Lighthouse13.6.0 | 95 | 0.316 | 1.151 | 19 | 0.0011 |
| Local baseline, mobile | Unchanged existing production build | 69 | 1.014 | 8.978 | 300.0 | 0.0000 |
| Local baseline, desktop | Unchanged existing production build; isolated rerun | 92 | 0.249 | 1.858 | 31.0 | 0.0015 |

The existing production build was served before replacement; source edits were not live-reloaded into that baseline. An initial harness NO_FCP error and runs with viewport emulation disabled were excluded, and the harness was corrected. Every reported benchmark uses an active target, enabled viewport emulation and a successful document.

## Exact files changed

| File | Change |
|---|---|
| src/sections/hero-slider.tsx | Poster preload; font preloads; first-paint readiness; delayed video source attachment; phone rendition selection; visibility/motion checks; media error fallback; async cleanup |
| src/lib/site-content.ts | Two new homepage media paths; original video path retained |
| src/sections/company-introduction.tsx | Corporate preload metadata → none; original source/poster/controls retained |
| src/sections/solutions.tsx | Card backgrounds use native lazy images with original image URLs/bytes |
| src/app/globals.css | Two solution image-layer rules; no hero geometry, typography, crop or animation redesign |
| public/videos/macaw-hero-poster.webp | New optimized first-frame poster |
| public/videos/macaw-hero-mobile.mp4 | New smaller phone rendition |
| docs/homepage-performance-remediation.md | This report |

The pre-existing untracked docs/complete-production-audit.md was left untouched. No legal pages, SEO metadata, security headers, routing, dependency manifests, original media or business copy were changed.

Relevant implementation references:

- [Poster readiness and cleanup](D:/macaws-website/src/sections/hero-slider.tsx:22).
- [Playback eligibility and request ordering](D:/macaws-website/src/sections/hero-slider.tsx:48).
- [Playback-attempt guard and fallback](D:/macaws-website/src/sections/hero-slider.tsx:56).
- [Early preload links and static poster](D:/macaws-website/src/sections/hero-slider.tsx:92).
- [Original-source lazy card images](D:/macaws-website/src/sections/solutions.tsx:12).
- [Card image layering](D:/macaws-website/src/app/globals.css:119).
- [Corporate video preload](D:/macaws-website/src/sections/company-introduction.tsx:16).
- [Media paths](D:/macaws-website/src/lib/site-content.ts:37).

## Video and poster details

| Asset | Before | Final | Effect |
|---|---|---|---|
| Original /videos/Macaw1.mp4 | 3,313,916B; 900×500 | Identical 3,313,916B | Retained for desktop/tablet and fallback |
| Phone /videos/macaw-hero-mobile.mp4 | No rendition; phones used original | 514,703B; 720×400 | 84.5% fewer video bytes |
| /videos/macaw-hero-poster.webp | No production poster | 36,354B; 900×500 WebP | Immediate static first visual |
| Corporate video | 38,067,745B; metadata preload | Same original file; preload none | Avoids automatic metadata/range traffic |
| Solution backgrounds | Original PNGs used as CSS backgrounds | Same original files and URLs as lazy images | No image-quality loss from recompression |

The phone rendition preserves **all 272 frames**, **25fps**, **10.88s**, and the **9:5 aspect ratio**, with no crop or clip truncation. It uses H.264 High/yuv420p, approximately **378Kbps**, CRF 28 and fast-start MP4. Audio is omitted only in the phone rendition of this permanently muted decorative hero; the original desktop file remains intact. SSIM against the original resized to720×400 was **0.963532** across the clip. This is a compression diagnostic, not proof of perceptual identity.

The poster is the original clip's first frame, encoded using the already-installed Sharp library as WebP quality 82 / effort 6. It preserves composition and uses the existing object-fit:cover and overlay. A single 900×500 asset avoids simultaneous poster variants and is much smaller than the original MP4.

The original MP4 already had fast-start metadata. Fast-start was also enabled on the new output; a missing moov atom was not falsely diagnosed as the original problem.

A portable FFmpeg 9.1 build was used only from an external temporary directory. Its archive was checksum-verified before execution. No software or application dependency was installed. The Windows build provider is linked by the [official FFmpeg download page](https://ffmpeg.org/download.html). Encoding command:

```text
ffmpeg -i public/videos/Macaw1.mp4 -map 0:v:0 -an -vf scale=720:400 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -map_metadata -1 public/videos/macaw-hero-mobile.mp4
```

Asset SHA-256 evidence:

| Path | SHA-256 |
|---|---|
| public/videos/Macaw1.mp4 | 70b13ebe1b14ce0ba0f7ced3e147aea1cbceb1dd956e479955dd0d4692328efc |
| public/videos/macaw-hero-mobile.mp4 | fda162f1fb6a9e0c7a149bfde424d929b989f670f01ddaa7d261fad000ae19e8 |
| public/videos/macaw-hero-poster.webp | 9cedb6b4369faffc49c7cdb0382c8fa47448495289ac322f9515cc1aba123099 |

The original's hash was verified against the production GET and unchanged local file. New assets are additions; original video/image files were not overwritten.

## Loading and playback behavior

1. Initial HTML includes the native video poster and a high-priority image preload, hoisted into head. There is no initial video src, source element or full-video preload.
2. The poster is discoverable without JavaScript, not lazy-loaded, and shown even with JavaScript disabled.
3. Hydration reuses the same cached poster URL for decode, then two requestAnimationFrame callbacks allow a paint opportunity. There is no multi-second timer or deliberate user-input gate.
4. Only then are hidden-slide backgrounds eligible for prefetch and the video eligible for source assignment.
5. The video plays only when slide1 is active, motion is allowed, its element intersects the viewport and the document is visible.
6. At first playback, widths ≤767px select the smaller MP4; wider viewports retain the original. Selection is retained for that element's lifetime, avoiding duplicate video downloads during resize.
7. Muted playback, playsInline, loop, existing slide controls/timing, touch swipe, overlays, typography and reduced-motion controls remain.
8. Autoplay rejection is caught; the poster remains. If the phone rendition fails, playback tries the preserved original.
9. Async callbacks, animation-frame handles, visibility listeners and IntersectionObserver are cleaned up on unmount/state changes. A playback-attempt token prevents an older rejected play promise from pausing a newer successful fallback.

The blocked-media test exposed that stale-promise race during development; it was fixed and the final blocked-source test passes. No actual email, telephone or WhatsApp communication was triggered.

The corporate video keeps its source, poster and native controls, with preload=none; it starts successfully when played. Solution images retain their exact original bytes and cover/center composition. Native lazy-loading proximity heuristics can still fetch near-viewport images on initial navigation; this change does not claim to eliminate all below-fold traffic.

The two existing local fonts are preloaded on the homepage. An intermediate no-preload experiment showed a tablet font-swap shift of 0.171; restoring the preloads removed that shift in the final tests. The tradeoff is a modest desktop FCP increase versus the local baseline; overall desktop LCP/score improved and final CLS was0. No font files or shared font-face rules changed.

## Lighthouse results and conditions

- Google Lighthouse **13.6.0**, Edge **159.0.4402.55**, Windows, Node 22.18.0.
- Actual bundled Lighthouse worker; no mock scores or installed Lighthouse package.
- Mobile: **412×823, DPR1.75**, Moto G Power (2022) profile, simulated RTT150ms, throughput1,638.4Kbps, 4×CPU slowdown.
- Desktop: **1350×940, DPR1**, simulated RTT40ms, throughput10,240Kbps, CPU1×.
- Cache/storage reset enabled; sequential runs, with browser interaction checks and builds outside benchmark collection windows.
- All changed-build runs target **local production mode**, not next dev. The final source remains statically rendered.
- Three repeated runs of the final implementation and one confirmation after restoring the identical font-preload variant are included below. Referenced final-run JS chunk filenames all match files in the final compiled build.
- Host calibration/load and scheduling vary; four lab runs are not field percentiles or a statistical guarantee.

Final implementation results, all values actual Lighthouse outputs:

| Run | Profile | UTC timestamp | Performance | FCP s | LCP s | TBT ms | CLS | Speed Index s |
|---|---|---|---|---|---|---|---|---|
| final-run1 | mobile | 2026-12-17T09:39:55.881Z | 87 | 0.878 | 3.582 | 213.5 | 0.0000 | 1.233 |
| final-run1 | desktop | 2026-12-17T09:40:11.966Z | 99 | 0.449 | 0.964 | 9.5 | 0.0000 | 0.752 |
| final-run2 | mobile | 2026-12-17T09:41:12.887Z | 84 | 1.499 | 4.101 | 190.5 | 0.0000 | 1.899 |
| final-run2 | desktop | 2026-12-17T09:41:28.914Z | 99 | 0.437 | 0.931 | 4.5 | 0.0000 | 0.735 |
| final-run3 | mobile | 2026-12-17T09:41:46.923Z | 83 | 0.855 | 3.919 | 268.0 | 0.0000 | 1.179 |
| final-run3 | desktop | 2026-12-17T09:42:02.612Z | 99 | 0.425 | 0.962 | 3.5 | 0.0000 | 0.715 |
| release-confirmation | mobile | 2026-12-17T09:48:00.849Z | 84 | 0.868 | 4.114 | 193.5 | 0.0000 | 1.199 |
| release-confirmation | desktop | 2026-12-17T09:48:16.762Z | 99 | 0.438 | 0.910 | 12.5 | 0.0000 | 0.749 |

| Final median | Mobile | Desktop |
|---|---|---|
| Performance | 84 | 99 |
| FCP | 0.873s | 0.437s |
| LCP | 4.010s | 0.946s |
| TBT | 203.5ms | 7.0ms |
| CLS maximum | 0 | 0 |

All final runs retained Accessibility93, SEO91 and Best Practices100. Existing accessibility/SEO findings were deliberately not repaired in this task.

The final mobile collection transferred **2,542,804B**, compared with the local baseline **5,305,159B**, approximately 52.1% less. Phone MP4 transfer was515,483B; poster transfer37,082B, including response overhead. Desktop still downloads the original video plus the small poster; this is an intentional fidelity choice, not an asserted desktop byte reduction.

Mobile main-thread diagnostics remained approximately **2.33–2.90s**, JS execution **0.75–0.86s**, initial JS approximately **165.5KB**. These explain why removing media bytes alone does not guarantee a score near100.

### Acceptance assessment

| Criterion | Result |
|---|---|
| Mobile LCP ≤2.5s | Not achieved; final median4.010s |
| Substantial measured improvement when target not reached | Demonstrated: 55.3% versus same-host local baseline |
| CLS at or near0 | Final lab runs 0; all eight final viewport checks 0 |
| No meaningful desktop regression | LCP median0.946s and score99; FCP median0.437s versus baseline0.249s |
| Video retained and playing | Passed; phone rendition plus unchanged desktop source |
| Early visual before video request | Passed in all eight viewport traces |
| No visual/functionality regression in tested cases | 77 checks passed; no overflow or blank poster observed |
| Improved production deployment confirmed | Not tested: no deployment authorized or performed |

An intermediate optimized-card-image experiment measured a faster2.91s mobile LCP, but visibly softened an unrelated solution image. It was not retained. That number is **not** the final result. Other intermediate native-video layering trials and the no-font-preload variant likewise are not represented as final success.

## Network and first-visual evidence

These are **unthrottled browser inspection timings**, not Lighthouse simulated LCP or real-user field values. Each fresh viewport case had one poster request, no initial corporate-MP4 request and a video request only after the poster's recorded LCP paint:

| Width px | Poster response end ms | Poster LCP paint ms | Hero MP4 start ms | Poster requests | Observed CLS | Autoplay / progress |
|---|---|---|---|---|---|---|
| 320 | 43.4 | 224.0 | 409.5 | 1 | 0 | Pass |
| 375 | 44.1 | 192.0 | 336.2 | 1 | 0 | Pass |
| 390 | 33.2 | 244.0 | 316.1 | 1 | 0 | Pass |
| 414 | 40.2 | 216.0 | 372.5 | 1 | 0 | Pass |
| 768 | 37.2 | 180.0 | 343.4 | 1 | 0 | Pass |
| 1280 | 41.8 | 216.0 | 344.6 | 1 | 0 | Pass |
| 1440 | 42.0 | 212.0 | 372.8 | 1 | 0 | Pass |
| 1920 | 53.1 | 220.0 | 412.8 | 1 | 0 | Pass |

The native video remained the LCP element, but its LCP resource URL is now the poster. This is expected: an early poster can supply video LCP before playback. No claim is made that the final LCP element must become an img.

The final Lighthouse raw traces observed LCP in361–424ms on the unthrottled local connection, while simulation predicted3.58–4.11s. These are different measurements. Lighthouse has documented [fast-finished request inclusion in its LCP simulation graph](https://github.com/GoogleChrome/lighthouse/issues/17436); this is a relevant limitation, not proof that this site's remaining predicted delay is entirely a tool bug. The 2.5s simulated acceptance target is still recorded as unmet.

## Responsive, visual and functional verification

Viewports: **320,375,390,414,768,1280,1440,1920px**, height900; phone cases DPR2, other cases DPR1.

- All eight cases: no horizontal overflow; poster loaded; one high-priority poster request; video decoded and time advanced; muted/inline/loop attributes retained; no runtime exception or unexpected loading failure in the initial hero checks; CLS0.
- Hero geometry remained content-driven and stable: 320px height398; 375/390/414px height378; 768px height645; wider desktop height688. Desktop scrollbars account for content widths15px less than the outer viewport.
- Screenshots of phone/desktop heroes and autoplay-rejected fallback were visually reviewed.
- Original-production and final-local solution card screenshots at390/1440px were compared. Card bounds were identical: mobile360×415; desktop336.656×415. Final card imagery uses the same original PNG, avoiding the softened experimental conversion.
- **22 primary checks passed**, including all widths, next/previous, pause/resume, offscreen pause/re-entry, corporate playback, keyboard focus pause, automatic cycling, reduced motion, explicit resume, autoplay rejection, original-source fallback and JavaScript-disabled poster.
- **40 supplemental checks passed**, covering all five solution groups at390/1440px, expansion/return/cycling, image fit, diagram dialog open/Escape, real mouse hover pause/leave resume, keyboard arrow navigation and looping across the video end.
- **15 navigation/media checks passed**, including real touch swipe, mobile tap/menu/submenu/Escape, back-to-top, partner animation controls, two client-navigation cleanup/return cycles, desktop Resources/Escape and production-original video hash comparison.

Total: **77 passed, zero failed in the final suites**. Development harness selector/setup mistakes were corrected; earlier failures are not silently counted as passes. The earlier blocked-video implementation failure and intermediate tablet shift are specifically documented above.

Known footer legal404s can still appear when those unchanged links are prefetched during scrolling; they were pre-existing audit findings and remain outside scope. No new legal pages or unrelated fixes were introduced.

## Code quality and build verification

Final commands:

```text
node node_modules/eslint/bin/eslint.js . --max-warnings=0 --no-cache
node node_modules/typescript/bin/tsc --noEmit --incremental false
node node_modules/next/dist/bin/next build
git diff --check
```

**All passed.** The production build generated the existing route inventory, including the statically rendered homepage and dynamic job templates. No navigation/configuration changes were needed. Native Node entrypoints were used because the environment blocks the npm PowerShell wrapper; no execution-policy setting was changed.

Protected files remained unchanged:

| File | SHA-256 |
|---|---|
| package.json | 8ee93538aefac6dfc02c7d16d38627a720a4d9f49d929c818e4d23782685a73e |
| package-lock.json | fbabfd742d1d52e9868d037da2cf4119f175e5b5367c7362660669b885b22850 |
| next.config.ts | 6ede7f0b91bb885ff4a740fc4fa0bc2a9a318782ae3e8b5d3b1ebe48718832ed |

No application dependencies were added or updated. The earlier audit report was not overwritten. Temporary measurement files, encoder binaries, screenshots and browser profile were outside the repository and cleaned up after evidence consolidation. Only the documented source/media/report changes are part of this task.

## Remaining limitations and next steps

The major media bottleneck has been reduced, but the original 8.38-second production issue cannot be declared fully resolved: the final local mobile median is4.01s and production still runs the old code.

Remaining measured work includes shared framework/client startup, simulated slow-CPU execution, fonts/CSS and original near-viewport image traffic. The two later slides still need their original JPEGs after the first visual, and lazy card images preserve full original quality/bytes. A further targeted performance pass would need to reduce the remaining critical-path work while maintaining the same fidelity; no guaranteed saving or impossible-to-meet claim is made here.

There is no verified real-user INP/CrUX dataset, no field Core Web Vitals claim, and no physical iOS/Safari/Android test. Browser emulation verifies behavior in Chromium, not every device's autoplay policy or hardware decoder. Autoplay rejection and missing-rendition fallback were explicitly simulated and passed.

Review these changes before any deployment. After an explicitly approved deployment, re-run mobile/desktop Lighthouse against **https://macaws-website-omega.vercel.app/** using the same profiles, and confirm actual CDN delivery, poster priority, video request ordering and field data when available.

