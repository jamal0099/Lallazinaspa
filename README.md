# Lalla Zina Hammam & Spa: website

The new website for [lallazinaspa.ae](https://lallazinaspa.ae), built with Next.js, TypeScript and Tailwind CSS.

## Where the project stands

| Stage | Status |
|---|---|
| 1. Audit and sitemap | Done: [audit](docs/01-website-audit.md), [sitemap and redirects](docs/02-sitemap-and-redirects.md) |
| 2. Design system and wireframe | Done: [design system](docs/03-design-system.md) |
| 3. Homepage prototype | **Built, waiting for approval** |
| 4. Other pages | Not started |
| 5. Sanity CMS | Not started. Content lives in `src/content` until then |
| 6. Content migration | Not started |
| 7. SEO, redirects, analytics | Not started |
| 8. Testing and launch | Not started |

Guides for the CMS, deployment, editing and backups are written with Stages 5 and 8, when there is something real to describe.

## Run it on a computer

You need [Node.js](https://nodejs.org) 22.21 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build` (production build), `npm run lint`, `npm run typecheck`.

## How the code is organised

```
src/app                  pages, fonts and metadata
src/components/brand     logo, arch, ribs, tile pattern
src/components/ui        buttons and other small controls
src/components/layout    header, menu, footer, booking bar
src/components/home      homepage sections
src/content              content, until the CMS takes over in Stage 5
src/types/content.ts     the shape of all content; the CMS schemas will match it
src/lib/data.ts          the only file that fetches content
src/lib/booking.ts       WhatsApp links and messages
docs                     audit, sitemap, design system, inventories
```

## Settings

Copy `.env.example` to `.env.local`. Nothing in it is secret. `SITE_INDEXABLE` stays `false` until launch so Google does not index the prototype beside the live site.
