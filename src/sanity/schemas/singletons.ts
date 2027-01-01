import { Home, Settings } from "lucide-react";
import { defineArrayMember, defineField, defineType, type FieldDefinition } from "sanity";
import { photoField, stepsField } from "./fields";

const heading = defineField({ name: "heading", type: "string", validation: (rule) => rule.required() });
const text = defineField({ name: "text", type: "text", rows: 3, validation: (rule) => rule.required() });
const label = (name: string, title: string) =>
  defineField({ name, title, type: "string", validation: (rule) => rule.required() });
const categoryRef = defineField({
  name: "category",
  title: "Category shown here",
  type: "reference",
  to: [{ type: "category" }],
  validation: (rule) => rule.required(),
});

const section = (name: string, title: string, fields: FieldDefinition[]) =>
  defineField({ name, title, type: "object", fields, options: { collapsible: true, collapsed: true } });

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  icon: Home,
  fields: [
    section("hero", "1. Top of the page", [
      heading,
      text,
      label("primaryCta", "Text of the WhatsApp button"),
      defineField({ name: "secondaryCta", title: "Second link", type: "navItem", validation: (rule) => rule.required() }),
      photoField("image", "Photo in the arch"),
    ]),
    section("intro", "2. Introduction", [
      heading,
      defineField({
        name: "paragraphs",
        type: "array",
        of: [defineArrayMember({ type: "text", rows: 4 })],
        validation: (rule) => rule.required().min(1),
      }),
      photoField(),
    ]),
    section("hammam", "3. Moroccan bath", [
      heading,
      text,
      photoField(),
      categoryRef,
      label("stepsHeading", "Heading above the steps"),
      stepsField("steps", "Steps of the ritual"),
    ]),
    section("massage", "4. Massage", [heading, text, categoryRef]),
    section("facials", "5. Facials", [heading, text, categoryRef]),
    section("packages", "6. Packages", [
      heading,
      text,
      label("coursesHeading", "Heading above the courses"),
      label("coursesText", "Text above the courses"),
    ]),
    section("gallery", "7. Photos", [
      heading,
      text,
      defineField({
        name: "images",
        title: "Photos",
        type: "array",
        of: [defineArrayMember({ type: "photo" })],
        options: { layout: "grid" },
        validation: (rule) => rule.required().min(3),
      }),
    ]),
    section("reviews", "8. Guest reviews", [heading, label("linkLabel", "Text of the link to Google")]),
    section("reasons", "9. Why Lalla Zina", [heading, photoField(), stepsField("items", "Reasons")]),
    section("location", "10. Find us", [heading, text]),
    section("booking", "11. Booking (also at the end of other pages)", [heading, text]),
    defineField({ name: "seo", title: "Search engines and sharing", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});

const WEEK = [
  ["mon", "Monday"],
  ["tue", "Tuesday"],
  ["wed", "Wednesday"],
  ["thu", "Thursday"],
  ["fri", "Friday"],
  ["sat", "Saturday"],
  ["sun", "Sunday"],
].map(([value, title]) => ({ value, title }));

const timeField = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: "24-hour clock, e.g. 10:00 or 22:00",
    type: "string",
    validation: (rule) => rule.required().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: "time, like 22:00" }),
  });

const trackingId = (name: string, title: string, example: string, pattern: RegExp) =>
  defineField({
    name,
    title,
    description: `Looks like ${example}. Leave empty to switch it off.`,
    type: "string",
    validation: (rule) => rule.regex(pattern, { name: example }),
  });

export const settings = defineType({
  name: "settings",
  title: "Contact and settings",
  type: "document",
  icon: Settings,
  groups: [
    { name: "contact", title: "Contact and hours", default: true },
    { name: "menus", title: "Menus" },
    { name: "seo", title: "Search engines" },
    { name: "tracking", title: "Google and Meta" },
  ],
  fields: [
    defineField({
      name: "whatsapp",
      title: "WhatsApp number for bookings",
      description: "Every WhatsApp button uses this. Numbers only, starting with the country code, e.g. 971501234567",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().regex(/^\d{10,15}$/, { name: "numbers only, with country code" }),
    }),
    defineField({
      name: "phones",
      title: "Phone numbers",
      description: "The first one is used for the Call buttons.",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          name: "phone",
          fields: [
            defineField({ name: "label", description: "e.g. Reception", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "display", title: "Number as shown", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "tel",
              title: "Number to dial",
              description: "With + and country code, no spaces, e.g. +97121234567",
              type: "string",
              validation: (rule) => rule.required().regex(/^\+\d{8,15}$/, { name: "+ and numbers" }),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "email",
      description: "Shown on the site. Messages from the contact form go here too.",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "address",
      title: "Address, one line each",
      type: "array",
      group: "contact",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "mapsUrl", title: "Google Maps link", type: "url", group: "contact", validation: (rule) => rule.required() }),
    defineField({
      name: "location",
      title: "Exact position (optional)",
      description: "In Google Maps, right-click the spa to copy the two numbers.",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "lat", title: "First number", type: "number", validation: (rule) => rule.min(-90).max(90) }),
        defineField({ name: "lng", title: "Second number", type: "number", validation: (rule) => rule.min(-180).max(180) }),
      ],
    }),
    defineField({
      name: "hours",
      title: "Opening hours",
      description: "Add a line for each group of days with the same hours.",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          name: "openingHours",
          fields: [
            defineField({
              name: "days",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              options: { list: WEEK, layout: "grid" },
              validation: (rule) => rule.required().min(1).unique(),
            }),
            timeField("opens", "Opens"),
            timeField("closes", "Closes"),
          ],
          preview: {
            select: { days: "days", opens: "opens", closes: "closes" },
            prepare: ({ days, opens, closes }) => ({ title: `${opens} to ${closes}`, subtitle: Object.values(days ?? {}).join(", ") }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "payment", title: "Ways to pay", type: "string", group: "contact", validation: (rule) => rule.required() }),
    defineField({ name: "vatNote", title: "Note under the prices", type: "string", group: "contact", validation: (rule) => rule.required() }),
    defineField({
      name: "social",
      title: "Social media",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "instagram", type: "url" }),
        defineField({ name: "facebook", type: "url" }),
      ],
    }),
    defineField({ name: "name", title: "Short name", type: "string", group: "contact", validation: (rule) => rule.required() }),
    defineField({ name: "legalName", title: "Full name", type: "string", group: "contact", validation: (rule) => rule.required() }),
    defineField({
      name: "navigation",
      title: "Main menu",
      type: "array",
      group: "menus",
      of: [defineArrayMember({ type: "navItem" })],
      validation: (rule) => [rule.required().min(1), rule.max(7).warning("More than seven may not fit on a laptop.")],
    }),
    defineField({
      name: "footerNavigation",
      title: "Extra links at the bottom",
      type: "array",
      group: "menus",
      of: [defineArrayMember({ type: "navItem" })],
    }),
    defineField({
      name: "seo",
      title: "Default for pages without their own",
      type: "seo",
      group: "seo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tracking",
      title: "Visitor statistics and ads",
      description: "If a tool is already set up inside Google Tag Manager, leave its own field empty, or visits are counted twice.",
      type: "object",
      group: "tracking",
      fields: [
        trackingId("googleTagManager", "Google Tag Manager", "GTM-XXXXXXX", /^GTM-[A-Z0-9]+$/),
        trackingId("googleAnalytics", "Google Analytics", "G-XXXXXXXXXX or GT-XXXXXXX", /^GT?-[A-Z0-9]+$/),
        trackingId("metaPixel", "Meta Pixel", "a long number", /^\d{10,20}$/),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Contact and settings" }) },
});
