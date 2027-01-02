# Sitemap, URLs and architecture

## New sitemap

Addresses marked (existing) do not change.

```
/                                      Home
├── /hammam-in-abu-dhabi/              Moroccan bath            (existing)
│   ├── /royal-sidr-hammam/            treatment                new
│   ├── /royal-hammam/                 treatment                new
│   ├── /wedding-at-lalla-zina/        Bridal hammam            (existing)
│   └── /hammam-scrubs/                Scrubs and clays         (existing)
├── /massage-in-abu-dhabi/             Massage                  (existing)
│   ├── /lymphatic-drainage-massage/   treatment                (existing)
│   ├── /madero-therapy-massage/       treatment                (existing)
│   └── /hot-stone-massage/ and others treatment                new
├── /facial-in-abu-dhabi/              Facials                  (existing)
│   ├── /basic-facial/                 treatment                new
│   └── /dr-renaud-facial/             treatment                new
├── /lalla-zina-packages/              Packages                 (existing)
├── /offers/                           Offers                   new
├── /pricing/                          Full price list          (existing)
├── /gallery/                          Gallery                  new
├── /about/                            About us                 new (redirects to home today)
├── /contact/                          Contact and booking      (existing)
├── /faq/                              Questions                (existing)
├── /blog/ and six articles            Journal                  (existing)
└── /privacy-policy/                   Privacy policy           moved from /privacy-policy-2/
```

Treatments sit directly under the domain because the two that already rank do. A treatment added in the CMS gets its page at `/<its-slug>/` without any code.

Main menu: Moroccan bath, Massage, Facials, Packages, Gallery, Find us, and one Book button. Offers, prices, FAQ, blog, about and privacy go in the footer and within pages.

## Redirects (301)

| From | To |
|---|---|
| `/appointment/` | `/contact/` |
| `/privacy-policy-2/` | `/privacy-policy/` |
| `/elementor-3521/` (a stray About page) | `/about/` |
| `/discover-lalla-zina-francais/`, `/discover-lalla-zina-العربية/` (both empty) | `/` |
| `/category/massages/` | `/massage-in-abu-dhabi/` |
| `/category/body-treatments/` and its sub-page | `/hammam-in-abu-dhabi/` |
| `/category/facial/` | `/facial-in-abu-dhabi/` |
| `/category/waxing/`, `/feed/` | `/blog/` |

Demo and shop pages (cart, checkout, wishlist, account, nine products, test, sample, event details, theme templates) return **410 Gone**. They never held real content, and sending them to the homepage would look like an error to Google.

Old addresses keep their closing slash, so existing links need no extra hop.

Old WordPress files and addresses (`/wp-content/`, `/wp-admin/` and the like) also return 410. The photographs have new addresses, and Google finds them through the pages. The rules are in `src/config/redirects.ts`, and every address of the old site was tested against them.

## Architecture

```
Editor → Sanity Studio (/studio, login required) → Sanity content store
                                                        │ publish
Visitor → Vercel → Next.js pages (prebuilt) ←───────────┘ refreshes only what changed
                        └→ WhatsApp, phone, contact form
```

- **Pages are prebuilt** and refreshed when an editor publishes. Fast for visitors, and the site stays up if the CMS is down.
- **One data layer.** Components ask `src/lib/data.ts` for content and never know where it lives. It reads Sanity once the project ID is set, and the files in `src/content` until then.
- **No database, no booking engine.**
- **Secrets stay on the server.** The only Sanity token is a read-only one for previews.

### CMS content types

| In the dashboard | Holds |
|---|---|
| Homepage | every heading, text and photo on the homepage |
| Treatment | name, category, description, photos, prices by duration, featured, order, SEO |
| Category | Moroccan bath, Massage, Facials, and any you add |
| Package | contents, price, earlier price, note, featured, order |
| Course of sessions | sessions, minutes, price |
| Offer | text, photo, start and end date, so offers disappear by themselves |
| Scrub or clay | name, origin, description, photo |
| Gallery, Review, Question, Article | as named |
| Page | title, introduction, text and search fields of About, Privacy policy and the other fixed pages |
| Site settings | phones, WhatsApp, address, hours, social, menu, tracking IDs, default SEO |

Draft, publish, unpublish, version history, image upload and live preview come with Sanity.
