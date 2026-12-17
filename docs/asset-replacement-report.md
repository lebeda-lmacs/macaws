# Macaws Infotech asset replacement report

Completed 3 December 2026. Scope: asset mapping, original-media publication, necessary reference changes, and verification in the existing checkout. PHP files were treated as reference data. No page text, navigation destinations, forms, section order, layout dimensions, or interaction logic was redesigned.

## Result

- All **64 of 64** manifest references matched exact original paths, dimensions and SHA-256 hashes. No manifest asset is missing or ambiguous.
- **182 mapping entries**, covering the manifest and earlier pages, resolve to **131 distinct original media files**. The unchanged corporate profile adds one verified download.
- Inspected **385 supplied original media files** under the project's assets/ tree, plus all pre-existing public media (539 files before publication; 670 afterward). The inventory records file sizes, dimensions, hashes and PHP/CSS evidence. Original raster images were reviewed in contact sheets; SVG font containers are classified as font support, rather than raster-image failures.
- Cataloged another **24 files** in the legacy videos/, downloads/, and uploads/job-images/ directories, including the exact hero video and both slide images that were absent from the project's assets/ tree.
- All **132 published media/download URLs** return HTTP 200 and bytes matching their local originals. All newly published media preserve their original filenames and directory structure.
- All original assets, synthetic fallback files and previous public aliases were retained. No assets were deleted. Only referenced media were copied into public/; legacy PHP handlers and vendor scripts remain outside the served media tree.

## Implementation details

The 64-entry manifest was intentionally preserved. Its existing server-side resolver now finds every original under public/assets/images/, so those page components need no path edits. Existing home and About references now use originals. The 20 already-original Contact/Industries aliases were verified byte-for-byte before switching to their canonical original paths.

Homepage hero media are videos/Macaw1.mp4, videos/slider1.jpg and videos/slider2.jpg in PHP order. The corporate section separately uses assets/videos/corporate-video.mp4 and its explicitly referenced legacy still image. The PHP provides no first-slide poster; the synthetic poster was removed without selecting a substitute. The homepage diagram's popup uses welcome-one-img-2.png (2080 x 1114); Services retains its different PHP popup target welcome-one-img-1.jpg.

Homepage solution backgrounds and PNG icons follow index.php, including its intentional reuse of server-security, ngfw, mobile-security, dataloss-prevention and robotic-process-automation imagery for differently named offerings. The portfolio page retains the different image/icon pairings in solutions1.php. No semantic guesses were used to rename or swap these files.

The original header logo, mobile drawer logo, 35 partner logos, favicon, WhatsApp icon, principle icons and social icon variants are installed. Existing icon wrappers, dimensions and hover behavior are retained; minimal image selectors preserve the sizes formerly applied to SVG icons. Interface arrows and other controls keep their existing React Icons. The application's existing styling values remain unchanged.

ESLint now ignores the supplied assets/ reference tree: its unmodified legacy/minified vendor JavaScript is not Next.js application source. An initial lint run showed 411 errors and 2511 warnings in that archived code and the initial audit script; the audit script was converted to ES modules, the reference tree was excluded, and final lint passes with warnings forbidden.

## Unavailable or unresolved source material

| Item | Finding and action |
| --- | --- |
| Media gallery gallery-img-1-1.jpg, gallery-img-1-2.jpg, gallery-img-1-3.jpg | The exact original files exist but contain gray 555x600 size labels. They replace the app's SVG placeholders in all nine PHP gallery positions. Real event/gallery photographs were not supplied; no substitute was chosen. |
| Job-specific images | Five source files exist: uploads/job-images/104563.jpg, 209793.jpg, 221324.jpg, 361489.jpg and 36652.jpg. All show the same gray 555x600 placeholder artwork. PHP obtains filenames from database job_img records; no records/export were supplied. They remain unassigned and outside public/. |
| Legacy images/loader.png reference | This path is missing in the legacy directory. assets/images/loader.png also exists, but is a different path. The current app has no image preloader slot, so no substitution or new UI was introduced. |
| Valid populated Job Details page | No vacancy records are available. The existing unavailable-job page and its original career banner were verified at every width. Job-specific photos and populated-detail rendering cannot be verified without verified job records. |

No other requested asset was left unmatched. The unavailable real gallery/job artwork is explicitly distinguished from the successful exact-file mapping.

## Browser and build verification

Production server, installed Microsoft Edge 158.0.4370.45, 55 route/viewport combinations. Widths: 320, 390, 768, 1024 and 1440 CSS pixels (900px viewport height). All images, including lazy images, were decoded; CSS element and pseudo-element backgrounds were loaded independently. Hidden image variants were included.

