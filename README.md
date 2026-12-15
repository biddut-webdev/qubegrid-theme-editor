# Morrow & Moss Theme Editor

A responsive storefront-theme editor for the Morrow & Moss botanical home-goods store concept. The dashboard provides five customization tabs and a live storefront preview. This is a frontend-only project: it uses local mock products and browser storage; it has no backend or publish service.

## Features

- **General:** edit store name, primary and secondary colors, and storefront font.
- **Header:** set an optional logo URL, add/edit/remove navigation links, and toggle the announcement bar.
- **Hero:** edit heading, subheading, image URL, call-to-action text and destination, and visibility.
- **Featured products:** edit the section heading and count, select from the local mock catalog, and toggle visibility.
- **Footer:** edit the description, social links, and copyright.
- Changes flow through shared typed theme state into the preview. Desktop and 375px Mobile preview modes are available.
- The complete theme is saved in versioned `localStorage` when browser storage is available. Restored data is validated; malformed or invalid values fall back to defaults, and storage failures leave the editor usable in memory.
- Preview links and merchant-provided image URLs are restricted to HTTP(S) or safe local paths; failed images use a fallback illustration.
- Accessible labels, tab semantics and keyboard navigation, form validation messaging, and visible focus styles are included.

Undo/redo, drag-and-drop, image uploads, and publishing are not implemented. The Publish control is intentionally disabled.

## Setup

Requires Node.js **20.9.0 or later** and npm. From the project root:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create and serve a production build:

```bash
npm run build
npm run start
```

## Architecture and state management

- `src/app/page.tsx` mounts `ThemeEditor`, the client-side editor boundary.
- `src/components/editor/ThemeEditor.tsx` composes the five tab components, preview-mode controls, and `StorefrontPreview`.
- `src/types/theme.ts` defines the shared `ThemeConfig`, navigation/social item types, and product types. `src/lib/default-theme.ts` and `src/lib/mock-products.ts` provide defaults and local catalog data.
- `src/hooks/useThemeEditor.ts` owns shared theme state and typed section updates. Each tab sends an immutable section patch; the preview receives the same state and updates immediately.
- `src/components/preview/` renders the storefront header, hero, products, and footer. `StorefrontPreview` applies theme colors and font as scoped CSS custom properties and selects the Desktop or Mobile layout.
- `src/lib/preview-safety.ts` validates preview destinations and image sources. `src/lib/theme-storage.ts` validates and merges stored values with defaults.

Persistence starts only after client hydration: the editor restores the versioned `ThemeConfig` from `localStorage` before allowing writes. Only theme configuration is persisted; editor tab and preview mode are not. If browser storage is denied or unavailable, the editor remains usable for the current session and reports that changes are not saved in that browser. Storage is local to the browser profile and is not a server-side backup.

## Scripts and testing

Available npm scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build (also runs Next.js TypeScript validation). |
| `npm run start` | Serve the production build. |

There is no package-defined typecheck script; run `npx tsc --noEmit` for a standalone TypeScript check.

Latest Phase 10 checks: lint, `npx tsc --noEmit`, production build, and `git diff --check` passed. An earlier clean temporary copy of the working tree (without `.git`, `node_modules`, or build output) also passed `npm ci`, lint, typecheck, and build; that copy preceded the final documentation/config/UI-status changes and was not a literal Git clone. `npm ci` reported ESLint peer-dependency warnings and zero vulnerabilities.

The user reports manual browser acceptance tests T01–T17 passed. These results are user-reported and were not independently observed in this environment; no separate screenshots or test logs were supplied. T19 (deployed URL in Incognito) remains **NOT RUN** until deployment and Incognito testing are completed. T20 is not applicable because optional history controls are not implemented. See `PROGRESS.md` for per-test statuses and evidence. Automated command checks do not substitute for browser/manual acceptance testing.

## Limitations and AI assistance

This is a local theme-editor demonstration, not a connected commerce platform: there is no backend, product API, authentication, or working publish operation. External product/hero imagery depends on network access. Browser persistence is per browser profile and can be unavailable under privacy/storage restrictions.

AI assistance was used during implementation, code review, and documentation. The implementation and recorded command outputs should be reviewed before delivery; deployment and Incognito verification remain outstanding.

## Live demo

Not deployed. No live URL is available.
