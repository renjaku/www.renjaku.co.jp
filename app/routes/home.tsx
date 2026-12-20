import { useState } from "react";
import type { MetaFunction } from "react-router";
import site from "../data/site.json";
import { InquiryReceiptDownload } from "../components/inquiry-receipt-download";
import { formatDate, formatNumber } from "../lib/format";
import { createPageMeta } from "../lib/meta";
import { createSchemas } from "../lib/schema";
import { sendContact, type ContactFeedback } from "../lib/send-contact";

export const meta: MetaFunction = () => createPageMeta(site, {
  title: site.title,
  description: site.description,
  path: "/",
});

const INQUIRY_ENDPOINT_URL = import.meta.env.VITE_INQUIRY_ENDPOINT_URL || "";

function formatResponseDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "medium",
  }).format(date) + "（日本時間）";
}

export default function HomeRoute() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<ContactFeedback | null>(null);
  const schemas = createSchemas(site);
  return (
    <main className="home">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <h1 id="hero-title">
            デザインや<wbr />システム開発を<br />
            承っております
          </h1>
          <p>
            デザインと開発を手がける少人数のチームです。Webサイトや業務システムを、構想から実装まで一緒につくります。
          </p>
          <a className="cta-btn" href="#contact">
            お問い合わせ <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="container">
          <div className="section-head">
            <h2 lang="en">Services</h2>
            <p>提供しているサービス</p>
          </div>
          <div className="service-cards">
            <article className="service-card">
              <p className="emoji">🛠️</p>
              <h3>システム開発</h3>
              <p className="meta">Python / TypeScript / etc.</p>
              <p>
                Webアプリケーションや業務システムの設計・開発を承ります。事業の規模と予算に合った、保守しやすいシステムをつくります。
              </p>
            </article>
            <article className="service-card">
              <p className="emoji">🎨</p>
              <h3>デザイン</h3>
              <p className="meta">Web / アプリ / ロゴ / etc.</p>
              <p>
                ウェブサイトのデザインからロゴ制作、アプリのUIデザインまで幅広く対応いたします。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cases" id="cases">
        <div className="container">
          <div className="section-head">
            <h2 lang="en">Solutions</h2>
            <p>ご相談の例</p>
          </div>
          <ul className="case-cards">
            <li className="case-card">
              <p className="case-label">デザイン・開発</p>
              <h3>サイト制作・リニューアル</h3>
              <p>Web サイトを新しくつくりたい、今のサイトを見直したい。</p>
            </li>
            <li className="case-card">
              <p className="case-label">デザイン</p>
              <h3>UI/UX の改善</h3>
              <p>アプリや業務システムの画面を使いやすくしたい。</p>
            </li>
            <li className="case-card">
              <p className="case-label">開発</p>
              <h3>改修・保守</h3>
              <p>既存のシステムやサイトの改修・保守を頼みたい。</p>
            </li>
            <li className="case-card">
              <p className="case-label">開発</p>
              <h3>台帳・申請の Web 化</h3>
              <p>Excel や紙で管理している台帳や申請を、Web で入力・確認できるようにしたい。</p>
            </li>
            <li className="case-card">
              <p className="case-label">開発</p>
              <h3>データ連携・自動化</h3>
              <p>業務サービスどうしのデータ連携や、CSV の加工を自動化したい。</p>
            </li>
            <li className="case-card">
              <p className="case-label">開発</p>
              <h3>集計作業の効率化</h3>
              <p>給与計算や勤怠の集計に残っている手作業を減らしたい。</p>
            </li>
          </ul>
          <div className="section-copy cases-note">
            <p>小規模な改修から中規模の開発まで承ります。設計だけ、デザインだけのご依頼も可能です。費用と期間の目安は、お話をうかがったうえでご提案します。全国対応、リモート中心です。</p>
          </div>
        </div>
      </section>

      <section className="section profile" id="profile">
        <div className="container">
          <div className="section-head">
            <h2 lang="en">Profile</h2>
            <p>会社概要</p>
          </div>
          <dl className="profile-table">
            <div>
              <dt>商号</dt>
              <dd>
                <p>
                  <span lang="ja">{site.corporateName}</span>（
                  <span lang="en">{site.en.corporateName}</span>）
                </p>
              </dd>
            </div>
            <div>
              <dt>事業内容</dt>
              <dd>{site.business}</dd>
            </div>
            <div>
              <dt>設立</dt>
              <dd>{formatDate(site.established)}</dd>
            </div>
            <div>
              <dt>資本金</dt>
              <dd>¥{formatNumber(site.capitalStock)}</dd>
            </div>
            <div className="address-row">
              <dt>本社所在地</dt>
              <dd>
                <address lang="ja">
                  〒{site.address.postalCode}
                  <br />
                  {site.address.region}
                  {site.address.locality}
                  {site.address.streetAddress}
                </address>
                <address lang="en">
                  {site.en.address.streetAddress},
                  <br />
                  {site.en.address.locality}, {site.en.address.region} {site.en.address.postalCode},{" "}
                  {site.en.address.countryName}
                </address>
              </dd>
            </div>
            <div>
              <dt>代表者</dt>
              <dd>
                <p>
                  <span>代表取締役</span> <span>{site.representative}</span>
                </p>
              </dd>
            </div>
            <div>
              <dt>会社法人等番号</dt>
              <dd>{site.corporateNumber.slice(1)}</dd>
            </div>
            <div>
              <dt>法人番号</dt>
              <dd>
                <a
                  href={`https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=${site.corporateNumber}`}
                >
                  {site.corporateNumber}
                </a>
              </dd>
            </div>
            <div>
              <dt>適格請求書発行事業者の登録番号</dt>
              <dd>
                <a
                  href={`https://www.invoice-kohyo.nta.go.jp/regno-search/detail?selRegNo=${site.corporateNumber}`}
                >
                  T{site.corporateNumber}
                </a>
              </dd>
            </div>
            <div>
              <dt>従業員数</dt>
              <dd>{site.employees} 人</dd>
            </div>
            <div className="links-row">
              <dt>参考リンク</dt>
              <dd>
                <ul>
                  <li>
                    <a href={`https://info.gbiz.go.jp/hojin/ichiran?hojinBango=${site.corporateNumber}`}>
                      {site.corporateName} | gBizINFO
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/renjaku.co.jp">{site.corporateName} | Facebook</a>
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container">
          <div className="section-head">
            <h2 lang="en">Contact</h2>
            <p>お問い合わせ</p>
          </div>
          <div className="section-copy contact-intro">
            <p>内容が固まっていない段階でもかまいません。いまの作業の流れと、困っていることを分かる範囲でお書きください。従業員や顧客の氏名など、個人が分かるデータは書かないでください。</p>
            <p>ご入力いただいた内容は、社内で保存・共有し、お問い合わせへの対応のために利用します。</p>
          </div>
          <form onSubmit={(event) => sendContact(event, INQUIRY_ENDPOINT_URL, {
            onSendingChange: setSending,
            onFeedback: setFeedback,
          })}>
            <fieldset disabled={sending} aria-busy={sending}>
              <label htmlFor="contact-name">お名前</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="田中 太郎" maxLength={100} required />

              <label htmlFor="contact-email">メールアドレス</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="taro.tanaka@example.com"
                maxLength={254}
                required
              />

              <label htmlFor="contact-message">メッセージ</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="ご用件をご記入ください..."
                maxLength={10_000}
                required
              />

              <label htmlFor="contact-category">お問い合わせ種別</label>
              <select id="contact-category" name="category" required defaultValue="">
                <option value="" disabled>
                  選択してください
                </option>
                <option value="dev">開発のご相談・お見積り</option>
                <option value="design">サイト制作・デザインのご相談</option>
                <option value="partner">協業・パートナーのご相談</option>
                <option value="billing">契約・請求に関するお問い合わせ</option>
                <option value="sales">営業・売り込み（広告/SEO/外注/人材紹介等）</option>
                <option value="other">その他（上記に当てはまらない）</option>
              </select>

              <button type="submit">
                {sending && <span className="contact-spinner" aria-hidden="true" />}
                {sending ? "送信中…" : "送信する"}
              </button>
            </fieldset>
            <div className="contact-status" role="status" aria-live="polite" aria-atomic="true">
              {sending ? "問い合わせを送信しています。しばらくお待ちください。" : feedback && (
                <p className={`contact-feedback contact-feedback--${feedback.type}`}>
                  <strong>{feedback.type === "success" ? "送信完了" : "ご確認ください"}</strong>
                  <span>{feedback.message}</span>
                  {feedback.responseDate && (
                    <span className="contact-response-date">
                      応答日時：{formatResponseDate(feedback.responseDate)}
                    </span>
                  )}
                </p>
              )}
            </div>
            {!sending && feedback?.type === "success" && (
              <InquiryReceiptDownload receipt={feedback.receipt} />
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
