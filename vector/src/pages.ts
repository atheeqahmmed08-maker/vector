import type { Lang } from "./i18n";
import { t } from "./i18n";
import { PAYMENTS_ENABLED } from "./config";
import type { Experience, ExperienceCategory, Guide, Product, Seller } from "./content";
import { experiences, guides, products, sellers } from "./content";
import {
  aed,
  esc,
  avatar,
  L,
  CATEGORIES,
  townName,
  categoryLabel,
  experienceCard,
  productCard,
  totalScript,
} from "./html";
import { LIVE } from "./config";

function localToday(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function expTowns(): string[] {
  const out: string[] = [];
  for (const e of experiences) {
    const g = guides.find((x) => x.id === e.guideId);
    if (g && !out.includes(g.town)) out.push(g.town);
  }
  return out;
}

function imgCaption(lang: Lang): string {
  return `<figcaption class="img-cap">${esc(t(lang, "img_caption"))}</figcaption>`;
}

function homeSelectOptions(lang: Lang): { towns: string; cats: string } {
  const towns = expTowns()
    .map((tw) => `<option value="${esc(tw)}">${esc(townName(lang, tw))}</option>`)
    .join("");
  const cats = CATEGORIES.map((c) => `<option value="${c}">${esc(categoryLabel(lang, c))}</option>`).join("");
  return { towns, cats };
}

export function home(lang: Lang) {
  const opts = homeSelectOptions(lang);
  const expCards = experiences.map((e) => experienceCard(lang, e)).join("");
  const goodsCards = products.slice(0, 3).map((p) => productCard(lang, p)).join("");
  return `<main id="main">
  <section class="hero-band">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="kicker">${esc(t(lang, "hero_kicker"))}</p>
        <h1>${esc(t(lang, "hero_title"))}</h1>
        <p class="lede">${esc(t(lang, "hero_lede"))}</p>
        <div class="actions">
          <a class="btn" href="/experiences?lang=${lang}">${esc(t(lang, "cta_experiences"))}</a>
          <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "cta_goods"))}</a>
        </div>
      </div>
      <figure class="hero-figure">
        <img src="/img/hero.jpg" alt="${esc(t(lang, "hero_alt"))}" width="1200" height="800">
        ${imgCaption(lang)}
      </figure>
    </div>
  </section>

  <section class="search-band" aria-labelledby="find-title">
    <div class="wrap">
      <form class="search-panel" method="get" action="/experiences" role="search" aria-labelledby="find-title">
        ${lang === "ar" ? `<input type="hidden" name="lang" value="ar">` : ""}
        <div class="search-head">
          <h2 id="find-title">${esc(t(lang, "search_title"))}</h2>
          <p>${esc(t(lang, "search_sub"))}</p>
        </div>
        <div class="search-fields">
          <div class="field">
            <label for="home-town">${esc(t(lang, "search_town"))}</label>
            <select id="home-town" name="town">
              <option value="">${esc(t(lang, "search_all_towns"))}</option>
              ${opts.towns}
            </select>
          </div>
          <div class="field">
            <label for="home-type">${esc(t(lang, "search_type"))}</label>
            <select id="home-type" name="category">
              <option value="">${esc(t(lang, "search_all_types"))}</option>
              ${opts.cats}
            </select>
          </div>
          <button class="btn" type="submit">${esc(t(lang, "search_submit"))}</button>
        </div>
      </form>
      <p class="search-goods-link">
        <a class="text-link" href="/map?lang=${lang}">${esc(t(lang, "map_cta"))} <span aria-hidden="true">→</span></a>
        <span class="link-sep" aria-hidden="true">·</span>
        <a class="text-link" href="/market?lang=${lang}">${esc(t(lang, "cta_goods"))} <span aria-hidden="true">→</span></a>
      </p>
    </div>
  </section>

  <section class="band" aria-labelledby="exp-title">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="kicker">${esc(t(lang, "featured_exp_kicker"))}</p>
          <h2 id="exp-title">${esc(t(lang, "featured_exp_title"))}</h2>
          <p class="sub">${esc(t(lang, "featured_exp_sub"))}</p>
        </div>
        <a class="text-link" href="/experiences?lang=${lang}">${esc(t(lang, "view_all_experiences"))} <span aria-hidden="true">→</span></a>
      </div>
      <div class="cards">${expCards}</div>
      <p class="inline-note">${esc(t(lang, "listings_note"))}</p>
    </div>
  </section>

  <section class="band band-green" aria-labelledby="hopes-title">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="kicker">${esc(t(lang, "hopes_kicker"))}</p>
          <h2 id="hopes-title">${esc(t(lang, "hopes_title"))}</h2>
          <p class="sub">${esc(t(lang, "hopes_sub"))}</p>
        </div>
      </div>
      <ol class="hopes-grid">
        <li class="hope">
          <span class="hope-num" aria-hidden="true">01</span>
          <h3>${esc(t(lang, "hope_1_title"))}</h3>
          <p>${esc(t(lang, "hope_1_body"))}</p>
        </li>
        <li class="hope">
          <span class="hope-num" aria-hidden="true">02</span>
          <h3>${esc(t(lang, "hope_2_title"))}</h3>
          <p>${esc(t(lang, "hope_2_body"))}</p>
        </li>
        <li class="hope">
          <span class="hope-num" aria-hidden="true">03</span>
          <h3>${esc(t(lang, "hope_3_title"))}</h3>
          <p>${esc(t(lang, "hope_3_body"))}</p>
        </li>
      </ol>
      <p class="hopes-link"><a class="btn ghost btn-light" href="/impact?lang=${lang}">${esc(t(lang, "hopes_link"))}</a></p>
    </div>
  </section>

  <section class="band band-alt" aria-labelledby="goods-title">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="kicker">${esc(t(lang, "featured_goods_kicker"))}</p>
          <h2 id="goods-title">${esc(t(lang, "featured_goods_title"))}</h2>
          <p class="sub">${esc(t(lang, "featured_goods_sub"))}</p>
        </div>
        <a class="text-link" href="/market?lang=${lang}">${esc(t(lang, "view_all_goods"))} <span aria-hidden="true">→</span></a>
      </div>
      <div class="cards">${goodsCards}</div>
    </div>
  </section>

  <section class="band band-tint" aria-labelledby="proto-title">
    <div class="wrap">
      <div class="callout">
        <h2 id="proto-title">${esc(t(lang, "proto_title"))}</h2>
        <p>${esc(t(lang, "proto_body"))}</p>
      </div>
    </div>
  </section>
</main>`;
}

export function experienceList(lang: Lang, rawTown = "", rawCategory = "") {
  const towns = expTowns();
  const town = towns.includes(rawTown) ? rawTown : "";
  const category = (CATEGORIES as string[]).includes(rawCategory) ? (rawCategory as ExperienceCategory) : "";
  const rows = experiences.filter((e) => {
    const g = guides.find((x) => x.id === e.guideId)!;
    return (!town || g.town === town) && (!category || e.category === category);
  });
  const hasFilter = Boolean(town || category);
  const townOpts = towns
    .map((tw) => `<option value="${esc(tw)}"${tw === town ? " selected" : ""}>${esc(townName(lang, tw))}</option>`)
    .join("");
  const catOpts = CATEGORIES.map(
    (c) => `<option value="${c}"${c === category ? " selected" : ""}>${esc(categoryLabel(lang, c))}</option>`
  ).join("");
  return `<main id="main">
  <div class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "exp_page_kicker"))}</p>
      <h1>${esc(t(lang, "exp_page_title"))}</h1>
      <p class="lede">${esc(t(lang, "exp_page_sub"))}</p>
    </header>
    <form class="filters" method="get" action="/experiences" role="search" aria-label="${esc(t(lang, "search_title"))}">
      ${lang === "ar" ? `<input type="hidden" name="lang" value="ar">` : ""}
      <div class="field">
        <label for="filter-town">${esc(t(lang, "search_town"))}</label>
        <select id="filter-town" name="town">
          <option value="">${esc(t(lang, "search_all_towns"))}</option>
          ${townOpts}
        </select>
      </div>
      <div class="field">
        <label for="filter-type">${esc(t(lang, "search_type"))}</label>
        <select id="filter-type" name="category">
          <option value="">${esc(t(lang, "search_all_types"))}</option>
          ${catOpts}
        </select>
      </div>
      <div class="filter-actions">
        <button class="btn" type="submit">${esc(t(lang, "filter_apply"))}</button>
        ${hasFilter ? `<a class="text-link" href="/experiences?lang=${lang}">${esc(t(lang, "filter_clear"))}</a>` : ""}
      </div>
    </form>
    <p class="results-line" aria-live="polite">${rows.length} ${esc(t(lang, "filter_results"))}</p>
    ${rows.length === 0 ? `<p class="empty">${esc(t(lang, "filter_none"))}</p>` : `<div class="cards">${rows.map((e) => experienceCard(lang, e)).join("")}</div>`}
    <p class="inline-note">${esc(t(lang, "listings_note"))}</p>
  </div>
</main>`;
}

function liveBookingForm(lang: Lang, e: Experience, g: Guide, error?: string): string {
  const min = localToday();
  const localGuides = guides.filter((candidate) => candidate.town === g.town);
  const guideOptions = localGuides.map((candidate) => `<option value="${esc(candidate.id)}"${candidate.id === g.id ? " selected" : ""}>${esc(L(lang, candidate.name, candidate.nameAr))}</option>`).join("");
  return `<form class="stack-form" method="post" action="/book" data-price="${e.price}" data-label="${esc(lang === "ar" ? "Continue to payment options" : "Continue to payment options")}">
    <h2>${esc(lang === "ar" ? "بياناتك ومساعد الجولة" : "Your details and tour assistant")}</h2>
    ${error ? `<p class="form-error" role="alert">${esc(error)}</p>` : ""}
    <input type="hidden" name="experienceId" value="${esc(e.id)}">
    <input type="hidden" name="lang" value="${lang}">
    <label for="tour-assistant">${esc(lang === "ar" ? "اختر مساعد جولتك" : "Choose your tour assistant")}</label>
    <select id="tour-assistant" name="guideId" required>${guideOptions}</select>
    <label for="visitor">${esc(t(lang, "form_name"))}</label>
    <input id="visitor" name="visitor" required maxlength="120" autocomplete="name">
    <div class="row">
      <div>
        <label for="email">${esc(t(lang, "form_email"))}</label>
        <input id="email" name="email" type="email" required maxlength="200" autocomplete="email">
      </div>
      <div>
        <label for="phone">${esc(t(lang, "form_phone"))}</label>
        <input id="phone" name="phone" type="tel" maxlength="40" autocomplete="tel">
      </div>
    </div>
    <div class="row">
      <div>
        <label for="date">${esc(t(lang, "form_date"))}</label>
        <input id="date" name="date" type="date" required min="${min}" value="${min}">
      </div>
      <div>
        <label for="people">${esc(t(lang, "form_people"))}</label>
        <input id="people" name="people" type="number" min="1" max="${e.groupMax}" value="2" required>
      </div>
    </div>
    <label for="note">${esc(t(lang, "form_note"))}</label>
    <textarea id="note" name="note" rows="2" maxlength="500"></textarea>
    <button class="btn clay" type="submit">${esc(lang === "ar" ? "اختيار طريقة الدفع" : "Choose payment preference")} · ${aed(e.price)} ${esc(t(lang, "per_person"))}</button>
    <p class="note">${esc(PAYMENTS_ENABLED ? (lang === "ar" ? "رسوم التجربة 100 درهم للشخص. اختر طريقة الدفع في الخطوة التالية." : "Experience fee: AED 100 per person. Choose your payment method on the next step.") : (lang === "ar" ? "الدفع معطل حاليًا خلال الفترة التجريبية. رسوم التجربة التوضيحية 100 درهم للشخص. يمكنك اختيار طريقة الدفع المفضلة عبر الإنترنت أو مباشرة لمساعد الجولة." : "Payments are currently disabled for the trial. The illustrative fee is AED 100 per person. Online or direct-to-guide payment can be selected as a preference."))}</p>
  </form>
  <script>${totalScript}</script>`;
}

export function experienceDetail(lang: Lang, e: Experience, g: Guide, error?: string) {
  const title = L(lang, e.title, e.titleAr);
  const town = townName(lang, g.town);
  const cat = categoryLabel(lang, e.category);
  const alt = L(lang, e.imageAlt ?? title, e.imageAltAr ?? title);
  const hostName = L(lang, g.name, g.nameAr);
  const hostAlt = L(lang, g.imageAlt ?? hostName, g.imageAltAr ?? hostName);
  return `<main id="main" class="wrap detail-wrap">
  <nav class="crumbs" aria-label="${esc(t(lang, "detail_back_experiences"))}">
    <a href="/experiences?lang=${lang}">${esc(t(lang, "detail_back_experiences"))}</a>
    <span class="crumb-sep" aria-hidden="true">/</span>
    <span>${esc(town)}</span>
  </nav>
  <article class="detail">
    <header class="detail-head">
      <p class="kicker">${esc(t(lang, "kicker_exp_detail"))} · ${esc(t(lang, "sample_tag"))}</p>
      <h1>${esc(title)}</h1>
      <p class="detail-meta">${esc(town)} · ${esc(cat)} · ${e.minutes} ${esc(t(lang, "minutes"))}</p>
    </header>
    <figure class="detail-figure">
      ${e.image ? `<img class="detail-img" src="${esc(e.image)}" alt="${esc(alt)}" width="900" height="600">` : ""}
      ${imgCaption(lang)}
    </figure>
    <div class="detail-grid">
      <div class="detail-main">
        <p class="detail-lede">${esc(L(lang, e.story, e.storyAr))}</p>
        <h2>${esc(t(lang, "detail_about_heading"))}</h2>
        <p>${esc(t(lang, "detail_sample_note"))}</p>
        <dl class="facts-list">
          <div><dt>${esc(t(lang, "fact_location"))}</dt><dd>${esc(L(lang, e.place, e.placeAr))} · ${esc(town)}</dd></div>
          <div><dt>${esc(t(lang, "fact_duration"))}</dt><dd>${e.minutes} ${esc(t(lang, "minutes"))}</dd></div>
          <div><dt>${esc(t(lang, "fact_type"))}</dt><dd>${esc(cat)}</dd></div>
          <div><dt>${esc(t(lang, "fact_season"))}</dt><dd>${esc(L(lang, e.months, e.monthsAr))}</dd></div>
          <div><dt>${esc(t(lang, "fact_price"))}</dt><dd>${aed(e.price)} ${esc(t(lang, "per_person"))} · ${esc(lang === "ar" ? "للتوضيح فقط" : "illustrative only")}</dd></div>
        </dl>
      </div>
      <aside class="detail-aside">
        <div class="host-card">
          <p class="side-title">${esc(t(lang, "host_heading"))}</p>
          <div class="person">
            ${avatar(hostName, g.image, hostAlt)}
            <div>
              <b>${esc(hostName)}</b>
              <span>${esc(t(lang, "sample_profile"))}</span>
            </div>
          </div>
          <p class="tiny">${esc(t(lang, "profile_caption"))}</p>
          <p>${esc(L(lang, g.bio, g.bioAr))}</p>
        </div>
        ${
          LIVE
            ? liveBookingForm(lang, e, g, error)
            : `<div class="proto-panel">
                <h2>${esc(t(lang, "disabled_title"))}</h2>
                <p>${esc(t(lang, "disabled_body"))}</p>
              </div>`
        }
        <p class="back-link"><a class="text-link" href="/experiences?lang=${lang}">${esc(t(lang, "detail_back_experiences"))}</a></p>
      </aside>
    </div>
  </article>
</main>`;
}

export function market(lang: Lang) {
  return `<main id="main">
  <div class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "goods_page_kicker"))}</p>
      <h1>${esc(t(lang, "goods_page_title"))}</h1>
      <p class="lede">${esc(t(lang, "goods_page_sub"))}</p>
    </header>
    <div class="cards">${products.map((p) => productCard(lang, p)).join("")}</div>
    <p class="inline-note">${esc(t(lang, "listings_note"))}</p>
  </div>
</main>`;
}

function liveOrderForm(lang: Lang, p: Product, error?: string): string {
  return `<form class="stack-form" method="post" action="/order" data-price="${p.price}" data-label="${esc(t(lang, "confirm"))}">
    <h2>${esc(t(lang, "live_form_title"))}</h2>
    ${error ? `<p class="form-error" role="alert">${esc(error)}</p>` : ""}
    <input type="hidden" name="productId" value="${esc(p.id)}">
    <input type="hidden" name="lang" value="${lang}">
    <label for="buyer">${esc(t(lang, "form_name"))}</label>
    <input id="buyer" name="buyer" required maxlength="120" autocomplete="name">
    <div class="row">
      <div>
        <label for="email">${esc(t(lang, "form_email"))}</label>
        <input id="email" name="email" type="email" required maxlength="200" autocomplete="email">
      </div>
      <div>
        <label for="qty">${esc(t(lang, "form_qty"))}</label>
        <input id="qty" name="qty" type="number" min="1" max="20" value="1" required>
      </div>
    </div>
    <label for="address">${esc(t(lang, "form_address"))}</label>
    <textarea id="address" name="address" rows="2" maxlength="300" required></textarea>
    <button class="btn clay" type="submit">${esc(t(lang, "confirm"))} · ${aed(p.price)}</button>
    <p class="note">${esc(t(lang, "live_order_note"))}</p>
  </form>
  <script>${totalScript}</script>`;
}

export function productDetail(lang: Lang, p: Product, s: Seller, error?: string) {
  const name = L(lang, p.name, p.nameAr);
  const town = townName(lang, s.town);
  const kind = L(lang, s.kind, s.kindAr);
  const alt = L(lang, p.imageAlt ?? name, p.imageAltAr ?? name);
  const sellerName = L(lang, s.name, s.nameAr);
  const sellerAlt = L(lang, s.imageAlt ?? sellerName, s.imageAltAr ?? sellerName);
  return `<main id="main" class="wrap detail-wrap">
  <nav class="crumbs" aria-label="${esc(t(lang, "detail_back_goods"))}">
    <a href="/market?lang=${lang}">${esc(t(lang, "detail_back_goods"))}</a>
    <span class="crumb-sep" aria-hidden="true">/</span>
    <span>${esc(town)}</span>
  </nav>
  <article class="detail">
    <header class="detail-head">
      <p class="kicker">${esc(t(lang, "kicker_goods_detail"))} · ${esc(t(lang, "sample_tag"))}</p>
      <h1>${esc(name)}</h1>
      <p class="detail-meta">${esc(town)} · ${esc(kind)} · ${aed(p.price)} ${esc(t(lang, "per_unit"))} ${esc(L(lang, p.unit, p.unitAr))}</p>
    </header>
    <figure class="detail-figure">
      ${p.image ? `<img class="detail-img" src="${esc(p.image)}" alt="${esc(alt)}" width="900" height="600">` : ""}
      ${imgCaption(lang)}
    </figure>
    <div class="detail-grid">
      <div class="detail-main">
        <p class="detail-lede">${esc(L(lang, p.detail, p.detailAr))}</p>
        <h2>${esc(t(lang, "detail_goods_heading"))}</h2>
        <p>${esc(t(lang, "detail_sample_note"))}</p>
        <dl class="facts-list">
          <div><dt>${esc(t(lang, "fact_seller"))}</dt><dd>${esc(sellerName)} · ${esc(kind)} · ${esc(town)}</dd></div>
          <div><dt>${esc(t(lang, "fact_unit"))}</dt><dd>${esc(t(lang, "per_unit"))} ${esc(L(lang, p.unit, p.unitAr))}</dd></div>
          <div><dt>${esc(t(lang, "fact_season"))}</dt><dd>${esc(L(lang, p.season, p.seasonAr))}</dd></div>
          <div><dt>${esc(t(lang, "fact_price"))}</dt><dd>${aed(p.price)} ${esc(t(lang, "per_unit"))} ${esc(L(lang, p.unit, p.unitAr))}</dd></div>
        </dl>
      </div>
      <aside class="detail-aside">
        <div class="host-card">
          <p class="side-title">${esc(t(lang, "fact_seller"))}</p>
          <div class="person">
            ${avatar(sellerName, s.image, sellerAlt)}
            <div>
              <b>${esc(sellerName)}</b>
              <span>${esc(t(lang, "sample_profile"))}</span>
            </div>
          </div>
          <p class="tiny">${esc(t(lang, "profile_caption"))}</p>
          <p>${esc(L(lang, s.story, s.storyAr))}</p>
        </div>
        ${
          LIVE
            ? liveOrderForm(lang, p, error)
            : `<div class="proto-panel">
                <h2>${esc(t(lang, "disabled_title"))}</h2>
                <p>${esc(t(lang, "disabled_body"))}</p>
              </div>`
        }
        <p class="back-link"><a class="text-link" href="/market?lang=${lang}">${esc(t(lang, "detail_back_goods"))}</a></p>
      </aside>
    </div>
  </article>
</main>`;
}

export function approach(lang: Lang) {
  return `<main id="main">
  <div class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "approach_kicker"))}</p>
      <h1>${esc(t(lang, "approach_title"))}</h1>
      <p class="lede">${esc(t(lang, "approach_lede"))}</p>
    </header>
    <figure class="approach-figure">
      <img src="/img/approach.jpg" alt="${esc(t(lang, "approach_alt"))}" width="1200" height="675" loading="lazy">
      ${imgCaption(lang)}
    </figure>
  </div>
  <section class="band band-alt">
    <div class="wrap approach-grid">
      <div>
        <h2>${esc(t(lang, "problem_title"))}</h2>
        <p>${esc(t(lang, "problem_body"))}</p>
      </div>
      <div>
        <h2>${esc(t(lang, "benefit_title"))}</h2>
        <ul class="benefit-list">
          <li>${esc(t(lang, "benefit_1"))}</li>
          <li>${esc(t(lang, "benefit_2"))}</li>
          <li>${esc(t(lang, "benefit_3"))}</li>
        </ul>
        <p class="inline-note">${esc(t(lang, "benefit_note"))}</p>
      </div>
    </div>
  </section>
  <section class="band">
    <div class="wrap approach-grid">
      <div>
        <h2>${esc(t(lang, "open_title"))}</h2>
        <ul class="open-list">
          <li>${esc(t(lang, "open_1"))}</li>
          <li>${esc(t(lang, "open_2"))}</li>
          <li>${esc(t(lang, "open_3"))}</li>
        </ul>
      </div>
      <div class="callout">
        <h2>${esc(t(lang, "phantom_title"))}</h2>
        <p>${esc(t(lang, "phantom_body"))}</p>
      </div>
    </div>
  </section>
  <section class="band band-tint">
    <div class="wrap actions actions-center">
      <a class="btn" href="/experiences?lang=${lang}">${esc(t(lang, "cta_experiences"))}</a>
      <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "cta_goods"))}</a>
    </div>
  </section>
</main>`;
}

export function mapPage(lang: Lang) {
  const mirfaExp = experiences.filter((e) => guides.find((g) => g.id === e.guideId)?.town === "Al Mirfa").length;
  const mirfaSellers = sellers.filter((s) => s.town === "Al Mirfa").length;
  const ghayathiExp = experiences.filter((e) => guides.find((g) => g.id === e.guideId)?.town === "Ghayathi").length;
  const ghayathiSellers = sellers.filter((s) => s.town === "Ghayathi").length;
  const contextTowns = ["Ruwais", "Madinat Zayed", "Liwa", "Al Sila", "Dalma"];
  const countLabel = (n: number, key: string, oneKey: string) => `${n} ${t(lang, n === 1 ? oneKey : key)}`;
  return `<main id="main">
  <div class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "map_kicker"))}</p>
      <h1>${esc(t(lang, "map_title"))}</h1>
      <p class="lede">${esc(t(lang, "map_lede"))}</p>
    </header>
    <figure class="map-figure">
      <div class="map-frame">
        <svg class="map-svg" viewBox="0 0 900 560" role="img" aria-labelledby="map-title map-desc">
          <title id="map-title">${esc(t(lang, "map_title"))}</title>
          <desc id="map-desc">${esc(t(lang, "map_alt"))}</desc>
          <image href="/img/map-dhafra.jpg" x="0" y="0" width="900" height="560" preserveAspectRatio="xMidYMid slice"/>
          <path class="map-road" d="M162 218 C 250 212, 360 205, 449 211 C 530 216, 600 214, 662 218 C 730 224, 800 240, 860 262"/>
          <path class="map-road" d="M449 211 C 455 235, 465 255, 473 271 C 490 330, 530 390, 610 430 C 670 452, 730 450, 772 442"/>
          <path class="map-road" d="M473 271 C 550 282, 640 300, 721 315"/>
          <path class="map-road" d="M721 315 C 705 285, 680 245, 662 218"/>
          <path class="map-road" d="M721 315 C 740 360, 758 405, 772 442"/>
          <text class="map-gulf" x="160" y="78" text-anchor="middle">${esc(t(lang, "map_gulf"))}</text>
          <circle class="map-marker-context" cx="331" cy="109" r="6"/>
          <text class="map-label-context" x="331" y="141" text-anchor="middle">${esc(townName(lang, "Dalma"))}</text>
          <circle class="map-marker-context" cx="162" cy="218" r="6"/>
          <text class="map-label-context" x="162" y="246" text-anchor="middle">${esc(townName(lang, "Al Sila"))}</text>
          <circle class="map-marker-context" cx="449" cy="211" r="6"/>
          <text class="map-label-context" x="449" y="193" text-anchor="middle">${esc(townName(lang, "Ruwais"))}</text>
          <a class="map-link" href="/experiences?town=Ghayathi&amp;lang=${lang}" aria-label="${esc(t(lang, "map_open_ghayathi"))}">
            <title>${esc(t(lang, "map_open_ghayathi"))}</title>
            <circle class="map-hit" cx="473" cy="271" r="36"/>
            <circle class="map-marker-active" cx="473" cy="271" r="9"/>
            <text class="map-label" x="473" y="300" text-anchor="middle">${esc(townName(lang, "Ghayathi"))}</text>
            <text class="map-sub" x="473" y="317" text-anchor="middle">${esc(t(lang, "map_has_listings"))}</text>
          </a>
          <a class="map-link" href="/experiences?town=Al+Mirfa&amp;lang=${lang}" aria-label="${esc(t(lang, "map_open_mirfa"))}">
            <title>${esc(t(lang, "map_open_mirfa"))}</title>
            <circle class="map-hit" cx="662" cy="218" r="36"/>
            <circle class="map-marker-active" cx="662" cy="218" r="9"/>
            <text class="map-label" x="662" y="246" text-anchor="middle">${esc(townName(lang, "Al Mirfa"))}</text>
            <text class="map-sub" x="662" y="263" text-anchor="middle">${esc(t(lang, "map_has_listings"))}</text>
          </a>
          <circle class="map-marker-context" cx="721" cy="315" r="6"/>
          <text class="map-label-context" x="721" y="343" text-anchor="middle">${esc(townName(lang, "Madinat Zayed"))}</text>
          <circle class="map-marker-context" cx="772" cy="442" r="6"/>
          <text class="map-label-context" x="772" y="470" text-anchor="middle">${esc(townName(lang, "Liwa"))}</text>
        </svg>
      </div>
      <figcaption class="img-cap">${esc(t(lang, "map_caption"))}</figcaption>
      <ul class="map-legend">
        <li><span class="legend-dot legend-dot-active" aria-hidden="true"></span>${esc(t(lang, "map_legend_active"))}</li>
        <li><span class="legend-dot" aria-hidden="true"></span>${esc(t(lang, "map_legend_context"))}</li>
        <li><span class="legend-road" aria-hidden="true"></span>${esc(t(lang, "map_legend_road"))}</li>
      </ul>
    </figure>
  </div>
  <section class="band band-alt" aria-labelledby="map-places-title">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="kicker">${esc(t(lang, "map_kicker"))}</p>
          <h2 id="map-places-title">${esc(t(lang, "map_places_title"))}</h2>
          <p class="sub">${esc(t(lang, "map_places_sub"))}</p>
        </div>
      </div>
      <div class="place-grid">
        <article class="place-card">
          <p class="card-kicker">${esc(countLabel(mirfaExp, "map_counts_exp", "map_counts_exp_one"))} · ${esc(countLabel(mirfaSellers, "map_counts_sellers", "map_counts_sellers_one"))}</p>
          <h3>${esc(townName(lang, "Al Mirfa"))}</h3>
          <p>${esc(t(lang, "map_mirfa_body"))}</p>
          <div class="place-links">
            <a class="text-link" href="/experiences?town=Al+Mirfa&amp;lang=${lang}">${esc(t(lang, "map_link_mirfa"))} <span aria-hidden="true">→</span></a>
            <a class="text-link" href="/market?lang=${lang}">${esc(t(lang, "map_link_goods"))} <span aria-hidden="true">→</span></a>
          </div>
        </article>
        <article class="place-card">
          <p class="card-kicker">${esc(countLabel(ghayathiExp, "map_counts_exp", "map_counts_exp_one"))} · ${esc(countLabel(ghayathiSellers, "map_counts_sellers", "map_counts_sellers_one"))}</p>
          <h3>${esc(townName(lang, "Ghayathi"))}</h3>
          <p>${esc(t(lang, "map_ghayathi_body"))}</p>
          <div class="place-links">
            <a class="text-link" href="/experiences?town=Ghayathi&amp;lang=${lang}">${esc(t(lang, "map_link_ghayathi"))} <span aria-hidden="true">→</span></a>
          </div>
        </article>
      </div>
      <div class="context-places">
        <h3>${esc(t(lang, "map_context_title"))}</h3>
        <ul class="context-grid">
          ${contextTowns
            .map(
              (tw) =>
                `<li><span class="ctx-dot" aria-hidden="true"></span><div><b>${esc(townName(lang, tw))}</b><span>${esc(t(lang, "map_context_body"))}</span></div></li>`
            )
            .join("")}
        </ul>
      </div>
    </div>
  </section>
</main>`;
}

export function notAction(lang: Lang) {
  return `<main id="main" class="wrap detail-wrap narrow">
  <div class="proto-panel">
    <h1>${esc(t(lang, "proto_only_title"))}</h1>
    <p>${esc(t(lang, "proto_only_body"))}</p>
    <div class="actions">
      <a class="btn" href="/?lang=${lang}">${esc(t(lang, "back_home"))}</a>
      <a class="btn ghost" href="/experiences?lang=${lang}">${esc(t(lang, "nav_experiences"))}</a>
    </div>
  </div>
</main>`;
}
