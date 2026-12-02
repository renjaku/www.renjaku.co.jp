import fs from "node:fs/promises";
import path from "node:path";
import { loadEnv } from "vite";
import { sitemapRoutes } from "../routes-manifest.ts";

export async function generateMetadata(
  root: string,
  buildDirectory: string
) {
  const outDir = path.resolve(root, buildDirectory, "client");

  const env = loadEnv("production", root, "");
  const siteUrl = env.SITE_URL || process.env.SITE_URL;

  if (!siteUrl) {
    throw new Error("SITE_URL is required.");
  }

  const normalizedSiteUrl = siteUrl.replace(/\/+$/, "");

  // sitemap.xml
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapRoutes.map(
      (routePath) =>
        `  <url><loc>${normalizedSiteUrl}${routePath}</loc></url>`
    ),
    "</urlset>",
    "",
  ].join("\n");

  await fs.writeFile(
    path.join(outDir, "sitemap.xml"),
    sitemap,
    "utf8"
  );

  // robots.txt
  const robotsPath = path.join(outDir, "robots.txt");

  let robots = "";

  try {
    robots = await fs.readFile(robotsPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
  }

  robots = robots
    .split(/\r?\n/)
    .filter((line) => !line.trim().startsWith("Sitemap:"))
    .join("\n")
    .trimEnd();

  const robotsContent = [
    robots,
    `Sitemap: ${normalizedSiteUrl}/sitemap.xml`,
    "",
  ].filter((line, index) => index !== 0 || line !== "").join("\n");

  await fs.writeFile(robotsPath, robotsContent, "utf8");

  // tax-registration-id.txt
  const siteJsonPath = path.resolve(root, "app/data/site.json");
  const siteRaw = await fs.readFile(siteJsonPath, "utf8");
  const site = JSON.parse(siteRaw) as {
    corporateNumber?: string;
  };

  const corporateNumber = String(site.corporateNumber || "").trim();

  if (!corporateNumber) {
    throw new Error("corporateNumber is missing in app/data/site.json");
  }

  await fs.writeFile(
    path.join(outDir, "tax-registration-id.txt"),
    `T${corporateNumber}\n`,
    "utf8"
  );

  console.log(`Generated metadata files in ${outDir}`);
}
