import type { MetaFunction } from "react-router";
import site from "../data/site.json";

export const meta: MetaFunction = () => [
  { title: `ページが見つかりません - ${site.title}` },
  { name: "description", content: site.description },
  { name: "robots", content: "noindex" },
];

export default function NotFoundRoute() {
  return (
    <main className="not-found">
      <section className="section" aria-labelledby="not-found-title">
        <div className="container">
          <div className="section-head">
            <h1 id="not-found-title">ページが見つかりません</h1>
          </div>
          <div className="section-copy">
            <p>お探しのページは、移動または削除された可能性があります。</p>
            <p><a href="/">トップページへ戻る</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
