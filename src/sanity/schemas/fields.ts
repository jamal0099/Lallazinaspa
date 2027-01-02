import { defineArrayMember, defineField, type SlugValidationContext } from "sanity";
import { RESERVED_SLUGS } from "../../config/routes";

/** Field definitions that several document types share. */

export const orderField = defineField({
  name: "order",
  title: "Display order",
  description: "Lower numbers come first.",
  type: "number",
  initialValue: 100,
  validation: (rule) => rule.required().integer(),
});

export const featuredField = defineField({
  name: "featured",
  title: "Show on the homepage",
  type: "boolean",
  initialValue: false,
});

export const seoField = defineField({
  name: "seo",
  title: "Search engines and sharing",
  type: "seo",
  group: "seo",
});

export const groups = [
  { name: "content", title: "Content", default: true },
  { name: "seo", title: "Search engines" },
];

/** Categories, treatments and articles all live at /name/, so names must differ. */
async function isUniqueAddress(slug: string, context: SlugValidationContext) {
  const id = context.document?._id.replace(/^drafts\./, "");
  const client = context.getClient({ apiVersion: "2026-12-01" });
  return client.fetch<boolean>(
    `!defined(*[_type in ["category","treatment","article"] && slug.current == $slug && !(_id in [$id, "drafts." + $id])][0]._id)`,
    { slug, id },
  );
}

export const addressField = (source: string) =>
  defineField({
    name: "slug",
    title: "Web address",
    description:
      "The last part of the link, e.g. lallazinaspa.ae/hot-stone-massage/. Press Generate once. Changing it later breaks links that people have saved.",
    type: "slug",
    group: "content",
    options: { source, maxLength: 96, isUnique: isUniqueAddress },
    validation: (rule) =>
      rule.required().custom((slug) => {
        const value = slug?.current ?? "";
        if (RESERVED_SLUGS.includes(value)) return "Another page of the site already uses this address.";
        return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) || "Use small letters, numbers and dashes only.";
      }),
  });

export const photoField = (name = "image", title = "Main photo") =>
  defineField({ name, title, type: "photo" });

export const stepsField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "step",
        fields: [
          defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "text", type: "text", rows: 3, validation: (rule) => rule.required() }),
        ],
      }),
    ],
  });
