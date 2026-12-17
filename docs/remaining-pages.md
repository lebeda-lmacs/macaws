# Remaining public pages

This is the earlier page-implementation record. Its pending-asset statements are
superseded by the [completed asset replacement report](asset-replacement-report.md).
All 64 listed originals are now installed and verified.

Implemented against `D:\OLD MACAWS\WEBSITE`. Existing Home, About, Industries,
and Contact page source files are unchanged. Header/footer changes only enable
navigation and connect the new destinations. No dependencies, backend, database,
authentication, or PHP form handlers were added.

## Routes and functionality

| Route | Original reference | Implemented behavior |
| --- | --- | --- |
| `/solutions` | `solutions1.php` | Four alternating sections, all 12 cards in original order, original descriptions/icons/background placements, hover treatment, Network Security link, summary popups for unavailable detail content. |
| `/network-security` | `network-security.php`, `solutions.php` | Shared implementation of their identical body: 12 alternating image/accordion sections, original paragraphs, three panels per section, original initial open states and shared accordion grouping. |
| `/services` | `services.php` | Banner, breadcrumb, original heading and four service items, 5/7 desktop columns, PNG thumbnail opening the original JPG reference. |
| `/media` | `media.php` | Nine gallery positions in source order (1, 2, 3 repeated three times), original 555:600 proportions, red hover overlay, image popup, previous/next arrows, keyboard navigation. |
| `/technology-partners` | `technology-partners.php` | All 35 logos in source order, 6/4/3/2 responsive columns, original popup headings and four-item lists. |
| `/career` | `career.php`, validation constraints from `career-action.php` | Original banner, introduction, two-column desktop form/job layout, accessible validation and local feedback, shared local job source, empty state. |
| `/job-details/[id]` | `job-details.php` | Original banner/breadcrumb and two-column details; title, date, multiline description, image, application action; unavailable-job page with Career return link. |

Native dialogs support Escape, backdrop dismissal, focus containment, scroll
locking, and focus restoration. Gallery images can also be clicked to close.
Shared Reveal animations and reduced-motion behavior are retained.

`/solutions1` and `/solutions1.php` redirect to the portfolio. The original
`/solutions.php` and `/network-security.php` redirect to `/network-security`.
The other implemented `.php` page URLs redirect to their equivalent clean URLs.
`/job-details.php?job_id=123` preserves the identifier through
`/job-details?job_id=123` to `/job-details/123`; a missing identifier returns to
Career. These are routing aliases, not PHP handlers.

Resources remains a dropdown. Corporate Profile remains present alongside Media
and Technology Partners. The desktop and mobile navigation designs are unchanged;
Escape and mobile focus restoration remain functional. Footer Technology
Solutions and Services links now open the new routes.

## Source limitations retained explicitly

- `solutions.php` and `network-security.php` have byte-identical content after
  their banners. They contain 12 repeating sections, only two alternating
  layouts, and Lorem Ipsum in Benefits/Advantages and Technology Partners. Those
  repetitions and wording are preserved in one implementation.
- Every portfolio card originally linked to `solution-details1.php`, which is
  absent. Network Security now opens the supplied matching detail content.
  Other cards show their original summary with a short unavailable-details
  message; no additional solution descriptions or fictional detail pages exist.
- Services, Media, Solutions, Network Security, and Technology Partners retain
  the source's smartphone/laptop repair banner description. Services retains
  `Rservices, phpoutine Assessment and Monitoring`. Career retains
  `LATEST LOB OPENINGS`; the portfolio retains `Brower Security`.
- The 35 partner popups all contain the same four recruitment-related bullets
  in the PHP. Those are preserved on the partner page, including source spellings
  such as `MINECAST`, `SENTINAL ONE`, and `SOPOS`. They are not treated as Career
  vacancies.
- No job records or database export were provided. `jobs.ts` remains empty.
  The only detail fields referenced by PHP are `job_id`, `job_title`, `job_date`,
  `job_desc`, `job_img`, and `job_link`; the typed local structure covers all six.
- The existing footer's Privacy Policy and Terms of Service destinations still
  use the existing 404 page because no legal source content was supplied. They
  were already reserved routes and are outside this implementation.

## Files

Created:

- `next.config.ts`: legacy route redirects.
- `src/app/solutions/{page,portfolio-card}.tsx`.
- `src/app/network-security/{page,network-accordions}.tsx`.
- `src/app/services/page.tsx`, `src/app/media/page.tsx`.
- `src/app/technology-partners/{page,partner-grid}.tsx`.
- `src/app/career/{page,career-form}.tsx`.
- `src/app/job-details/page.tsx`, `src/app/job-details/[id]/{page,not-found}.tsx`.
- `src/components/remaining/{page-shell,dialog,image-gallery}.tsx` and
  `pages.module.css`: components and styles scoped to the new routes.
- `src/lib/remaining/{assets.ts,assets.json,portfolio.json,partners.json,jobs.ts}`:
  original asset references, extracted text, and local vacancy model.
