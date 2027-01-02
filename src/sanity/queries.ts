/**
 * Every question the site asks the CMS. Each query returns the matching type
 * from `src/types/content.ts`, apart from images, which `resolveImages` finishes.
 */

const PHOTO = `{
  "src": asset->url,
  "alt": coalesce(alt, ""),
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  crop,
  hotspot
}`;

const SEO = `seo{ title, description, image${PHOTO}, hideFromSearch }`;

const RICH_TEXT = `[]{
  _type == "photo" => { _type, _key, ...${PHOTO} },
  _type != "photo" => @
}`;

const STEPS = `[]{ title, text }`;

export const settingsQuery = `*[_id == "settings"][0]{
  name,
  legalName,
  whatsapp,
  "phones": phones[]{ label, display, tel },
  email,
  address,
  mapsUrl,
  "location": select(defined(location.lat) && defined(location.lng) => location{ lat, lng }, null),
  "hours": hours[]{ days, opens, closes },
  payment,
  vatNote,
  "social": { "instagram": social.instagram, "facebook": social.facebook },
  "navigation": navigation[]{ label, href },
  "footerNavigation": coalesce(footerNavigation[]{ label, href }, []),
  "tracking": {
    "googleTagManager": tracking.googleTagManager,
    "googleAnalytics": tracking.googleAnalytics,
    "metaPixel": tracking.metaPixel
  },
  ${SEO}
}`;

export const homepageQuery = `*[_id == "homepage"][0]{
  ${SEO},
  "hero": hero{ heading, text, primaryCta, "secondaryCta": secondaryCta{ label, href }, image${PHOTO} },
  "intro": intro{ heading, paragraphs, image${PHOTO} },
  "hammam": hammam{ heading, text, image${PHOTO}, "category": category->slug.current, stepsHeading, "steps": steps${STEPS} },
  "massage": massage{ heading, text, "category": category->slug.current },
  "facials": facials{ heading, text, "category": category->slug.current },
  "packages": packages{ heading, text, coursesHeading, coursesText },
  "gallery": gallery{ heading, text, "images": images[]${PHOTO} },
  "reviews": reviews{ heading, linkLabel },
  "reasons": reasons{ heading, image${PHOTO}, "items": items${STEPS} },
  "location": location{ heading, text },
  "booking": booking{ heading, text }
}`;

export const pagesQuery = `*[_type == "page"]{
  "slug": slug.current,
  heading,
  intro,
  image${PHOTO},
  "body": coalesce(body${RICH_TEXT}, []),
  ${SEO}
}`;

export const categoriesQuery = `*[_type == "category" && defined(slug.current)] | order(order asc, name asc){
  "slug": slug.current,
  name,
  heading,
  intro,
  image${PHOTO},
  stepsHeading,
  "steps": coalesce(steps${STEPS}, []),
  "showScrubs": coalesce(showScrubs, false),
  order,
  ${SEO}
}`;

export const treatmentsQuery = `*[_type == "treatment" && defined(slug.current) && defined(category->slug.current)] | order(category->order asc, order asc, name asc){
  "slug": slug.current,
  name,
  "category": category->{ "slug": slug.current, name },
  summary,
  "body": coalesce(body${RICH_TEXT}, []),
  "options": options[]{ minutes, price },
  image${PHOTO},
  "gallery": coalesce(gallery[]${PHOTO}, []),
  "featured": coalesce(featured, false),
  order,
  ${SEO}
}`;

export const packagesQuery = `*[_type == "spaPackage"] | order(order asc, name asc){
  "slug": _id,
  name,
  includes,
  price,
  priceBefore,
  note,
  "featured": coalesce(featured, false),
  order
}`;

export const coursesQuery = `*[_type == "course"] | order(order asc, name asc){
  "slug": _id, name, sessions, minutes, price, order
}`;

export const offersQuery = `*[_type == "offer"] | order(order asc, title asc){
  "slug": _id, title, text, price, priceBefore, image${PHOTO}, startsOn, endsOn, order
}`;

export const scrubsQuery = `*[_type == "scrub"] | order(order asc, name asc){
  "slug": _id, name, origin, text, image${PHOTO}, order
}`;

export const reviewsQuery = `*[_type == "review"] | order(order asc){
  author, text, language, source, "featured": coalesce(featured, false), order
}`;

export const faqsQuery = `*[_type == "faq"] | order(order asc){
  question, "answer": answer${RICH_TEXT}, topic, order
}`;

export const articlesQuery = `*[_type == "article" && defined(slug.current)] | order(publishedOn desc, title asc){
  "slug": slug.current,
  title,
  excerpt,
  publishedOn,
  image${PHOTO},
  "body": coalesce(body${RICH_TEXT}, []),
  ${SEO}
}`;

export const galleryQuery = `*[_id == "gallery"][0].images[]${PHOTO}`;
