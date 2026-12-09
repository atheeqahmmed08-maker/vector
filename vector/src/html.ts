import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, Product } from "./content";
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

// Keeps the button total in step with the people or quantity field.
export const totalScript = `
document.querySelectorAll('form[data-price]').forEach(function(f){
  var btn = f.querySelector('button[type=submit]');
  var input = f.querySelector('input[type=number]');
  var price = Number(f.dataset.price);
  var label = f.dataset.label;
  function up(){
    var n = Math.max(1, Number(input.value) || 1);
    btn.textContent = label + ' \u00b7 AED ' + (price * n).toLocaleString('en-US');
  }
  input.addEventListener('input', up);
  up();
});`;

export function langHref(lang: Lang, path: string, next: Lang): string {
  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}lang=${next}`;
}

export type LayoutOpts = { title: string; sample: boolean; path: string };

export function layout(lang: Lang, opts: LayoutOpts, body: string): string {
  const dir = lang === "ar" ? "rtl" : "ltr";
  const next: Lang = lang === "ar" ? "en" : "ar";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(opts.title)} · Vector</title>
<meta name="description" content="${esc(t(lang, "hero_lede"))}">
<link rel="stylesheet" href="/style.css">
</head>
<body>
${opts.sample ? `<div class="notice"><div class="wrap"><span>●</span><span>${esc(t(lang, "placeholder_notice"))}</span></div></div>` : ""}
<header class="site">
  <div class="wrap">
    <a class="brand" href="/?lang=${lang}"><b>VECTOR</b><span>${esc(t(lang, "tagline"))}</span></a>
    <nav>
      <a href="/experiences?lang=${lang}">${esc(t(lang, "nav_book"))}</a>
      <a href="/market?lang=${lang}">${esc(t(lang, "nav_market"))}</a>
      <a href="/impact?lang=${lang}">${esc(t(lang, "nav_impact"))}</a>
      <a class="lang" href="${esc(langHref(lang, opts.path, next))}">${esc(t(lang, "lang_switch"))}</a>
    </nav>
  </div>
</header>
${body}
<footer>
  <div class="wrap">
    <p>${esc(t(lang, "footer_built"))}</p>
    <p>
      <a href="/guide/g1?lang=${lang}">${esc(t(lang, "dash_share"))} · ${esc(t(lang, "dash_bookings"))}</a><br>
      <a href="/seller/s1?lang=${lang}">${esc(t(lang, "nav_market"))} · ${esc(t(lang, "dash_orders"))}</a>
    </p>
    ${opts.sample ? `<p class="sample">${esc(t(lang, "sample_note"))}</p>` : ""}
  </div>
</footer>
</body>
</html>`;
}

export function experienceCard(lang: Lang, e: Experience): string {
  const g = guides.find((x) => x.id === e.guideId)!;
  return `<a class="card" href="/experience/${e.id}?lang=${lang}">
    <div class="strip ${e.accent}"></div>
    <div class="top">
      <div>
        <h3>${esc(L(lang, e.title, e.titleAr))}</h3>
        <span class="badge">${esc(L(lang, g.town, g.townAr))}</span>
      </div>
      <span class="price">${aed(e.price)}</span>
    </div>
    <div class="meta">
      <span>${e.minutes} ${esc(t(lang, "minutes"))}</span>
      <span>${esc(t(lang, "max_group"))} ${e.groupMax}</span>
      <span>${esc(t(lang, "per_person"))}</span>
    </div>
  </a>`;
}

export function productCard(lang: Lang, p: Product): string {
  const s = sellers.find((x) => x.id === p.sellerId)!;
  return `<a class="card" href="/product/${p.id}?lang=${lang}">
    <div class="top">
      <div>
        <h3>${esc(L(lang, p.name, p.nameAr))}</h3>
        <span class="badge">${esc(L(lang, s.name, s.nameAr))}</span>
      </div>
      <span class="price">${aed(p.price)}</span>
    </div>
    <p>${esc(L(lang, p.detail, p.detailAr))}</p>
    <div class="meta"><span>${esc(L(lang, p.season, p.seasonAr))}</span></div>
  </a>`;
}
