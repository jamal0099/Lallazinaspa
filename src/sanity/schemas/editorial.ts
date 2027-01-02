import { CircleHelp, FileText, Newspaper, Quote } from "lucide-react";
import { defineField, defineType } from "sanity";
import { addressField, groups, orderField, photoField, seoField } from "./fields";

export const review = defineType({
  name: "review",
  title: "Guest review",
  type: "document",
  icon: Quote,
  description: "Copy real reviews only, word for word.",
  fields: [
    defineField({ name: "author", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", title: "Review", type: "text", rows: 4, validation: (rule) => rule.required() }),
    defineField({
      name: "language",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "English", value: "en" },
          { title: "Arabic", value: "ar" },
          { title: "French", value: "fr" },
        ],
      },
      initialValue: "en",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "source", title: "Where it was written", type: "string", initialValue: "Google", validation: (rule) => rule.required() }),
    defineField({ name: "featured", title: "Show large", description: "The first large review leads the section.", type: "boolean", initialValue: false }),
    orderField,
  ],
  preview: { select: { title: "author", subtitle: "text" } },
});

export const faq = defineType({
  name: "faq",
  title: "Question",
  type: "document",
  icon: CircleHelp,
  fields: [
    defineField({ name: "question", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "answer", type: "richText", validation: (rule) => rule.required() }),
    defineField({
      name: "topic",
      type: "string",
      options: { layout: "radio", list: ["Booking", "Treatments", "Visiting"] },
      initialValue: "Visiting",
      validation: (rule) => rule.required(),
    }),
    orderField,
  ],
  preview: { select: { title: "question", subtitle: "topic" } },
});

export const article = defineType({
  name: "article",
  title: "Journal article",
  type: "document",
  icon: Newspaper,
  groups,
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedOn", direction: "desc" }] }],
  fields: [
    defineField({ name: "title", type: "string", group: "content", validation: (rule) => rule.required() }),
    addressField("title"),
    defineField({
      name: "publishedOn",
      title: "Date",
      type: "date",
      group: "content",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "excerpt", title: "Short summary", type: "text", rows: 2, group: "content", validation: (rule) => rule.required() }),
    { ...photoField(), group: "content" },
    defineField({ name: "body", title: "Article", type: "richText", group: "content", validation: (rule) => rule.required() }),
    seoField,
  ],
  preview: { select: { title: "title", subtitle: "publishedOn", media: "image" } },
});

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  icon: FileText,
  groups,
  fields: [
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      readOnly: true,
      description: "Fixed, because the site is built around it.",
      group: "content",
    }),
    defineField({ name: "heading", type: "string", group: "content", validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 3, group: "content" }),
    { ...photoField("image", "Photo (optional)"), group: "content" },
    defineField({ name: "body", title: "Text", type: "richText", group: "content" }),
    seoField,
  ],
  preview: {
    select: { title: "heading", slug: "slug.current", media: "image" },
    prepare: ({ title, slug, media }) => ({ title, subtitle: `/${slug}/`, media }),
  },
});
