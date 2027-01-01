import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { loadEnvConfig } from "@next/env";
import { seedDocuments } from "./seed-documents";

/**
 * npm run cms:import
 *
 * Fills a Sanity dataset with the site's content and photographs. Documents
 * that already exist are left alone, so edits made in the Studio are never
 * overwritten. Add `-- --check` to prepare the file without sending it.
 */
loadEnvConfig(process.cwd());

const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const documents = seedDocuments();
mkdirSync(".sanity", { recursive: true });
writeFileSync(".sanity/content.ndjson", documents.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
console.log(`Prepared ${documents.length} documents in .sanity/content.ndjson`);

if (!process.argv.includes("--check")) {
  if (!project) {
    console.error("NEXT_PUBLIC_SANITY_PROJECT_ID is missing. Add it to .env.local first. See docs/04-cms-setup.md");
    process.exit(1);
  }
  const { status } = spawnSync(
    "npx",
    // The photographs are in public/images, outside the folder of the data file.
    ["sanity", "datasets", "import", ".sanity/content.ndjson", "--dataset", dataset, "--missing", "--allow-local-assets"],
    { stdio: "inherit" },
  );
  process.exit(status ?? 1);
}
