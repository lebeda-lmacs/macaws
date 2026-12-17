# Macaws Infotech website

Next.js App Router website with TypeScript, Tailwind CSS, and ESLint. The homepage
recreates the supplied legacy PHP homepage and video reference, using verified
original media assets. Header, footer, and floating controls are shared through the
root layout.

## Prerequisites

- Node.js 22.18.0 or newer (use a supported LTS release).
- npm 10 or newer.

## Install and run

Run all commands from the project root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 to view the homepage.
On Windows PowerShell, use `npm.cmd` in place of `npm` if execution policy blocks
the `npm.ps1` launcher.

## Commands

```sh
npm run lint       # ESLint; warnings fail the check
npm run typecheck  # Generate route types and check TypeScript
npm run build      # Production build, including TypeScript validation
npm start          # Serve the production build
```

Use `npm install` when changing dependencies and commit `package-lock.json`.
No environment variables are required yet.

## Structure

```text
src/
  app/             # Routes, required root layout, and global styles
  components/      # Shared reusable components
  sections/        # Page sections added during recreation
  lib/             # Shared utilities and future API integration
  types/           # Shared TypeScript types
public/
  images/          # Original images and logos
  icons/           # Icons and favicon assets
  fonts/           # Local font assets
  videos/          # Website video assets
```

The `@/*` import alias resolves to `src/*`. Homepage sections are in `src/sections/`;
shared navigation, footer, icons, and interaction helpers are in `src/components/`.

Keep all website assets under `public/` and reference them by root-relative URLs
(for example, `/images/example.webp`). Tailwind v4 uses the PostCSS plugin and the
CSS import in `src/app/globals.css`; no Tailwind config file is needed initially.

The Node.js backend/CMS is a separate future phase. This project currently has no
backend services, database, authentication, or UI library dependencies.

## Homepage and assets

- Three hero slides fade every five seconds. Hover or keyboard focus pauses the
  carousel; arrows, keyboard arrow keys, and horizontal touch swipes change slides.
- The 15 solution cards cycle through five groups of three. Each card has a complete
  solution view and a back button. Wording and original spelling are retained in
  `src/lib/home-content.ts`.
- Partner logos scroll continuously and pause on hover/focus. The service diagram
  opens in a keyboard-accessible lightbox. Counters and section entrances animate
  on scroll. Reduced-motion preferences are respected.
- The desktop header becomes sticky after 130px. Below 1200px it uses the original
  mobile drawer pattern. The mobile drawer supports Escape and restores focus.
- Contact and subscription forms perform browser validation only. They do not
  send, store, or subscribe anything; their feedback states that clearly.

Original filenames and organization are preserved under `public/assets/` and
`public/videos/`. Common paths are in `src/lib/site-content.ts`; homepage solution
backgrounds and icons are in `src/lib/home-content.ts`. The hero uses
`videos/Macaw1.mp4`, and the company section uses `assets/videos/corporate-video.mp4`.
The complete mapping, source evidence, unresolved source limitations, and checks
are in [the asset replacement report](docs/asset-replacement-report.md).

Social, solution, guiding-principle, WhatsApp, and favicon assets now use the
original PNGs. Interface controls continue to use `react-icons` through
`src/components/icon.tsx`. Old synthetic placeholders and previous asset aliases
are retained; no route currently loads those image placeholders.

The original Nunito Sans and Saira fonts are bundled in `public/fonts/`, with their
OFL licenses. The supplied legacy corporate profile is available at
`public/downloads/corporate-profile.pdf`.

The homepage, `/contact`, `/about`, and `/industries` are implemented, together
with `/solutions`, `/network-security`, `/services`, `/media`,
`/technology-partners`, `/career`, and `/job-details/[id]`. Technology Solutions
and Services navigation now open their full pages. Resources retains Corporate
Profile and Media, and adds Technology Partners. All header links are enabled.
The original legal links also had no destinations: `/privacy-policy` and
`/terms-of-service` are reserved for the future legal pages. No legal copy has
been invented. The original `sales@macawasinfotech.com` spelling is preserved.

## Contact page

`src/app/contact/` contains the Contact Us route, its frontend-only form, and scoped
styles. It uses the existing root layout for the shared header, footer, cursor,
and floating controls. The original banner is `public/images/contact-banner.jpg`;
the footer map is `public/images/contact-footer-map.png`. Contact-only styles add
the reference's map background without changing the homepage's shared footer.
The available source file is `contact.php`; no `contact(1).php` was present in the
supplied legacy directory. Its content matches the requested page wording.

The form validates required fields, email format, blank-only text, and phone
numbers. Valid details receive a local confirmation that the message has **not**
been sent; the draft remains in the form. No submission request, database write,
email delivery, or query-string success flag is used. Both legacy action files
depend on the old database's `SendDetails` method, which is not integrated here.

## About page

`src/app/about/` contains the About Us route, its exact PHP content, and scoped
styles. It reuses the shared layout, React Icons, and scroll entrance animations.
The original section order is hero, story, guiding principles, founder’s note,
and the four team cards. All 20 team bullet points are retained.

The original banner, principle background and icon variants, story, founder, and
team images are served under `public/assets/images/`. Existing layout dimensions
and responsive rules are retained.

The reference contains one founder message. Its carousel has no autoplay and its
navigation is disabled and hidden, matching the source's single-item Owl carousel
and the supplied video. No additional founder messages have been invented.

## Industries page

`src/app/industries/` contains the route, exact active card order/content, and
scoped styles. All 16 industries are included; the legacy Biotechnology card is
commented out and is not rendered. The original banner, patterned background,
and 16 PNG icons are in `public/images/industries/`.

The grid follows the original breakpoints: four columns from 992px, three from
768px, and one below 768px. Cards keep equal heights, staggered scroll entrances,
the red hover border, upward lift, and expanding pink icon circle. Empty legacy
card links have no destination, so the cards are informational rather than links.
The existing shared header, footer, floating controls, and fonts are reused.

## Remaining public pages

The implementation follows the original PHP section order, wording, responsive
breakpoints, and interactions. See [the implementation report](docs/remaining-pages.md)
for the route mapping, source limitations, file inventory, and verification.

All 64 original references in `src/lib/remaining/assets.json` now exist at their
intended `public/assets/images/` paths with matching dimensions and source hashes.
`pageAsset()` resolves them directly; the previous fallback files are retained.
The original Media gallery JPGs contain gray size labels, so those exact originals
remain visible pending verified photographs. No stock or invented images are used.

The local vacancy source is `src/lib/remaining/jobs.ts`. It is intentionally
empty because no job records were supplied. Add verified records there with the
original title, date, description, application URL, and image path. Career sorts
by descending identifier, and `/job-details/[id]` reads the same records.

The Career form validates all six fields, the original 10-digit phone format,
and PDF resumes up to 5,000,000 bytes, including a PDF file signature check.
Success means local validation only; the message explicitly says nothing was
sent or uploaded. No values enter URLs or persistent storage.
