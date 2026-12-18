import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, ExperienceCategory, Product } from "./content";
import { guides, sellers } from "./content";

export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export const L = (lang: Lang, en: string, ar: string) => (lang === "ar" ? ar : en);

export const CATEGORIES: ExperienceCategory[] = ["nature", "harbour", "farm"];

const TOWN_KEYS: Record<string, string> = {
  "Al Mirfa": "town_mirfa",
  Ghayathi: "town_ghayathi",
  Ruwais: "town_ruwais",
  "Madinat Zayed": "town_zayed",
  Liwa: "town_liwa",
  "Al Sila": "town_sila",
  Dalma: "town_dalma",
};

export function townName(lang: Lang, town: string): string {
  const key = TOWN_KEYS[town];
  return key ? t(lang, key) : town;
}

export function categoryLabel(lang: Lang, category: ExperienceCategory): string {
  return t(lang, `cat_${category}`);
}

// Profile image when one exists, initials when not. Alt text describes the image.
export function avatar(name: string, image?: string, alt?: string): string {
  return image
    ? `<div class="avatar"><img src="${esc(image)}" alt="${esc(alt ?? name)}" loading="lazy"></div>`
    : `<div class="avatar">${esc(initials(name))}</div>`;
}

// Keeps the button total in step with the people or quantity field (live mode only).
export const totalScript = `
document.querySelectorAll('form[data-price]').forEach(function(f){
  var btn = f.querySelector('button[type=submit]');
  var input = f.querySelector('input[type=number]');
  var price = Number(f.dataset.price);
  var label = f.dataset.label;
  function up(){
    var n = Math.max(1, Number(input.value) || 1);
    btn.textContent = label + ' \\u00b7 AED ' + (price * n).toLocaleString('en-US');
  }
  input.addEventListener('input', up);
  up();
});`;

export function langHref(lang: Lang, path: string, next: Lang): string {
  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}lang=${next}`;
}

export type LayoutOpts = { title: string; demo: boolean; path: string };

export function layout(lang: Lang, opts: LayoutOpts, body: string): string {
  const dir = lang === "ar" ? "rtl" : "ltr";
  const next: Lang = lang === "ar" ? "en" : "ar";
  const base = "/" + (opts.path.split("/")[1] ?? "");
  const isExp = base === "/experiences" || base === "/experience";
  const isMap = base === "/map";
  const isGoods = base === "/market" || base === "/product";
  const isApproach = base === "/impact";
  const cur = (on: boolean) => (on ? ' aria-current="page"' : "");
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(opts.title)} · Vector</title>
<meta name="description" content="${esc(t(lang, "hero_lede"))}">
<meta name="theme-color" content="#f5eee1">
<meta name="color-scheme" content="light">
<link rel="stylesheet" href="/style.css?v=5">
<link rel="icon" type="image/png" href="/public/img/vector-logo.png?v=2">
</head>
<body>
<a class="skip-link" href="#main">${esc(t(lang, "skip_link"))}</a>
${opts.demo ? `<div class="notice"><div class="wrap"><span>${esc(t(lang, "demo_notice"))}</span></div></div>` : ""}
<header class="site">
  <div class="wrap header-inner">
    <a class="brand" href="/?lang=${lang}">
      <img class="vector-logo" src="/public/img/vector-logo.png?v=2" alt="" width="36" height="36">
      <span class="brand-mark">Vector</span>
      <span class="brand-sub">${esc(t(lang, "tagline"))}</span>
    </a>
    <nav aria-label="${esc(t(lang, "footer_explore"))}">
      <a href="/experiences?lang=${lang}"${cur(isExp)}>${esc(t(lang, "nav_experiences"))}</a>
      <a href="/map?lang=${lang}"${cur(isMap)}>${esc(t(lang, "nav_map"))}</a>
      <a href="/market?lang=${lang}"${cur(isGoods)}>${esc(t(lang, "nav_goods"))}</a>
      <a href="/sellers?lang=${lang}"${cur(base === "/sellers")}>${esc(t(lang, "nav_sellers"))}</a>
      <a href="/impact?lang=${lang}"${cur(isApproach)}>${esc(t(lang, "nav_approach"))}</a>
      <a class="lang" href="${esc(langHref(lang, opts.path, next))}" lang="${next}" hreflang="${next}">${esc(t(lang, "lang_switch"))}</a>
    </nav>
  </div>
</header>
${body}
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <p class="footer-wordmark">Vector <span>${esc(t(lang, "tagline"))}</span></p>
        <p>${esc(t(lang, "footer_note"))}</p>
        <p class="footer-aircraft">${esc(t(lang, "footer_aircraft"))}</p>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">${esc(t(lang, "footer_explore"))}</h2>
        <ul>
          <li><a href="/experiences?lang=${lang}">${esc(t(lang, "nav_experiences"))}</a></li>
          <li><a href="/map?lang=${lang}">${esc(t(lang, "nav_map"))}</a></li>
          <li><a href="/market?lang=${lang}">${esc(t(lang, "nav_goods"))}</a></li>
          <li><a href="/sellers?lang=${lang}">${esc(t(lang, "nav_sellers"))}</a></li>
          <li><a href="/seller/register?lang=${lang}">${esc(t(lang, "nav_seller_join"))}</a></li>
          <li><a href="/impact?lang=${lang}">${esc(t(lang, "footer_about"))}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">${esc(t(lang, "footer_lang"))}</h2>
        <ul>
          <li><a href="${esc(langHref(lang, opts.path, next))}" lang="${next}" hreflang="${next}">${esc(t(lang, "lang_switch"))}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>${esc(t(lang, "footer_demo"))}</p>
      <p>Vector · Project Phantom</p>
    </div>
  </div>
</footer>
<script src="/cookie-consent.js?v=4" defer></script>
</body>
</html>`;
}