- `public/placeholders/remaining/`: labeled, dimensioned SVG image placeholders.
- `docs/remaining-pages.md`: this report and asset inventory.

Modified:

- `src/components/site-header.tsx`: remove disabled navigation gates.
- `src/lib/site-content.ts`: new route targets and Technology Partners menu item.
- `src/components/site-footer.tsx`: two destination updates.
- `README.md`: current route and maintenance instructions.

## Verification

- ESLint with warnings disallowed, generated route types/TypeScript, and the
  production build all pass.
- Installed Edge browser: new pages, unavailable-job route, and all four existing
  pages checked at 320, 390, 768, and 1440 pixels. No horizontal document overflow
  or broken image loads; no JavaScript runtime exceptions.
- Browser interaction checks: nine-image gallery and keyboard navigation,
  Escape/focus restoration, partner count and popups, all 36 accordion controls,
  twelve portfolio cards, and unavailable-details feedback.
- Career checks: all required fields, phone format, non-PDF files, oversized
  PDFs, renamed non-PDF files, valid local feedback, and unchanged query string.
- Desktop Resources and mobile Resources, drawer Escape, and focus restoration
  checked. Original source content compared with extracted portfolio/partner data.
- A temporary local job fixture verifies that Career and Job Details consume the
  same source, including date, description, image, and application link. It is
  removed after verification; no fabricated vacancy is retained.
- Legacy redirects and job identifier forwarding checked over local HTTP.

Visual fidelity of final images/logos remains dependent on replacing the
placeholders. The browser checks validate the implemented layout and behavior;
they are not a pixel comparison against a running PHP/database site.

## Assets to add

Add originals at the following paths under `public/`, then rebuild or restart
development. The complete machine-readable inventory, including original pixel
dimensions and current placeholders, is `src/lib/remaining/assets.json`.

- `assets/images/backgrounds/page-header-bg.jpg`
- `assets/images/services/endpoint-security.png`
- `assets/images/icon/network-security.png`
- `assets/images/services/network-security.png`
- `assets/images/icon/endpoint-security.png`
- `assets/images/services/server-security.png`
- `assets/images/icon/server-security.png`
- `assets/images/backgrounds/two-section-bg.jpg`
- `assets/images/services/email-security.png`
- `assets/images/icon/email-security.png`
- `assets/images/services/web-security.png`
- `assets/images/icon/web-security.png`
- `assets/images/services/ngfw.png`
- `assets/images/icon/ngfw.png`
- `assets/images/services/mobile-security.png`
- `assets/images/icon/mobile-security.png`
- `assets/images/services/dataloss-prevention.png`
- `assets/images/icon/dataloss-prevention.png`
- `assets/images/services/robotic-process-automation.png`
- `assets/images/icon/robotic-process-automation.png`
- `assets/images/resources/welcome-one-img-1.jpg`
- `assets/images/resources/welcome-one-img-1.png`
- `assets/images/backgrounds/media-banner.jpg`
- `assets/images/gallery/gallery-img-1-1.jpg`
- `assets/images/gallery/gallery-img-1-2.jpg`
- `assets/images/gallery/gallery-img-1-3.jpg`
- `assets/images/backgrounds/career-new-banner.jpg`
- `assets/images/backgrounds/career-banner.jpg`
- `assets/images/backgrounds/industry-banner.jpg`
- `assets/images/partners/aws.png`
- `assets/images/partners/azure.png`
- `assets/images/partners/barracuda.png`
- `assets/images/partners/cato-networks.png`
- `assets/images/partners/checkpoint.png`
- `assets/images/partners/cisco.png`
- `assets/images/partners/cloudflare.png`
- `assets/images/partners/commvault.png`
- `assets/images/partners/crowdstrike.png`
- `assets/images/partners/data-resolve.png`
- `assets/images/partners/druva.png`
- `assets/images/partners/everest-ims.png`
- `assets/images/partners/exabeam.png`
- `assets/images/partners/forcepoint.png`
- `assets/images/partners/fortinet.png`
- `assets/images/partners/google-cloud.png`
- `assets/images/partners/infoblox.png`
- `assets/images/partners/kaspersky.png`
- `assets/images/partners/manageengine.png`
- `assets/images/partners/mimecast.png`
- `assets/images/partners/motadata.png`
- `assets/images/partners/netskope.png`
- `assets/images/partners/paloalto.png`
- `assets/images/partners/proofpoint.png`
- `assets/images/partners/qradar.png`
- `assets/images/partners/rubrik.png`
- `assets/images/partners/seceon.png`
- `assets/images/partners/sentinelone.png`
- `assets/images/partners/sophos.png`
- `assets/images/partners/soti.png`
- `assets/images/partners/splunk.png`
- `assets/images/partners/tenable.png`
- `assets/images/partners/trellix.png`
- `assets/images/partners/veeam.png`
- `assets/images/partners/zscaler.png`
