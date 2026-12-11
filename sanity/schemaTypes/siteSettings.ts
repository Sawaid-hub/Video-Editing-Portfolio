import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "ownerName", title: "Editor name", type: "string" }),
    defineField({
      name: "bio",
      title: "About",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({ name: "email", title: "Contact email", type: "email" }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "defaultSocialImage",
      title: "Default Open Graph image",
      type: "image",
      options: { hotspot: true },
    }),
  ],
});