export function experienceCard(lang: Lang, e: Experience): string {
  const g = guides.find((x) => x.id === e.guideId)!;
  const title = L(lang, e.title, e.titleAr);
  const alt = L(lang, e.imageAlt ?? title, e.imageAltAr ?? title);
  return `<article class="card">
  <a class="card-link" href="/experience/${e.id}?lang=${lang}">
    <figure class="card-figure">
      ${e.image ? `<img class="card-img" src="${esc(e.image)}" alt="${esc(alt)}" width="900" height="600" loading="lazy">` : ""}
      <figcaption class="img-cap">${esc(t(lang, "illustration"))}</figcaption>
    </figure>
    <div class="card-body">
      <p class="card-kicker">${esc(townName(lang, g.town))} · ${esc(categoryLabel(lang, e.category))}</p>
      <h3>${esc(title)}</h3>
      <p class="card-meta">
        <span>${e.minutes} ${esc(t(lang, "minutes"))}</span>
        <span class="price">${aed(e.price)} <small>${esc(t(lang, "sample_price"))}</small></span>
      </p>
      <span class="badge sample">${esc(t(lang, "sample_tag"))}</span>
    </div>
  </a>
</article>`;
}

export function productCard(lang: Lang, p: Product): string {
  const s = sellers.find((x) => x.id === p.sellerId)!;
  const name = L(lang, p.name, p.nameAr);
  const alt = L(lang, p.imageAlt ?? name, p.imageAltAr ?? name);
  return `<article class="card">
  <a class="card-link" href="/product/${p.id}?lang=${lang}">
    <figure class="card-figure">
      ${p.image ? `<img class="card-img" src="${esc(p.image)}" alt="${esc(alt)}" width="900" height="600" loading="lazy">` : ""}
      <figcaption class="img-cap">${esc(t(lang, "illustration"))}</figcaption>
    </figure>
    <div class="card-body">
      <p class="card-kicker">${esc(townName(lang, s.town))} · ${esc(L(lang, s.kind, s.kindAr))}</p>
      <h3>${esc(name)}</h3>
      <p class="card-text">${esc(L(lang, p.detail, p.detailAr))}</p>
      <p class="card-meta">
        <span>${esc(L(lang, p.season, p.seasonAr))}</span>
        <span class="price">${aed(p.price)} <small>${esc(t(lang, "sample_price"))}</small></span>
      </p>
      <span class="badge sample">${esc(t(lang, "sample_tag"))}</span>
    </div>
  </a>
</article>`;
}
