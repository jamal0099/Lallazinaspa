import { Flower2, Gift, Layers, Leaf, Repeat, Tag } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";
import { addressField, featuredField, groups, orderField, photoField, seoField, stepsField } from "./fields";

const byOrder = [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" as const }] }];

export const category = defineType({
  name: "category",
  title: "Treatment category",
  type: "document",
  icon: Layers,
  groups,
  orderings: byOrder,
  fields: [
    defineField({ name: "name", description: "e.g. Massage", type: "string", group: "content", validation: (rule) => rule.required() }),
    addressField("name"),
    defineField({ name: "heading", title: "Heading on the page", type: "string", group: "content", validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 4, group: "content", validation: (rule) => rule.required() }),
    { ...photoField(), group: "content" },
    defineField({ name: "stepsHeading", title: "Heading above the steps", type: "string", group: "content" }),
    { ...stepsField("steps", "Steps of the ritual (optional)"), group: "content" },
    defineField({
      name: "showScrubs",
      title: "Show the scrubs and clays on this page",
      type: "boolean",
      initialValue: false,
      group: "content",
    }),
    { ...orderField, group: "content" },
    seoField,
  ],
  preview: { select: { title: "name", subtitle: "slug.current", media: "image" } },
});

export const treatment = defineType({
  name: "treatment",
  title: "Treatment",
  type: "document",
  icon: Flower2,
  groups,
  orderings: byOrder,
  fields: [
    defineField({ name: "name", type: "string", group: "content", validation: (rule) => rule.required() }),
    addressField("name"),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Short description",
      description: "One or two sentences, shown in the lists.",
      type: "text",
      rows: 2,
      group: "content",
      validation: (rule) => [rule.required(), rule.max(200).warning("Shorter reads better in the lists.")],
    }),
    defineField({
      name: "options",
      title: "Durations and prices",
      description: "Add one line for each session length.",
      type: "array",
      of: [defineArrayMember({ type: "priceOption" })],
      group: "content",
      validation: (rule) => rule.required().min(1),
    }),
    { ...photoField(), group: "content" },
    defineField({
      name: "gallery",
      title: "More photos",
      type: "array",
      of: [defineArrayMember({ type: "photo" })],
      options: { layout: "grid" },
      group: "content",
    }),
    defineField({ name: "body", title: "Full description", type: "richText", group: "content" }),
    { ...featuredField, group: "content" },
    { ...orderField, group: "content" },
    seoField,
  ],
  preview: {
    select: { title: "name", category: "category.name", price: "options.0.price", media: "image" },
    prepare: ({ title, category, price, media }) => ({
      title,
      subtitle: [category, price ? `AED ${price}` : "On request"].filter(Boolean).join(" · "),
      media,
    }),
  },
});

export const spaPackage = defineType({
  name: "spaPackage",
  title: "Package",
  type: "document",
  icon: Gift,
  orderings: byOrder,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "includes",
      title: "What is included",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "price", title: "Price in AED, before VAT", type: "number", validation: (rule) => rule.required().positive() }),
    defineField({
      name: "priceBefore",
      title: "Usual price in AED (optional)",
      description: "Shown crossed out. Use it only if guests really paid this price before.",
      type: "number",
      validation: (rule) => rule.positive().greaterThan(rule.valueOfField("price") as unknown as number),
    }),
    defineField({ name: "note", title: "Small note (optional)", description: "e.g. Limited offer", type: "string" }),
    featuredField,
    orderField,
  ],
  preview: {
    select: { title: "name", price: "price" },
    prepare: ({ title, price }) => ({ title, subtitle: price ? `AED ${price}` : "No price yet" }),
  },
});

export const course = defineType({
  name: "course",
  title: "Course of sessions",
  type: "document",
  icon: Repeat,
  orderings: byOrder,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "sessions", title: "Number of sessions", type: "number", validation: (rule) => rule.required().integer().positive() }),
    defineField({ name: "minutes", title: "Minutes per session", type: "number", validation: (rule) => rule.required().integer().positive() }),
    defineField({ name: "price", title: "Price in AED, before VAT", type: "number", validation: (rule) => rule.required().positive() }),
    orderField,
  ],
  preview: {
    select: { title: "name", sessions: "sessions", price: "price" },
    prepare: ({ title, sessions, price }) => ({ title, subtitle: `${sessions ?? "?"} sessions · AED ${price ?? "?"}` }),
  },
});

export const offer = defineType({
  name: "offer",
  title: "Offer",
  type: "document",
  icon: Tag,
  orderings: byOrder,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", title: "Details and conditions", type: "text", rows: 4, validation: (rule) => rule.required() }),
    photoField("image", "Photo"),
    defineField({ name: "price", title: "Offer price in AED (optional)", type: "number", validation: (rule) => rule.positive() }),
    defineField({
      name: "priceBefore",
      title: "Usual price in AED (optional)",
      description: "Shown crossed out. Use it only if guests really paid this price before.",
      type: "number",
      validation: (rule) => rule.positive(),
    }),
    defineField({ name: "startsOn", title: "First day", description: "The offer appears on this day. Empty: straight away.", type: "date" }),
    defineField({
      name: "endsOn",
      title: "Last day",
      description: "The offer disappears by itself after this day. Empty: no end.",
      type: "date",
      validation: (rule) => rule.min(rule.valueOfField("startsOn") as unknown as string),
    }),
    orderField,
  ],
  preview: {
    select: { title: "title", price: "price", endsOn: "endsOn", media: "image" },
    prepare: ({ title, price, endsOn, media }) => ({
      title,
      subtitle: [price && `AED ${price}`, endsOn ? `until ${endsOn}` : "no end date"].filter(Boolean).join(" · "),
      media,
    }),
  },
});

export const scrub = defineType({
  name: "scrub",
  title: "Scrub or clay",
  type: "document",
  icon: Leaf,
  orderings: byOrder,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "origin", title: "What it is made of (optional)", type: "string" }),
    defineField({ name: "text", title: "Description", type: "text", rows: 4, validation: (rule) => rule.required() }),
    photoField("image", "Photo"),
    orderField,
  ],
  preview: { select: { title: "name", subtitle: "origin", media: "image" } },
});
