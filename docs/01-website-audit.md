# Stage 1: audit of the current website

Audited on 1 January 2027 from the live site, lallazinaspa.ae. Nothing on the live site was changed.

Full lists: [every URL](data/url-inventory.csv) and [every media file](data/media-inventory.csv).

## Summary

The spa is better than its website. There is real photography, clear pricing, a strong logo and genuine reviews. They sit inside a bought theme ("Schön") that still shows its demo pages, demo links and demo shop.

The three things costing bookings or trust today:

1. **Buttons that leave the site.** "Choose plan" on Pricing and "Explore services" on Hammam go to the theme seller's website, `wordpress.themehour.net`.
2. **Prices locked inside pictures.** Most packages exist only as banner images. Google cannot read them, they are tiny on phones, and old versions are still live beside new ones.
3. **Prices that disagree.** See the table below.

## What exists

| | Count | Notes |
|---|---|---|
| Pages | 28 | 15 useful, 2 empty translations, 11 shop, demo or test pages |
| Blog posts | 6 | All real, 137 to 428 words. Keep |
| Products | 9 | Theme demo products with "add to cart" links |
| Visible media files | 468 | 161 belong to the spa, 307 are theme demo files |
| WordPress plugins seen | 8+ | Elementor, WooCommerce, Contact Form 7, PixelYourSite, Chaty and others |

**Navigation today:** Home; Pages (packages, wedding, appointment, pricing, FAQ); Services (lymphatic, madero, scrubs); Blog; Contact. Hammam, Massage and Facials, the three things people come for, are buried in a dropdown under Home.

## Contact details found

| | Value | Where |
|---|---|---|
| Landline | 02 667 7030 | everywhere |
| Mobile / WhatsApp | 054 318 8330 | banners, footer, contact page |
| WhatsApp | 050 193 3699 | the "Book Now" buttons and chat bubble |
| Email | lallazina.spa@gmail.com | hidden site data |
| Address | Rotana Mall, 1st floor, behind Prestige Car, Al Bateen W10, Abu Dhabi | footer, contact |
| Hours | 10 am to 10 pm, every day | all pages |
| Social | Instagram `lalla_zina__`, Facebook `Lallazinaspa` | header, footer |

## Treatments and prices

Prices in AED before 5% VAT.

| Moroccan bath | |
|---|---|
| Moroccan bath | 99 |
| Royal Sidr hammam, 90 min | 250 |
| Royal hammam (4 scrubs, rose water, hair cream, loofah) | 499 |
| Bridal hammam | no price published |

| Massage | 15 min | 30 min | 60 min | 90 min |
|---|---|---|---|---|
| Relaxing | | | 129 | |
| Deep tissue, madero, lymphatic, Thai, herbal compress | | | 250 | |
| Hot stone | | | 250 | 279 |
| Head and shoulder | | 59 | | |
| Reflexology | 39 | 59 | | |

| Facials | |
|---|---|
| Basic facial | 139 |
| Dr Renaud facial | no price published on its own |

| Courses | |
|---|---|
| Relaxing, 6 × 60 min | 595 |
| Lymphatic, 15 × 30 min | 995 |
| Madero, 6 × 60 min | 995 |
| Slimming, 7 × 45 min | 1,150 |
| Lymphatic and madero, 15 × 30 min | 1,200 |

| Packages | Includes | Price |
|---|---|---|
| Bath and massage | bath, 60 min relaxing massage | 189 |
| Bath and facial | bath, basic facial | 199 |
| Bath, facial and massage | bath, basic facial, 60 min massage | 299 |
| Lalla Salma | bath, hair cream, 60 min relaxing massage | 195 |
| Lalla Baya | bath, hair cream, oud or coffee scrub, 15 min reflexology | 195 or 205 |
| Lalla Nour | bath, ghassoul, rose water, 60 min massage | 229 |
| Lalla Mariam | bath, basic facial, 30 min reflexology | 225 |
| Lalla Mammouna | Dr Renaud facial, 30 min reflexology | 259 |
| Happiness | bath, hair oil or cream, scrub, 30 min madero, basic facial | 379 |
| Joy | bath, hair oil or cream, scrub, 60 min relaxing massage, basic facial | 389 |

