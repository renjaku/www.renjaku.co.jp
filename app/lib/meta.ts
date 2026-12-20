import type { MetaDescriptor } from "react-router";

type SiteMeta = {
  corporateName: string;
  url: string;
};

type PageMeta = {
  title: string;
  description: string;
  /** サイト内の正規パス。省略時は canonical と og:url を出力しない（404 など）。 */
  path?: string;
  type?: "website" | "article";
};

// public/og-image.png（1200×630）
const OG_IMAGE = { path: "/og-image.png", width: 1200, height: 630 };

export function createPageMeta(site: SiteMeta, page: PageMeta): MetaDescriptor[] {
  const meta: MetaDescriptor[] = [
    { title: page.title },
    { name: "description", content: page.description },
  ];
  const url = page.path === undefined ? undefined : new URL(page.path, site.url).href;
  if (url) meta.push({ tagName: "link", rel: "canonical", href: url });
  meta.push(
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:type", content: page.type ?? "website" },
    { property: "og:locale", content: "ja_JP" },
  );
  if (url) meta.push({ property: "og:url", content: url });
  meta.push(
    { property: "og:site_name", content: site.corporateName },
    { property: "og:image", content: new URL(OG_IMAGE.path, site.url).href },
    { property: "og:image:width", content: String(OG_IMAGE.width) },
    { property: "og:image:height", content: String(OG_IMAGE.height) },
    { property: "og:image:alt", content: site.corporateName },
    { name: "twitter:card", content: "summary_large_image" },
  );
  return meta;
}
