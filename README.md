# Macaws Infotech website

Next.js App Router website with TypeScript, Tailwind CSS, and ESLint. The homepage
recreates the supplied legacy PHP homepage and video reference, using replaceable
media placeholders. Header, footer, and floating controls are shared through the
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

Replace the image SVGs in `public/placeholders/`, including the individual
`solutions/` and `partners/` files. Common asset paths are in
`src/lib/site-content.ts`; solution background paths are in
`src/lib/home-content.ts`. Change the path/extension when
replacing an SVG with another image format, and update the matching descriptive
alt text. The neutral video is `public/videos/placeholder.webm`.

Social, interface, and solution icons use `react-icons`. Shared icon choices are
in `src/components/icon.tsx`; the solution icon mapping is in
`src/sections/solutions.tsx`. The PNG favicon in `public/icons/favicon.png` is
rendered from the same React Icons shield. The remaining SVG files are image or
brand-logo placeholders, not interface icons. React Icons renders its own SVG
elements; there is no handwritten SVG icon markup in the application source.

The original Nunito Sans and Saira fonts are bundled in `public/fonts/`, with their
OFL licenses. The supplied legacy corporate profile is available at
`public/downloads/corporate-profile.pdf`.

The homepage, `/contact`, `/about`, and `/industries` are implemented. Known PHP
page links map to `/career`, `/media`, and `/services`; these routes remain
to be developed and currently show the shared 404 page. Technology Solutions and
Services links that were `#` in the reference now point to the homepage sections.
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

Replace the image files in `public/placeholders/about/` with the final assets,
updating paths/extensions in the page, content data, or CSS as needed. Placeholder
dimensions match the original banner, story, founder, and team image proportions.
Principle symbols are React Icons, not external icon assets. The existing footer
map asset is reused through About-only styles.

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