| Route | Five sizes | Image/background failures | Horizontal overflow |
| --- | --- | --- | --- |
| `/` | 5/5 passed | 0 | None |
| `/about` | 5/5 passed | 0 | None |
| `/industries` | 5/5 passed | 0 | None |
| `/solutions` | 5/5 passed | 0 | None |
| `/network-security` | 5/5 passed | 0 | None |
| `/services` | 5/5 passed | 0 | None |
| `/media` | 5/5 passed | 0 | None |
| `/technology-partners` | 5/5 passed | 0 | None |
| `/career` | 5/5 passed | 0 | None |
| `/contact` | 5/5 passed | 0 | None |
| `/job-details/asset-audit-unavailable` | 5/5 passed | 0 | None |

No JavaScript runtime exceptions, synthetic image placeholder URLs, or failed media HTTP responses occurred. The unavailable Job Details document intentionally returns 404; its assets all load. Both homepage videos decode to readyState 4 at every width with no media errors. All five homepage solution groups, the full-size homepage diagram, Services diagram and Media lightboxes were also exercised. Existing unmodified bundled fonts load in the production browser.

Full-page screenshots were captured at 390 and 1440px for every route. Desktop route contact sheets and the About mobile page were visually reviewed, along with all original raster contact sheets and the oversized unused 26283 x 13142 why-choose-us copy. Screenshots are local QA artifacts under `C:\Users\OJ\AppData\Local\Temp\macaws-asset-review\screenshots`. This is media/loading verification, not a pixel comparison against a running PHP/database website or a claim of cross-browser coverage.

| Command | Result |
| --- | --- |
| npm run lint | Passed; zero application warnings/errors |
| npm run typecheck | Passed; route generation and tsc --noEmit |
| npm run build | Passed on retry; all static/dynamic routes emitted |

The initial build completed compilation and static generation but exited with an existing Next.js security-advisory reminder. Repeating the same command succeeded and retained the advisory warning. Next.js 16.4.2 was left unchanged because dependency upgrades are outside this asset-only task. A separate dependency/security update is recommended.

## Complete replacement mapping

All destination URLs below correspond to files under public/. Pixel dimensions are native dimensions; existing rendering/layout sizes were preserved. SHA-256 hashes for each mapping are in [asset-mapping.json](asset-mapping.json). Full PHP/CSS references are in [asset-inventory.json](asset-inventory.json).

### All 64 manifest references

