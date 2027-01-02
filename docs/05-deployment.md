# Putting the site online

## 1. Put the code on the main branch

The host publishes the `main` branch. Merge the work branch into it on GitHub first.

## 2. Choose a host

The site runs on either of these. Both update by themselves when the code on `main` changes.

| | Netlify Free | Netlify Personal | Vercel Pro |
|---|---|---|---|
| Price a month (January 2027) | 0 | $9 | $20 |
| Business use | allowed | allowed | allowed |
| "Powered by Netlify" badge | **shown, and covers the WhatsApp button on phones** | can be switched off | none |
| When the monthly allowance is used up | **the site goes offline until the next month** | can top up by itself, if you switch on auto recharge | you pay for the extra use |

Vercel's free Hobby plan is for personal, non-commercial use only.

Suggested: start on Netlify Free to test, and move to Personal with auto recharge at launch, so that a busy month cannot take the site offline. Then switch the badge off under **Project configuration > General > Powered by Netlify badge**. Accounts created since 30 October 2026 cannot do that on the free plan. Current prices: [Netlify](https://www.netlify.com/pricing/), [Vercel](https://vercel.com/pricing).

## 3. Create the project

### On Netlify

1. Sign up at [netlify.com](https://www.netlify.com) with the GitHub account that owns the repository.
2. **Add new project > Import an existing project > GitHub**, and choose `Lallazinaspa`.
3. Keep every suggested setting and press **Deploy**. The public settings are already in `netlify.toml`.

The site is then at an address that ends in `.netlify.app`. Add the remaining settings from the table below under **Project configuration > Environment variables**, mark the secret ones as secret, and deploy again.

On the free plan each deployment uses 15 of the 300 monthly credits. Publishing in the CMS is not a deployment and does not use them.

### On Vercel

1. Sign up at [vercel.com](https://vercel.com) with the GitHub account that owns the repository, and choose **Pro**.
2. **Add New > Project**, choose `Lallazinaspa`, and keep every suggested setting.

### The settings

| Name | Value | Secret | Used in |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://lallazinaspa.ae` | no | all |
| `SITE_INDEXABLE` | `false` until launch, then `true` | no | **Production only** |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | from [CMS setup](04-cms-setup.md), after the import | no | all |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` | no | all |
| `SANITY_API_READ_TOKEN` | from CMS setup | **yes** | all |
| `SANITY_REVALIDATE_SECRET` | from CMS setup | **yes** | Production |
| `RESEND_API_KEY` | from step 4 | **yes** | Production |
| `CONTACT_FROM_EMAIL` | e.g. `website@lallazinaspa.ae` | no | Production |

On Netlify the three names that start with `NEXT_PUBLIC_` are already filled in. Changes take effect at the next deployment.

## 4. Contact form email (Resend)

1. Sign up at [resend.com](https://resend.com). The free plan is ample for a contact form.
2. **Domains > Add domain**: `lallazinaspa.ae`. Add the DNS records it shows at the company where the domain is managed.
3. **API keys > Create**, with permission **Sending access** only.
4. Add both values at the host and deploy again. The form then appears on the contact page.

Messages go to the email address in **Contact and settings** in the CMS. Send yourself a test, and look in the spam folder too.

The form refuses automatic messages with a hidden trap field, a minimum time, a limit on links, and a limit per visitor. If spam gets through later, add a rate-limit rule for `/contact/` at the host.

## 5. Test on the temporary address

Before touching the domain, open the `.netlify.app` or `.vercel.app` address on a phone and check:

- [ ] every page in the menu and footer
- [ ] a WhatsApp button opens the right chat with the right text
- [ ] the Call button dials the right number
- [ ] the contact form arrives
- [ ] prices, opening hours and address
- [ ] the three checks at the end of [CMS setup](04-cms-setup.md#7-check-it)

## 6. Launch day

Do this at a quiet hour. Each step can be undone.

1. **On Netlify**, move to the Personal plan, turn on auto recharge, and switch the badge off.
2. **Back up WordPress**: a full copy of files and database, kept outside the hosting. See [backups](07-backup-and-recovery.md#the-old-wordpress-site).
3. In the domain settings of the host, add `lallazinaspa.ae` and `www.lallazinaspa.ae`. Let `www` redirect to the address without it, which is how the site works today.
4. Write down the current DNS records. Then change **only** the records that the host names, normally the `A` record of the domain and the `CNAME` of `www`. **Leave `MX` and `TXT` records alone**, or email may stop.
5. Set `SITE_INDEXABLE` to `true` and redeploy.
6. Point the Sanity webhook at `https://lallazinaspa.ae/api/revalidate/`.
7. Check that `https://lallazinaspa.ae/robots.txt` says `Allow: /`.
8. In [Google Search Console](https://search.google.com/search-console), submit `https://lallazinaspa.ae/sitemap.xml`.
9. Open a few old addresses, such as `/appointment/` and `/privacy-policy-2/`. They lead to the new pages.

**To undo:** put the old DNS records back. Keep the WordPress hosting running for at least a month.

In the following weeks, look at **Pages** in Search Console. Removed demo and shop pages appear as "Not found (410)". That is intended.

## Analytics

Google Tag Manager and Google Analytics use the IDs of the old site, which can be changed in the CMS under **Contact and settings**. They load only when `SITE_INDEXABLE` is `true`. The site reports three events you can mark as conversions:

| Event | When |
|---|---|
| `whatsapp_click` | a WhatsApp button is pressed |
| `phone_click` | a phone number is pressed |
| `contact_form_sent` | the contact form is sent |

With a Meta Pixel ID, these also go to Meta: the first two as `Contact`, the form as `Lead`.

## If something goes wrong

- **A new version broke something:** open **Deploys** (Netlify) or **Deployments** (Vercel), choose the last good one, and press **Publish deploy** or **Promote to Production**. It is back in seconds.
- **A build fails:** the live site keeps running on the previous version.
- **Published changes do not appear:** look at the webhook's attempts in Sanity. 401 means the two secrets differ; 503 means the secret is missing at the host.
