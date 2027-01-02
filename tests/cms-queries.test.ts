import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { seedDocuments } from "../scripts/seed-documents";
import { articles } from "../src/content/articles";
import { categories } from "../src/content/categories";
import { faqs } from "../src/content/faqs";
import { galleryImages } from "../src/content/gallery";
import { homepage } from "../src/content/homepage";
import { images } from "../src/content/images";
import { offers } from "../src/content/offers";
import { pages } from "../src/content/pages";
import { reviews } from "../src/content/reviews";
import { scrubs } from "../src/content/scrubs";
import { settings } from "../src/content/settings";
import { courses, packages, treatments } from "../src/content/treatments";
import * as q from "../src/sanity/queries";
import { resolveImages } from "../src/sanity/resolve-images";

/**
 * Runs the real CMS queries against the documents that the import creates, and
 * checks that the site gets back exactly the content it started from.
 */

const fileOf = (src: string) => src.split("/").pop()!;

/** Does what the importer does with photos: one asset document per file. */
function withAssets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withAssets);
  if (value === null || typeof value !== "object") return value;
  const { _sanityAsset, ...rest } = value as Record<string, unknown>;
  const entries = Object.entries(rest).map(([k, v]) => [k, withAssets(v)]);
  if (typeof _sanityAsset === "string") entries.push(["asset", { _ref: `image-${fileOf(_sanityAsset)}` }]);
  return Object.fromEntries(entries);
}

const assets = Object.values(images).map((image) => ({
  _id: `image-${fileOf(image.src)}`,
  _type: "sanity.imageAsset",
  url: image.src,
  metadata: { dimensions: { width: image.width, height: image.height } },
}));

// Visitors never see drafts, so the "published" perspective leaves them out.
const published = seedDocuments().filter((doc) => !doc._id.startsWith("drafts."));
const dataset = [...(withAssets(published) as object[]), ...assets];

async function ask(query: string) {
  const value = await evaluate(parse(query), { dataset });
  return resolveImages(JSON.parse(JSON.stringify(await value.get())));
}

const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
/** Packages, offers and the like use the document id where the seed has a slug. */
const withIds = (prefix: string, items: { slug: string }[]) => items.map((i) => ({ ...i, slug: `${prefix}-${i.slug}` }));
const bySlug = (items: unknown) => [...(items as { slug: string }[])].sort((a, b) => a.slug.localeCompare(b.slug));

const cases: [string, string, unknown][] = [
  ["settings", q.settingsQuery, settings],
  ["homepage", q.homepageQuery, homepage],
  ["categories", q.categoriesQuery, categories],
  ["treatments", q.treatmentsQuery, treatments],
  ["packages", q.packagesQuery, withIds("package", packages)],
  ["courses", q.coursesQuery, withIds("course", courses)],
  ["offers", q.offersQuery, withIds("offer", offers)],
  ["scrubs", q.scrubsQuery, withIds("scrub", scrubs)],
  ["reviews", q.reviewsQuery, reviews],
  ["questions", q.faqsQuery, faqs],
  ["gallery", q.galleryQuery, galleryImages],
];

for (const [name, query, expected] of cases) {
  test(`${name}: the query returns the imported content`, async () => {
    assert.deepEqual(await ask(query), plain(expected));
  });
}

test("pages: the query returns the imported content", async () => {
  assert.deepEqual(bySlug(await ask(q.pagesQuery)), bySlug(plain(pages)));
});

test("articles: the query returns the imported content, newest first", async () => {
  const result = (await ask(q.articlesQuery)) as { publishedOn: string }[];
  assert.deepEqual(bySlug(result), bySlug(plain(articles)));
  const dates = result.map((a) => a.publishedOn);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test("photos: crop and point of interest from the Studio are applied", () => {
  const photo = { src: "https://cdn.sanity.io/a.jpg", alt: "", width: 1000, height: 800 };
  const result = resolveImages({
    ...photo,
    crop: { left: 0.1, right: 0.1, top: 0, bottom: 0.5 },
    hotspot: { x: 0.5, y: 0.25 },
  });
  assert.deepEqual(result, {
    src: "https://cdn.sanity.io/a.jpg?rect=100,0,800,400",
    alt: "",
    width: 800,
    height: 400,
    focus: { x: 0.5, y: 0.5 },
  });
  assert.equal(resolveImages({ ...photo, src: null, crop: null, hotspot: null }), null);
});
