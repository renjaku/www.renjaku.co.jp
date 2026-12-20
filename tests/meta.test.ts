import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../app/data/site.json" with { type: "json" };
import { createPageMeta } from "../app/lib/meta.ts";

test("outputs canonical and Open Graph tags with an absolute URL", () => {
  const meta = createPageMeta(site, { title: "タイトル", description: "説明", path: "/" });
  assert.deepEqual(meta, [
    { title: "タイトル" },
    { name: "description", content: "説明" },
    { tagName: "link", rel: "canonical", href: "https://www.renjaku.co.jp/" },
    { property: "og:title", content: "タイトル" },
    { property: "og:description", content: "説明" },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "ja_JP" },
    { property: "og:url", content: "https://www.renjaku.co.jp/" },
    { property: "og:site_name", content: "連雀株式会社" },
    { property: "og:image", content: "https://www.renjaku.co.jp/og-image.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "連雀株式会社" },
    { name: "twitter:card", content: "summary_large_image" },
  ]);
});

test("resolves sub paths against the site URL", () => {
  const meta = createPageMeta(site, { title: "t", description: "d", path: "/news/" });
  assert.ok(meta.some((m) => "href" in m && m.href === "https://www.renjaku.co.jp/news/"));
  assert.ok(meta.some((m) => "property" in m && m.property === "og:url" && m.content === "https://www.renjaku.co.jp/news/"));
});

test("omits canonical and og:url when no path is given", () => {
  const meta = createPageMeta(site, { title: "t", description: "d" });
  assert.ok(!meta.some((m) => "rel" in m && m.rel === "canonical"));
  assert.ok(!meta.some((m) => "property" in m && m.property === "og:url"));
  assert.ok(meta.some((m) => "property" in m && m.property === "og:site_name"));
  assert.ok(meta.some((m) => "property" in m && m.property === "og:image"));
  assert.ok(meta.some((m) => "property" in m && m.property === "og:locale" && m.content === "ja_JP"));
  assert.ok(meta.some((m) => "name" in m && m.name === "twitter:card" && m.content === "summary_large_image"));
});