### Conflicts that need an answer

| Item | What the site says | Used in the prototype |
|---|---|---|
| WhatsApp number | 050 193 3699 on buttons, 054 318 8330 on banners and contact page | 050 193 3699 for WhatsApp; the other shown as a phone number |
| Lalla Nour | 219 on an old homepage banner, 229 elsewhere | 229 |
| Lalla Baya | 195 on Pricing and the homepage, 205 on newer artwork uploaded in November 2026 | not shown |
| Lalla Salma and Lalla Mariam | on one page each; may be retired | not shown |
| Dr Renaud facial | only priced with reflexology (259) | "On request" |
| Hot stone, 90 min | 279, listed on the Massage page only | 279 |
| Bath and massage | "limited offer", no end date | shown as a limited offer |

## Content problems to fix during migration

- **Privacy policy** still reads "[Insert Date]".
- **Facial page** has a corrupted heading ("A Sanctuary of RelaxatExperience a…") and sentences with words missing ("At , located along the beautiful ,").
- **FAQ** has one answer pasted into the middle of another.
- **Hammam page** hours read "10:00om".
- **Event details** contains placeholder text, a venue map of Luxembourg and the phone number 1234567890.
- **Before/after image** is labelled "BERORE".
- **The French and Arabic pages are empty** but listed for Google.

### Claims to have checked

The site says Nila has an "immediate whitening" effect, that lymphatic massage is "a cornerstone of postoperative care", and that madero "breaks down stubborn fat". Health and beauty claims in UAE advertising can need approval from the health authority. I have softened this wording in the prototype. Please confirm what you are licensed to say before launch.

## SEO findings

**Worth protecting:** titles contain "Ladies Spa in Corniche, Abu Dhabi", and the addresses `/hammam-in-abu-dhabi/`, `/massage-in-abu-dhabi/` and `/facial-in-abu-dhabi/` match what people search for. All are kept.

**To fix:**

- Descriptions are missing or automatic. The Hammam Scrubs description is "01"; Pricing is "CHOOSE PLAN"; Event Details is "1234567890".
- The homepage title is "Discover Lalla Zina", with no mention of a Moroccan bath.
- The hammam page has four main headings (H1), all the same. Facials and Massage have three each.
- 158 of the spa's own 161 images have no description (alt text).
- Cart, checkout, wishlist, test, sample and theme template pages are all open to Google.
- The business data given to Google lists the email address as the legal name.

**Tracking already installed:** Google Tag Manager `GTM-TDPP3KTS` and a Google tag `GT-K5Q7WMKT`. Both can carry over. PixelYourSite is installed, but no Meta Pixel ID appears in the page.

## Speed

The homepage made about 140 requests and downloaded at least 6 MB, with 62 script files and 30 stylesheets. On a phone it is about 14,600 pixels tall. On this visit the hammam page's opening slide was still a blank black screen about 3.5 seconds after loading; some third-party hosts were blocked where I tested, which may have played a part.

## Brand identity

Keep: the khamsa emblem with radiating petals, the Arabic and Latin wordmark, champagne gold on black.

Discovered in the photographs, and more distinctive than anything in the theme:

- the **pointed arch niche** in the lounge with plaster ribs fanning out behind it
- the **cobalt and saffron hammam** with a lattice tile border
- engraved silver pails, brass bowls, mint tea, jewel-coloured cushions

## Photography

The lounge, hammam and scrub photographs are excellent and large enough for a premium site. The gaps:

- Most massage photos are only 424 pixels wide. They work at the prototype's size but not larger.
- The best full view of the blue hammam is 871 pixels wide.
- The Royal hammam images show a model who looks computer-generated. I have not used them.

**A half-day shoot would lift the site more than any further design work:** the blue hammam wide and empty, each massage in landscape and portrait, the facial room, and the scrub ingredients. If you have the original files of the current photos, those would help too.