| Previous placeholder | Original URL | Native dimensions | Source evidence |
| --- | --- | --- | --- |
| `/placeholders/remaining/backgrounds/page-header-bg.svg` | `/assets/images/backgrounds/page-header-bg.jpg` | 1080 x 477 | network-security.php:176, services.php:176, solutions.php:176; full references in asset-inventory.json |
| `/placeholders/remaining/services/endpoint-security.svg` | `/assets/images/services/endpoint-security.png` | 810 x 668 | index.php:551, solutions1.php:207 |
| `/placeholders/remaining/icon/network-security.svg` | `/assets/images/icon/network-security.png` | 90 x 90 | index.php:503, solutions1.php:211 |
| `/placeholders/remaining/services/network-security.svg` | `/assets/images/services/network-security.png` | 810 x 540 | index.php:498, solutions1.php:227 |
| `/placeholders/remaining/icon/endpoint-security.svg` | `/assets/images/icon/endpoint-security.png` | 90 x 90 | index.php:555, solutions1.php:231 |
| `/placeholders/remaining/services/server-security.svg` | `/assets/images/services/server-security.png` | 923 x 530 | index.php:602, solutions1.php:247 |
| `/placeholders/remaining/icon/server-security.svg` | `/assets/images/icon/server-security.png` | 90 x 90 | solutions1.php:251 |
| `/placeholders/remaining/backgrounds/two-section-bg.svg` | `/assets/images/backgrounds/two-section-bg.jpg` | 1920 x 940 | about.php:96, about.php:208, index.php:324; full references in asset-inventory.json |
| `/placeholders/remaining/services/email-security.svg` | `/assets/images/services/email-security.png` | 810 x 540 | solutions1.php:283 |
| `/placeholders/remaining/icon/email-security.svg` | `/assets/images/icon/email-security.png` | 90 x 90 | index.php:1114, solutions1.php:287 |
| `/placeholders/remaining/services/web-security.svg` | `/assets/images/services/web-security.png` | 810 x 565 | index.php:910, solutions1.php:302 |
| `/placeholders/remaining/icon/web-security.svg` | `/assets/images/icon/web-security.png` | 90 x 90 | solutions1.php:306 |
| `/placeholders/remaining/services/ngfw.svg` | `/assets/images/services/ngfw.png` | 740 x 541 | index.php:757, solutions1.php:321 |
| `/placeholders/remaining/icon/ngfw.svg` | `/assets/images/icon/ngfw.png` | 90 x 90 | solutions1.php:325 |
| `/placeholders/remaining/services/mobile-security.svg` | `/assets/images/services/mobile-security.png` | 810 x 635 | index.php:966, index.php:1109, solutions1.php:351; full references in asset-inventory.json |
| `/placeholders/remaining/icon/mobile-security.svg` | `/assets/images/icon/mobile-security.png` | 90 x 90 | solutions1.php:356, solutions1.php:432 |
| `/placeholders/remaining/services/dataloss-prevention.svg` | `/assets/images/services/dataloss-prevention.png` | 810 x 645 | index.php:1013, index.php:1154, solutions1.php:371; full references in asset-inventory.json |
| `/placeholders/remaining/icon/dataloss-prevention.svg` | `/assets/images/icon/dataloss-prevention.png` | 90 x 90 | solutions1.php:376, solutions1.php:452 |
| `/placeholders/remaining/services/robotic-process-automation.svg` | `/assets/images/services/robotic-process-automation.png` | 810 x 728 | index.php:1058, index.php:1198, solutions1.php:391; full references in asset-inventory.json |
| `/placeholders/remaining/icon/robotic-process-automation.svg` | `/assets/images/icon/robotic-process-automation.png` | 90 x 90 | solutions1.php:396, solutions1.php:472 |
| `/placeholders/remaining/resources/welcome-one-img-1.jpg.svg` | `/assets/images/resources/welcome-one-img-1.jpg` | 1080 x 608 | network-security.php:256, network-security.php:282, network-security.php:410; full references in asset-inventory.json |
| `/placeholders/remaining/resources/welcome-one-img-1.png.svg` | `/assets/images/resources/welcome-one-img-1.png` | 1080 x 608 | index.php:1506, services.php:251 |
| `/placeholders/remaining/backgrounds/media-banner.svg` | `/assets/images/backgrounds/media-banner.jpg` | 1080 x 643 | media.php:75 |
| `/placeholders/remaining/gallery/gallery-img-1-1.svg` | `/assets/images/gallery/gallery-img-1-1.jpg` | 555 x 600 | media.php:103, media.php:105, media.php:142; full references in asset-inventory.json |
| `/placeholders/remaining/gallery/gallery-img-1-2.svg` | `/assets/images/gallery/gallery-img-1-2.jpg` | 555 x 600 | media.php:116, media.php:118, media.php:155; full references in asset-inventory.json |
| `/placeholders/remaining/gallery/gallery-img-1-3.svg` | `/assets/images/gallery/gallery-img-1-3.jpg` | 555 x 600 | media.php:129, media.php:131, media.php:168; full references in asset-inventory.json |
| `/placeholders/remaining/backgrounds/career-new-banner.svg` | `/assets/images/backgrounds/career-new-banner.jpg` | 1080 x 500 | career.php:86 |
| `/placeholders/remaining/backgrounds/career-banner.svg` | `/assets/images/backgrounds/career-banner.jpg` | 1080 x 388 | job-details.php:87 |
| `/placeholders/remaining/backgrounds/industry-banner.svg` | `/assets/images/backgrounds/industry-banner.jpg` | 1080 x 720 | technology-partners.php:75 |
| `/placeholders/remaining/partners/aws.svg` | `/assets/images/partners/aws.png` | 125 x 50 | index.php:1362, index.php:1402, technology-partners.php:103 |
| `/placeholders/remaining/partners/azure.svg` | `/assets/images/partners/azure.png` | 125 x 50 | index.php:1363, index.php:1403, technology-partners.php:107 |
| `/placeholders/remaining/partners/barracuda.svg` | `/assets/images/partners/barracuda.png` | 125 x 50 | index.php:1364, index.php:1404, technology-partners.php:111 |
| `/placeholders/remaining/partners/cato-networks.svg` | `/assets/images/partners/cato-networks.png` | 125 x 50 | index.php:1365, index.php:1405, technology-partners.php:115 |
| `/placeholders/remaining/partners/checkpoint.svg` | `/assets/images/partners/checkpoint.png` | 125 x 50 | index.php:1366, index.php:1406, technology-partners.php:119 |
| `/placeholders/remaining/partners/cisco.svg` | `/assets/images/partners/cisco.png` | 125 x 50 | index.php:1367, index.php:1407, technology-partners.php:123 |
| `/placeholders/remaining/partners/cloudflare.svg` | `/assets/images/partners/cloudflare.png` | 125 x 50 | index.php:1368, index.php:1408, technology-partners.php:127 |
| `/placeholders/remaining/partners/commvault.svg` | `/assets/images/partners/commvault.png` | 125 x 50 | index.php:1369, index.php:1409, technology-partners.php:131 |
| `/placeholders/remaining/partners/crowdstrike.svg` | `/assets/images/partners/crowdstrike.png` | 125 x 50 | index.php:1370, index.php:1410, technology-partners.php:135 |
| `/placeholders/remaining/partners/data-resolve.svg` | `/assets/images/partners/data-resolve.png` | 125 x 50 | index.php:1371, index.php:1411, technology-partners.php:139 |
| `/placeholders/remaining/partners/druva.svg` | `/assets/images/partners/druva.png` | 125 x 50 | index.php:1372, index.php:1412, technology-partners.php:143 |
| `/placeholders/remaining/partners/everest-ims.svg` | `/assets/images/partners/everest-ims.png` | 125 x 50 | index.php:1373, index.php:1413, technology-partners.php:147 |
| `/placeholders/remaining/partners/exabeam.svg` | `/assets/images/partners/exabeam.png` | 125 x 50 | index.php:1374, index.php:1414, technology-partners.php:151 |
| `/placeholders/remaining/partners/forcepoint.svg` | `/assets/images/partners/forcepoint.png` | 125 x 50 | index.php:1375, index.php:1415, technology-partners.php:155 |
| `/placeholders/remaining/partners/fortinet.svg` | `/assets/images/partners/fortinet.png` | 125 x 50 | index.php:1376, index.php:1416, technology-partners.php:159 |
| `/placeholders/remaining/partners/google-cloud.svg` | `/assets/images/partners/google-cloud.png` | 125 x 50 | index.php:1377, index.php:1417, technology-partners.php:163 |
| `/placeholders/remaining/partners/infoblox.svg` | `/assets/images/partners/infoblox.png` | 125 x 50 | index.php:1378, index.php:1418, technology-partners.php:167 |
| `/placeholders/remaining/partners/kaspersky.svg` | `/assets/images/partners/kaspersky.png` | 125 x 50 | index.php:1379, index.php:1419, technology-partners.php:171 |
| `/placeholders/remaining/partners/manageengine.svg` | `/assets/images/partners/manageengine.png` | 125 x 50 | index.php:1380, index.php:1420, technology-partners.php:175 |
| `/placeholders/remaining/partners/mimecast.svg` | `/assets/images/partners/mimecast.png` | 125 x 50 | index.php:1381, index.php:1421, technology-partners.php:179 |
| `/placeholders/remaining/partners/motadata.svg` | `/assets/images/partners/motadata.png` | 125 x 50 | index.php:1382, index.php:1422, technology-partners.php:183 |
| `/placeholders/remaining/partners/netskope.svg` | `/assets/images/partners/netskope.png` | 125 x 50 | index.php:1383, index.php:1423, technology-partners.php:187 |
| `/placeholders/remaining/partners/paloalto.svg` | `/assets/images/partners/paloalto.png` | 125 x 50 | index.php:1384, index.php:1424, technology-partners.php:191 |
| `/placeholders/remaining/partners/proofpoint.svg` | `/assets/images/partners/proofpoint.png` | 125 x 50 | index.php:1385, index.php:1425, technology-partners.php:195 |
| `/placeholders/remaining/partners/qradar.svg` | `/assets/images/partners/qradar.png` | 125 x 50 | index.php:1386, index.php:1426, technology-partners.php:199 |
| `/placeholders/remaining/partners/rubrik.svg` | `/assets/images/partners/rubrik.png` | 125 x 50 | index.php:1387, index.php:1427, technology-partners.php:203 |
| `/placeholders/remaining/partners/seceon.svg` | `/assets/images/partners/seceon.png` | 125 x 50 | index.php:1388, index.php:1428, technology-partners.php:207 |
| `/placeholders/remaining/partners/sentinelone.svg` | `/assets/images/partners/sentinelone.png` | 125 x 50 | index.php:1389, index.php:1429, technology-partners.php:211 |
| `/placeholders/remaining/partners/sophos.svg` | `/assets/images/partners/sophos.png` | 125 x 50 | index.php:1390, index.php:1430, technology-partners.php:215 |
| `/placeholders/remaining/partners/soti.svg` | `/assets/images/partners/soti.png` | 125 x 50 | index.php:1391, index.php:1431, technology-partners.php:219 |
| `/placeholders/remaining/partners/splunk.svg` | `/assets/images/partners/splunk.png` | 125 x 50 | index.php:1392, index.php:1432, technology-partners.php:223 |
| `/placeholders/remaining/partners/tenable.svg` | `/assets/images/partners/tenable.png` | 125 x 50 | index.php:1393, index.php:1433, technology-partners.php:227 |
| `/placeholders/remaining/partners/trellix.svg` | `/assets/images/partners/trellix.png` | 125 x 50 | index.php:1394, index.php:1434, technology-partners.php:231 |
| `/placeholders/remaining/partners/veeam.svg` | `/assets/images/partners/veeam.png` | 125 x 50 | index.php:1395, index.php:1435, technology-partners.php:235 |
| `/placeholders/remaining/partners/zscaler.svg` | `/assets/images/partners/zscaler.png` | 125 x 50 | index.php:1396, index.php:1436, technology-partners.php:239 |

