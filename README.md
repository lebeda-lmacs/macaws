# Macaws Infotech website

Minimal Next.js App Router foundation with TypeScript, Tailwind CSS, and ESLint.
The root route intentionally renders no content. The four website pages will be
developed incrementally from the original references and supplied assets.

## Prerequisites

- Node.js 22.18.0 or newer (use a supported LTS release).
- npm 10 or newer.

## Install and run

Run all commands from the project root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. A blank page is expected at this stage.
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

Reserved directories are currently empty; Git retains them once real files are
added. Recreate them as needed after cloning. Avoid placeholder modules or barrel
files until there is code to share. The `@/*` import alias resolves to `src/*`.

Keep all website assets under `public/` and reference them by root-relative URLs
(for example, `/images/example.webp`). Tailwind v4 uses the PostCSS plugin and the
CSS import in `src/app/globals.css`; no Tailwind config file is needed initially.

The Node.js backend/CMS is a separate future phase. This project currently has no
backend services, database, authentication, or UI library dependencies.
