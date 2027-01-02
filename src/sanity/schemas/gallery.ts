import { Images } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  icon: Images,
  fields: [
    defineField({
      name: "images",
      title: "Photos",
      description: "Drop new photos here and drag them into the order you like. Photos at least 1600 pixels wide look best.",
      type: "array",
      of: [defineArrayMember({ type: "photo" })],
      options: { layout: "grid" },
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: "Gallery" }) },
});
