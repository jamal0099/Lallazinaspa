# Lalla Zina Hammam & Spa: website

The new website for [lallazinaspa.ae](https://lallazinaspa.ae), built with Next.js, TypeScript and Tailwind CSS.

## Guides

| For | Guide |
|---|---|
| Daily use | [Editing content](docs/06-editing-content.md) |
| Setting up, once | [CMS](docs/04-cms-setup.md), then [deployment and launch](docs/05-deployment.md) |
| Safety | [Backups and recovery](docs/07-backup-and-recovery.md) |
| Background | [Audit of the old site](docs/01-website-audit.md), [addresses and redirects](docs/02-sitemap-and-redirects.md), [design system](docs/03-design-system.md) |

## Run it on a computer

You need [Node.js](https://nodejs.org) 22.21 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

Without any settings, the site shows the content stored in `src/content`. To connect the CMS, copy `.env.example` to `.env.local` and follow [CMS setup](docs/04-cms-setup.md).

| Command | Does |
|---|---|
| `npm run build`, then `npm start` | makes and runs the production version |
| `npm test` | checks the CMS queries, the contact form rules and the formatting |
| `npm run lint`, `npm run typecheck` | checks the code |
| `npm run cms:import` | copies `src/content` into Sanity; never overwrites |
| `npm run cms:backup` | saves all CMS content and photos to `backup.tar.gz` |

## How the code is organised

```
src/app/(site)           the pages; [slug] serves categories, treatments and articles
src/app/studio           the CMS dashboard
src/app/api              start a preview; refresh the site after publishing
src/components           by area: layout, home, page, pricing, treatments, gallery, contact, seo, ui, brand
src/sanity/schemas       what editors can fill in
src/sanity/queries.ts    what the site asks Sanity for
src/lib/data.ts          the only file that fetches content, from Sanity or from src/content
src/lib/seo.ts           titles, descriptions, sharing cards; structured-data.ts beside it
src/lib/booking.ts       WhatsApp links and messages
src/config               fixed addresses, redirects and removed pages
src/content              the migrated content, used for the import and before Sanity is connected
src/types/content.ts     the shape of all content
scripts, tests           import and automatic checks
docs                     guides
```

## Good to know for developers

- **Content never lives in components.** A new text needs a field in `src/types/content.ts`, `src/sanity/schemas`, `src/sanity/queries.ts` and `src/content`. `npm test` fails when the queries and the types disagree.
- **Pages are cached** and refreshed by the webhook at `/api/revalidate/`, or within an hour.
- **Secrets** are read only on the server. Only names that start with `NEXT_PUBLIC_` reach the browser.
- This version of Next.js differs from older ones. Read `node_modules/next/dist/docs/` before changing how pages work.
