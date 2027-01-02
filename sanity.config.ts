import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId, studioPath } from "./src/sanity/env";
import { locations, mainDocuments } from "./src/sanity/preview-locations";
import { schemaTypes, SINGLETONS } from "./src/sanity/schemas";
import { structure } from "./src/sanity/structure";

/** Types whose documents the site expects to exist exactly once. */
const fixed = new Set([...SINGLETONS, "page"]);

export default defineConfig({
  name: "default",
  title: "Lalla Zina",
  projectId,
  dataset,
  basePath: studioPath,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !fixed.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      fixed.has(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
  plugins: [
    structureTool({ title: "Content", structure }),
    presentationTool({
      title: "Live preview",
      resolve: { locations, mainDocuments },
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable/" } },
    }),
    ...(process.env.NODE_ENV === "development" ? [visionTool({ defaultApiVersion: apiVersion })] : []),
  ],
});
