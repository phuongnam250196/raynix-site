# Raynix Web Workspace Guide

Promotional & clinical consultation website for **Raynix — Smart Dental Imaging Workstation**, built with Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Framer Motion, `@phosphor-icons/react`, Zod, and Nodemailer + Telegram Bot notifications.

## Project Map

- `src/app/[locale]/` — Trilingual localized landing routes (`/vi`, `/en`, `/zh`) with `layout.tsx`, `page.tsx`, SEO metadata, and `hreflang`.
- `src/app/api/consultation/route.ts` — Node.js route handler validating leads with Zod and dispatching parallel SMTP + Telegram + optional Webhook alerts.
- `src/components/motion/` — GPU-safe Framer Motion primitives (`MotionProvider`, `ScrollProgressBar`, `Reveal`, `SpotlightCard`, `MagneticButton`).
- `src/components/` — Distinct-layout landing sections (`Header`, `HeroSection`, `ImagingLabSection`, `WorkflowSection`, `SensorsSection`, `IntegrationSection`, `FaqSection`, `ConsultationSection`, `Footer`).
- `src/i18n/` — Locale config (`vi`, `en`, `zh`) and strongly typed clinical dictionaries.
- `public/brand/` — Official Raynix logos & favicon (`logo-raynix-dark.png` for dark surfaces).
- `public/samples/` — Optional drop-in folder for real anonymized intraoral radiographs.
- `.agents/rules/` & `.agents/skills/` — Motion standards and design-engineering skills.

## Hard Technical Invariants

1. **Radiology Dark Mode Palette**: Never use pure `#000000`, purple/violet AI gradients, or neon outer glows. Stick to Charcoal-Dark (`#08090B`, `#111215`, `#16181C`), Oxford Dark Navy (`#0A1128`), and clinical blue (`#7C9CE6` / `#88A8F2`).
2. **Dark-Surface Logo**: Always render `/brand/logo-raynix-dark.png` on dark backgrounds (never `logo-raynix.png`).
3. **Zero Emojis**: Do not place emojis anywhere in UI copy, markup, or `alt` text. Use `@phosphor-icons/react` (or `@phosphor-icons/react/ssr` inside Server Components).
4. **Layout Variance & Medical-Hardware Restraint**: No two consecutive landing-page sections may share the same structural layout. Follow a restrained Leica/Planmeca medical-hardware precision aesthetic (no `blur-3xl` glow blobs, no decorative grid backdrops, no repetitive eyebrow stacks on every section, and keep pulsing status dots strictly to live sensor status).
5. **14px Minimum Typography Floor**: Body text is `15px` (`1.6` line-height) and readable UI copy/labels must be at least `text-sm` (`14px`) across buttons, inputs, tables, and footer links (only dense 16-column FDI tooth cells may use `12px`).
6. **Next.js 16 `cacheComponents` Guard**: Keep `export const runtime = "nodejs"` out of `src/app/api/consultation/route.ts` (Node.js runtime is already the default and declaring `runtime` conflicts with `cacheComponents: true` in `next.config.ts`). Keep Framer Motion hooks strictly in `"use client"` leaf components.
7. **Accessible Motion**: Wrap localized layouts in `MotionProvider` (`<MotionConfig reducedMotion="user">`) and animate only GPU-composited properties (`transform`, `opacity`, subtle `clip-path`).

## Verification Commands

Run from `D:\workspace\me\raynix`:

```powershell
npm run lint
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
