import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

const PORTRAITS = "src/assets/images/featured-speakers";

/**
 * Astro copies every imported image into the build, even when no page shows it.
 * This removes featured speaker portraits that no built file refers to, so
 * speakers with `published: false` don't leak.
 */
export const removeUnpublishedPortraits = (): AstroIntegration => ({
  name: "remove-unpublished-portraits",
  hooks: {
    "astro:build:done"({ dir, logger }) {
      const dist = fileURLToPath(dir);
      const assets = path.join(dist, "_astro");
      const prefixes = fs
        .readdirSync(PORTRAITS)
        .map((file) => `${path.parse(file).name}.`);
      const portraits = fs
        .readdirSync(assets)
        .filter((file) => prefixes.some((prefix) => file.startsWith(prefix)));
      if (portraits.length === 0) return;

      const output = fs
        .readdirSync(dist, { recursive: true, encoding: "utf8" })
        .filter((file) => /\.(html|css|js)$/.test(file))
        .map((file) => fs.readFileSync(path.join(dist, file), "utf8"));

      for (const file of portraits) {
        if (output.some((content) => content.includes(file))) continue;
        fs.rmSync(path.join(assets, file));
        logger.info(`removed unpublished portrait ${file}`);
      }
    },
  },
});
