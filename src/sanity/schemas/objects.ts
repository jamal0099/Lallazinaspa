import { defineArrayMember, defineField, defineType } from "sanity";

const isLink = (value?: string) =>
  !value || /^(\/|https:\/\/|mailto:|tel:)/.test(value) || "Start with / for this site, or https:// for another one.";

export const photo = defineType({
  name: "photo",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Description",
      description: "Say what the photo shows, for guests who cannot see it and for Google.",
      type: "string",
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { asset?: unknown } | undefined;
          return !parent?.asset || !!alt || "Please describe the photo.";
        }),
    }),
  ],
});

export const seo = defineType({
  name: "seo",
  title: "Search engines and sharing",
  type: "object",
  description: "Leave empty to use the name and short description of the page.",
  fields: [
    defineField({
      name: "title",
      title: "Title in Google",
      type: "string",
      validation: (rule) => rule.max(70).warning("Google cuts titles after about 60 letters."),
    }),
    defineField({
      name: "description",
      title: "Description in Google",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(165).warning("Google cuts descriptions after about 160 letters."),
    }),
    defineField({
      name: "image",
      title: "Sharing photo",
      description: "Shown when the page is shared on WhatsApp or Facebook. 1200 by 630 pixels is ideal.",
      type: "photo",
    }),
    defineField({ name: "hideFromSearch", title: "Hide this page from Google", type: "boolean" }),
  ],
});

export const priceOption = defineType({
  name: "priceOption",
  title: "Duration and price",
  type: "object",
  fields: [
    defineField({
      name: "minutes",
      title: "Duration in minutes",
      description: "Leave empty if it varies.",
      type: "number",
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: "price",
      title: "Price in AED, before VAT",
      description: "Leave empty to show “On request”.",
      type: "number",
      validation: (rule) => rule.positive(),
    }),
  ],
  preview: {
    select: { minutes: "minutes", price: "price" },
    prepare: ({ minutes, price }) => ({
      title: price ? `AED ${price}` : "On request",
      subtitle: minutes ? `${minutes} min` : undefined,
    }),
  },
});

export const navItem = defineType({
  name: "navItem",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "href",
      title: "Address",
      description: "For a page of this site, start and end with a slash, e.g. /massage-in-abu-dhabi/",
      type: "string",
      validation: (rule) => rule.required().custom(isLink),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const richText = defineType({
  name: "richText",
  title: "Text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Small heading", value: "h3" },
      ],
      lists: [
        { title: "Bullets", value: "bullet" },
        { title: "Numbers", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Address",
                type: "string",
                validation: (rule) => rule.required().custom(isLink),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({ type: "photo" }),
  ],
});
