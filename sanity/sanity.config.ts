import { defineConfig } from "sanity";
import { schemaTypes } from "./schemaTypes/index.js";

const projectId = process.env.SANITY_PROJECT_ID ?? "your-sanity-project-id";
const dataset = process.env.SANITY_DATASET ?? "production";

export default defineConfig({
  name: "default",
  title: "Video Editing Portfolio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
});