### Homepage, earlier pages, shared logos and icons

| Previous reference or slot | Original URL | Native dimensions | Source evidence |
| --- | --- | --- | --- |
| `/placeholders/logo.svg` | `/assets/images/resources/logo-1.png` | 980 x 213 | includes/header.php:7, includes/header1.php:7 |
| `mobile drawer logo` | `/assets/images/resources/logo-2.png` | 170 x 44 | includes/mobile-nav.php:8 |
| `/placeholders/hero-1.svg + /videos/placeholder.webm (hero)` | `/videos/Macaw1.mp4` | 900 x 500 (video) | index.php:201 |
| `/placeholders/hero-2.svg` | `/videos/slider1.jpg` | 900 x 501 | index.php:224 |
| `/placeholders/hero-3.svg` | `/videos/slider2.jpg` | 900 x 501 | index.php:245 |
| `/videos/placeholder.webm (company)` | `/assets/videos/corporate-video.mp4` | 1280 x 720 (video) | index.php:376 |
| `/placeholders/video.svg` | `/assets/images/resources/corporate-video.jpg` | 1920 x 1080 | index.php:378 (commented fallback) |
| `/placeholders/feature.svg` | `/assets/images/resources/why-choose-us.jpg` | 1980 x 990 | index.php:1445 |
| `/placeholders/services.svg (thumbnail)` | `/assets/images/resources/welcome-one-img-1.png` | 1080 x 608 | index.php:1506, services.php:251 |
| `/placeholders/services.svg (homepage lightbox)` | `/assets/images/resources/welcome-one-img-2.png` | 2080 x 1114 | index.php:1508 |
| `/placeholders/about/banner.svg` | `/assets/images/backgrounds/about-banner.jpg` | 1080 x 771 | about.php:78 |
| `/placeholders/about/principles.svg` | `/assets/images/backgrounds/about-background.jpg` | 6067 x 3467 | about.php:138 |
| `/placeholders/about/story.svg` | `/assets/images/resources/about.jpg` | 425 x 500 | about.php:123 |
| `/placeholders/about/founder.svg` | `/assets/images/testimonial/testimonial-1-1.jpg` | 222 x 240 | about.php:247 |
| `/icons/favicon.png` | `/assets/images/favicons/favicon.png` | 50 x 50 | about.php:10, about.php:11, career.php:18; full references in asset-inventory.json |
| `Apple touch icon` | `/assets/images/favicons/apple-touch-icon.png` | 180 x 180 | about.php:9, career.php:17, contact.php:9; full references in asset-inventory.json |
| `/placeholders/about/team-1.svg` | `/assets/images/team/solution-consulting.jpg` | 600 x 438 | about.php:285 |
| `/placeholders/about/team-2.svg` | `/assets/images/team/pre-sales.jpg` | 600 x 438 | about.php:305 |
| `/placeholders/about/team-3.svg` | `/assets/images/team/post-sales.jpg` | 600 x 438 | about.php:324 |
| `/placeholders/about/team-4.svg` | `/assets/images/team/customer-support.jpg` | 600 x 438 | about.php:343 |
| `/placeholders/solutions/network-security.svg` | `/assets/images/services/network-security.png` | 810 x 540 | index.php:498, solutions1.php:227 |
| `homepage solution 1 React icon` | `/assets/images/icon/network-security.png` | 90 x 90 | index.php:503, solutions1.php:211 |
| `/placeholders/solutions/endpoint-security.svg` | `/assets/images/services/endpoint-security.png` | 810 x 668 | index.php:551, solutions1.php:207 |
| `homepage solution 2 React icon` | `/assets/images/icon/endpoint-security.png` | 90 x 90 | index.php:555, solutions1.php:231 |
| `/placeholders/solutions/cloud-security.svg` | `/assets/images/services/server-security.png` | 923 x 530 | index.php:602, solutions1.php:247 |
| `homepage solution 3 React icon` | `/assets/images/icon/cloud-security.png` | 90 x 90 | index.php:607 |
| `/placeholders/solutions/identity-and-access-management.svg` | `/assets/images/services/identity-and-access-management.png` | 675 x 557 | index.php:663 |
| `homepage solution 4 React icon` | `/assets/images/icon/identity-and-access-management.png` | 90 x 90 | index.php:668 |
| `/placeholders/solutions/mobile-device-management.svg` | `/assets/images/services/mobile-device-management.png` | 750 x 619 | index.php:712 |
| `homepage solution 5 React icon` | `/assets/images/icon/mobile-device-management.png` | 90 x 90 | index.php:717 |
| `/placeholders/solutions/dc-dr.svg` | `/assets/images/services/ngfw.png` | 740 x 541 | index.php:757, solutions1.php:321 |
| `homepage solution 6 React icon` | `/assets/images/icon/dc-dr.png` | 90 x 90 | index.php:762 |
| `/placeholders/solutions/internet-of-things-iot.svg` | `/assets/images/services/iot.png` | 500 x 413 | index.php:815 |
| `homepage solution 7 React icon` | `/assets/images/icon/iot.png` | 90 x 90 | index.php:820 |
| `/placeholders/solutions/vulnerability-assessment.svg` | `/assets/images/services/vulnerability-assessment.png` | 500 x 413 | index.php:860 |
| `homepage solution 8 React icon` | `/assets/images/icon/vulnerability-assessment.png` | 90 x 90 | index.php:865 |
| `/placeholders/solutions/brower-web-security.svg` | `/assets/images/services/web-security.png` | 810 x 565 | index.php:910, solutions1.php:302 |
| `homepage solution 9 React icon` | `/assets/images/icon/browser-security.png` | 90 x 90 | index.php:915 |
| `/placeholders/solutions/sase.svg` | `/assets/images/services/mobile-security.png` | 810 x 635 | index.php:966, index.php:1109, solutions1.php:351; full references in asset-inventory.json |
| `homepage solution 10 React icon` | `/assets/images/icon/sase.png` | 90 x 90 | index.php:971 |
| `/placeholders/solutions/siem-soar-ueba.svg` | `/assets/images/services/dataloss-prevention.png` | 810 x 645 | index.php:1013, index.php:1154, solutions1.php:371; full references in asset-inventory.json |
| `homepage solution 11 React icon` | `/assets/images/icon/siem.png` | 90 x 90 | index.php:1018 |
| `/placeholders/solutions/ai-ml-security.svg` | `/assets/images/services/robotic-process-automation.png` | 810 x 728 | index.php:1058, index.php:1198, solutions1.php:391; full references in asset-inventory.json |
| `homepage solution 12 React icon` | `/assets/images/icon/ai.png` | 90 x 90 | index.php:1063 |
| `/placeholders/solutions/email-security.svg` | `/assets/images/services/mobile-security.png` | 810 x 635 | index.php:966, index.php:1109, solutions1.php:351; full references in asset-inventory.json |
| `homepage solution 13 React icon` | `/assets/images/icon/email-security.png` | 90 x 90 | index.php:1114, solutions1.php:287 |
| `/placeholders/solutions/ztna-ztsa.svg` | `/assets/images/services/dataloss-prevention.png` | 810 x 645 | index.php:1013, index.php:1154, solutions1.php:371; full references in asset-inventory.json |
| `homepage solution 14 React icon` | `/assets/images/icon/ztna-ztsa.png` | 90 x 90 | index.php:1159 |
| `/placeholders/solutions/dlp.svg` | `/assets/images/services/robotic-process-automation.png` | 810 x 728 | index.php:1058, index.php:1198, solutions1.php:391; full references in asset-inventory.json |
| `homepage solution 15 React icon` | `/assets/images/icon/dlp.png` | 90 x 90 | index.php:1203 |
| `/placeholders/partners/aws.svg` | `/assets/images/partners/aws.png` | 125 x 50 | index.php:1362, index.php:1402, technology-partners.php:103 |
| `/placeholders/partners/azure.svg` | `/assets/images/partners/azure.png` | 125 x 50 | index.php:1363, index.php:1403, technology-partners.php:107 |
| `/placeholders/partners/barracuda.svg` | `/assets/images/partners/barracuda.png` | 125 x 50 | index.php:1364, index.php:1404, technology-partners.php:111 |
| `/placeholders/partners/cato-networks.svg` | `/assets/images/partners/cato-networks.png` | 125 x 50 | index.php:1365, index.php:1405, technology-partners.php:115 |
| `/placeholders/partners/checkpoint.svg` | `/assets/images/partners/checkpoint.png` | 125 x 50 | index.php:1366, index.php:1406, technology-partners.php:119 |
| `/placeholders/partners/cisco.svg` | `/assets/images/partners/cisco.png` | 125 x 50 | index.php:1367, index.php:1407, technology-partners.php:123 |
| `/placeholders/partners/cloudflare.svg` | `/assets/images/partners/cloudflare.png` | 125 x 50 | index.php:1368, index.php:1408, technology-partners.php:127 |
| `/placeholders/partners/commvault.svg` | `/assets/images/partners/commvault.png` | 125 x 50 | index.php:1369, index.php:1409, technology-partners.php:131 |
| `/placeholders/partners/crowdstrike.svg` | `/assets/images/partners/crowdstrike.png` | 125 x 50 | index.php:1370, index.php:1410, technology-partners.php:135 |
| `/placeholders/partners/data-resolve.svg` | `/assets/images/partners/data-resolve.png` | 125 x 50 | index.php:1371, index.php:1411, technology-partners.php:139 |
| `/placeholders/partners/druva.svg` | `/assets/images/partners/druva.png` | 125 x 50 | index.php:1372, index.php:1412, technology-partners.php:143 |
| `/placeholders/partners/everest-ims.svg` | `/assets/images/partners/everest-ims.png` | 125 x 50 | index.php:1373, index.php:1413, technology-partners.php:147 |
| `/placeholders/partners/exabeam.svg` | `/assets/images/partners/exabeam.png` | 125 x 50 | index.php:1374, index.php:1414, technology-partners.php:151 |
| `/placeholders/partners/forcepoint.svg` | `/assets/images/partners/forcepoint.png` | 125 x 50 | index.php:1375, index.php:1415, technology-partners.php:155 |
| `/placeholders/partners/fortinet.svg` | `/assets/images/partners/fortinet.png` | 125 x 50 | index.php:1376, index.php:1416, technology-partners.php:159 |
| `/placeholders/partners/google-cloud.svg` | `/assets/images/partners/google-cloud.png` | 125 x 50 | index.php:1377, index.php:1417, technology-partners.php:163 |
| `/placeholders/partners/infoblox.svg` | `/assets/images/partners/infoblox.png` | 125 x 50 | index.php:1378, index.php:1418, technology-partners.php:167 |
| `/placeholders/partners/kaspersky.svg` | `/assets/images/partners/kaspersky.png` | 125 x 50 | index.php:1379, index.php:1419, technology-partners.php:171 |
| `/placeholders/partners/manageengine.svg` | `/assets/images/partners/manageengine.png` | 125 x 50 | index.php:1380, index.php:1420, technology-partners.php:175 |
| `/placeholders/partners/mimecast.svg` | `/assets/images/partners/mimecast.png` | 125 x 50 | index.php:1381, index.php:1421, technology-partners.php:179 |
| `/placeholders/partners/motadata.svg` | `/assets/images/partners/motadata.png` | 125 x 50 | index.php:1382, index.php:1422, technology-partners.php:183 |
| `/placeholders/partners/netskope.svg` | `/assets/images/partners/netskope.png` | 125 x 50 | index.php:1383, index.php:1423, technology-partners.php:187 |
| `/placeholders/partners/paloalto.svg` | `/assets/images/partners/paloalto.png` | 125 x 50 | index.php:1384, index.php:1424, technology-partners.php:191 |
| `/placeholders/partners/proofpoint.svg` | `/assets/images/partners/proofpoint.png` | 125 x 50 | index.php:1385, index.php:1425, technology-partners.php:195 |
| `/placeholders/partners/qradar.svg` | `/assets/images/partners/qradar.png` | 125 x 50 | index.php:1386, index.php:1426, technology-partners.php:199 |
| `/placeholders/partners/rubrik.svg` | `/assets/images/partners/rubrik.png` | 125 x 50 | index.php:1387, index.php:1427, technology-partners.php:203 |
| `/placeholders/partners/seceon.svg` | `/assets/images/partners/seceon.png` | 125 x 50 | index.php:1388, index.php:1428, technology-partners.php:207 |
| `/placeholders/partners/sentinelone.svg` | `/assets/images/partners/sentinelone.png` | 125 x 50 | index.php:1389, index.php:1429, technology-partners.php:211 |
| `/placeholders/partners/sophos.svg` | `/assets/images/partners/sophos.png` | 125 x 50 | index.php:1390, index.php:1430, technology-partners.php:215 |
| `/placeholders/partners/soti.svg` | `/assets/images/partners/soti.png` | 125 x 50 | index.php:1391, index.php:1431, technology-partners.php:219 |
| `/placeholders/partners/splunk.svg` | `/assets/images/partners/splunk.png` | 125 x 50 | index.php:1392, index.php:1432, technology-partners.php:223 |
| `/placeholders/partners/tenable.svg` | `/assets/images/partners/tenable.png` | 125 x 50 | index.php:1393, index.php:1433, technology-partners.php:227 |
| `/placeholders/partners/trellix.svg` | `/assets/images/partners/trellix.png` | 125 x 50 | index.php:1394, index.php:1434, technology-partners.php:231 |
| `/placeholders/partners/veeam.svg` | `/assets/images/partners/veeam.png` | 125 x 50 | index.php:1395, index.php:1435, technology-partners.php:235 |
| `/placeholders/partners/zscaler.svg` | `/assets/images/partners/zscaler.png` | 125 x 50 | index.php:1396, index.php:1436, technology-partners.php:239 |
| `About mission React icon` | `/assets/images/icon/mission.png` | 256 x 256 | about.php:150 |
| `About mission hover React icon` | `/assets/images/icon/mission1.png` | 256 x 256 | about.php:153 |
| `About vision React icon` | `/assets/images/icon/vision.png` | 256 x 256 | about.php:169 |
| `About vision hover React icon` | `/assets/images/icon/vision1.png` | 256 x 256 | about.php:172 |
| `About values React icon` | `/assets/images/icon/values.png` | 256 x 256 | about.php:187 |
| `About values hover React icon` | `/assets/images/icon/values1.png` | 256 x 256 | about.php:190 |
| `social linkedin light React icon` | `/assets/images/icon/linkedin.png` | 32 x 32 | includes/footer.php:19, includes/footer1.php:19, includes/header.php:56; full references in asset-inventory.json |
| `social linkedin dark React icon` | `/assets/images/icon/linkedin1.png` | 32 x 32 | includes/header.php:55, includes/header1.php:74 |
| `social twitter light React icon` | `/assets/images/icon/twitter.png` | 32 x 32 | includes/footer.php:20, includes/footer1.php:20 |
| `social twitter dark React icon` | `/assets/images/icon/twitter1.png` | 32 x 32 | includes/header.php:58, includes/header1.php:77 |
| `social facebook light React icon` | `/assets/images/icon/facebook.png` | 32 x 32 | includes/footer.php:21, includes/footer1.php:21 |
| `social facebook dark React icon` | `/assets/images/icon/facebook1.png` | 32 x 32 | includes/header.php:59, includes/header1.php:78 |
| `WhatsApp React icon` | `/assets/images/icon/whatsapp.png` | 512 x 512 | includes/float-icon.php:4 |
| `/images/contact-banner.jpg` | `/assets/images/backgrounds/contact-banner.jpg` | 1080 x 401 | contact.php:78 |
| `/images/contact-footer-map.png` | `/assets/images/shapes/site-footer-shape-1.png` | 1323 x 586 | includes/footer.php:4, includes/footer1.php:4 |
| `/images/industries/banner.jpg` | `/assets/images/backgrounds/industry-new-banner.jpg` | 1080 x 500 | industries.php:75 |
| `/images/industries/background.jpg` | `/assets/images/backgrounds/two-section-bg.jpg` | 1920 x 940 | about.php:96, about.php:208, index.php:324; full references in asset-inventory.json |
| `/images/industries/icons/bfsi.png` | `/assets/images/icon/bfsi.png` | 256 x 256 | industries.php:105 |
| `/images/industries/icons/manufacturing.png` | `/assets/images/icon/manufacturing.png` | 256 x 256 | industries.php:117 |
| `/images/industries/icons/healthcare.png` | `/assets/images/icon/healthcare.png` | 256 x 256 | industries.php:129 |
| `/images/industries/icons/pharmaceutical.png` | `/assets/images/icon/pharmaceutical.png` | 256 x 256 | industries.php:141 |
| `/images/industries/icons/education.png` | `/assets/images/icon/education.png` | 256 x 256 | industries.php:153 |
| `/images/industries/icons/government.png` | `/assets/images/icon/government.png` | 256 x 256 | industries.php:165 |
| `/images/industries/icons/media.png` | `/assets/images/icon/media.png` | 256 x 256 | industries.php:177 |
| `/images/industries/icons/energy.png` | `/assets/images/icon/energy.png` | 256 x 256 | industries.php:189 |
| `/images/industries/icons/telecom.png` | `/assets/images/icon/telecom.png` | 256 x 256 | industries.php:201 |
| `/images/industries/icons/mining.png` | `/assets/images/icon/mining.png` | 256 x 256 | industries.php:213 |
| `/images/industries/icons/it.png` | `/assets/images/icon/it.png` | 256 x 256 | industries.php:237 |
| `/images/industries/icons/science.png` | `/assets/images/icon/science.png` | 256 x 256 | industries.php:249 |
| `/images/industries/icons/automobile.png` | `/assets/images/icon/automobile.png` | 256 x 256 | industries.php:261 |
| `/images/industries/icons/hospitality.png` | `/assets/images/icon/hospitality.png` | 256 x 256 | industries.php:273 |
| `/images/industries/icons/ites.png` | `/assets/images/icon/ites.png` | 256 x 256 | industries.php:285 |
| `/images/industries/icons/bpm.png` | `/assets/images/icon/bpm.png` | 256 x 256 | industries.php:297 |

## Audit artifacts

- [Unused original assets](unused-original-assets.md): every unused original filename with legacy-reference context; no deletion performed.
- [Asset inventory](asset-inventory.json): all project/public media, dimensions, hashes, all 64 matches, and parsed reference lines.
- [Additional legacy media](legacy-additional-media.json): source-only videos, slide images, PDF and job images.
- [Complete machine-readable mapping](asset-mapping.json).
- [Browser and HTTP results](asset-verification.json): all 55 combinations, additional lightbox/group checks, video decoding, and 132 direct URL/hash checks.
- [Inventory script](asset-inventory.mjs): node docs/asset-inventory.mjs, optionally followed by the legacy root path.
- [Browser verification script](verify-assets.mjs): run against the production preview and a temporary Edge DevTools endpoint; environment variables ASSET_AUDIT_URL and ASSET_AUDIT_CDP select endpoints.
