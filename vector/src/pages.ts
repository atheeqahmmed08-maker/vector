import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, Guide, Product, Seller } from "./content";
import { experiences, guides, products, sellers } from "./content";
import { aed, esc, initials, L, experienceCard, productCard, totalScript } from "./html";

export function home(lang: Lang, stats: { toGuides: number; toSellers: number }) {
  const kept = stats.toGuides + stats.toSellers;
  return `
<main class="wrap">
  <div class="hero">
    <p class="kicker">${esc(t(lang, "hero_kicker"))}</p>
    <h1>${esc(t(lang, "hero_title"))}</h1>
    <p class="lede">${esc(t(lang, "hero_lede"))}</p>
    <div class="actions">
      <a class="btn" href="/experiences?lang=${lang}">${esc(t(lang, "cta_book"))}</a>
      <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "cta_buy"))}</a>
    </div>
    <div class="stats">
      <div><b>${guides.length}</b><span>${esc(t(lang, "stat_guides"))}</span></div>
      <div><b>${sellers.length}</b><span>${esc(t(lang, "stat_sellers"))}</span></div>
      <div><b>${kept.toLocaleString("en-US")}</b><span>${esc(t(lang, "stat_kept"))}</span></div>
    </div>
  </div>

  <section>
    <h2>${esc(t(lang, "how_title"))}</h2>
    <p class="sub">${esc(t(lang, "how_sub"))}</p>
    <ol class="steps">
      <li><span>${esc(t(lang, "how_1"))}</span></li>
      <li><span>${esc(t(lang, "how_2"))}</span></li>
      <li><span>${esc(t(lang, "how_3"))}</span></li>
    </ol>
  </section>

  <section>
    <h2>${esc(t(lang, "guides_title"))}</h2>
    <p class="sub">${esc(t(lang, "guides_sub"))}</p>
    <div class="cards">${experiences.map((e) => experienceCard(lang, e)).join("")}</div>
  </section>

  <section>
    <h2>${esc(t(lang, "market_title"))}</h2>
    <p class="sub">${esc(t(lang, "market_sub"))}</p>
    <div class="cards">${products.slice(0, 3).map((p) => productCard(lang, p)).join("")}</div>
    <p style="margin-top:14px"><a href="/market?lang=${lang}">${esc(t(lang, "view_all"))} →</a></p>
  </section>

  <section>
    <h2>${esc(t(lang, "after_title"))}</h2>
    <p class="sub">${esc(t(lang, "after_body"))}</p>
  </section>
</main>`;
}

export function experienceList(lang: Lang) {
  return `<main class="wrap">
    <div class="hero"><h1>${esc(t(lang, "cta_book"))}</h1><p class="lede">${esc(t(lang, "guides_sub"))}</p></div>
    <div class="cards">${experiences.map((e) => experienceCard(lang, e)).join("")}</div>
  </main>`;
}

export function experienceDetail(lang: Lang, e: Experience, g: Guide) {
  const today = new Date();
  const min = new Date(today.getTime() + 3 * 864e5).toISOString().slice(0, 10);
  return `<div class="detail-hero ${e.accent}">
    <div class="wrap">
      <p class="kicker" style="color:#f0d9b8;margin-bottom:6px">${esc(L(lang, g.town, g.townAr))}</p>
      <h1>${esc(L(lang, e.title, e.titleAr))}</h1>
      <p>${aed(e.price)} · ${e.minutes} ${esc(t(lang, "minutes"))} · ${esc(t(lang, "max_group"))} ${e.groupMax}</p>
    </div>
  </div>
  <main class="wrap">
    <div class="person">
      <div class="avatar">${esc(initials(L(lang, g.name, g.nameAr)))}</div>
      <div>
        <b>${esc(L(lang, g.name, g.nameAr))}</b>
        <span>${esc(t(lang, "guide_word"))} · ${esc(L(lang, g.school, g.schoolAr))}</span>
      </div>
    </div>

    <p>${esc(L(lang, e.story, e.storyAr))}</p>
    <p style="color:var(--muted)">${esc(L(lang, g.bio, g.bioAr))}</p>

    <div class="facts">
      <div><span>${esc(t(lang, "meets"))}</span><b>${esc(L(lang, e.place, e.placeAr))}</b></div>
      <div><span>${esc(t(lang, "season"))}</span><b>${esc(L(lang, e.months, e.monthsAr))}</b></div>
    </div>

    <form method="post" action="/book" data-price="${e.price}" data-label="${esc(t(lang, "confirm"))}">
      <h3>${esc(t(lang, "book_this"))}</h3>
      <input type="hidden" name="experienceId" value="${esc(e.id)}">
      <input type="hidden" name="lang" value="${lang}">
      <label for="visitor">${esc(t(lang, "form_name"))}</label>
      <input id="visitor" name="visitor" required autocomplete="name">
      <div class="row">
        <div>
          <label for="email">${esc(t(lang, "form_email"))}</label>
          <input id="email" name="email" type="email" required autocomplete="email">
        </div>
        <div>
          <label for="phone">${esc(t(lang, "form_phone"))}</label>
          <input id="phone" name="phone" type="tel" autocomplete="tel">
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
      <textarea id="note" name="note" rows="2"></textarea>
      <button class="btn clay" type="submit">${esc(t(lang, "confirm"))} · ${aed(e.price)} ${esc(t(lang, "per_person"))}</button>
      <p class="note">${esc(t(lang, "pay_note"))}</p>
    </form>
    <script>${totalScript}</script>
    <p style="margin-top:18px"><a href="/experiences?lang=${lang}">← ${esc(t(lang, "nav_book"))}</a></p>
  </main>`;
}

export function market(lang: Lang) {
  return `<main class="wrap">
    <div class="hero"><h1>${esc(t(lang, "market_title"))}</h1><p class="lede">${esc(t(lang, "market_sub"))}</p></div>
    <div class="cards">${products.map((p) => productCard(lang, p)).join("")}</div>
  </main>`;
}

export function productDetail(lang: Lang, p: Product, s: Seller) {
  return `<div class="detail-hero sand">
    <div class="wrap">
      <p class="kicker" style="color:#f0d9b8;margin-bottom:6px">${esc(L(lang, s.kind, s.kindAr))} · ${esc(L(lang, s.town, s.townAr))}</p>
      <h1>${esc(L(lang, p.name, p.nameAr))}</h1>
      <p>${aed(p.price)} / ${esc(L(lang, p.unit, p.unitAr))} · ${esc(L(lang, p.season, p.seasonAr))}</p>
    </div>
  </div>
  <main class="wrap">
    <div class="person">
      <div class="avatar">${esc(initials(L(lang, s.name, s.nameAr)))}</div>
      <div>
        <b>${esc(L(lang, s.name, s.nameAr))}</b>
        <span>${esc(L(lang, s.story, s.storyAr))}</span>
      </div>
    </div>
    <p>${esc(L(lang, p.detail, p.detailAr))}</p>
    <form method="post" action="/order" data-price="${p.price}" data-label="${esc(t(lang, "confirm"))}">
      <h3>${esc(t(lang, "nav_market"))}</h3>
      <input type="hidden" name="productId" value="${esc(p.id)}">
      <input type="hidden" name="lang" value="${lang}">
      <label for="buyer">${esc(t(lang, "form_name"))}</label>
      <input id="buyer" name="buyer" required autocomplete="name">
      <div class="row">
        <div>
          <label for="email">${esc(t(lang, "form_email"))}</label>
          <input id="email" name="email" type="email" required autocomplete="email">
        </div>
        <div>
          <label for="qty">${esc(t(lang, "form_qty"))}</label>
          <input id="qty" name="qty" type="number" min="1" max="20" value="1" required>
        </div>
      </div>
      <label for="address">${esc(t(lang, "form_address"))}</label>
      <textarea id="address" name="address" rows="2" required></textarea>
      <button class="btn clay" type="submit">${esc(t(lang, "confirm"))} · ${aed(p.price)}</button>
      <p class="note">${esc(t(lang, "order_note"))}</p>
    </form>
    <script>${totalScript}</script>
    <p style="margin-top:18px"><a href="/market?lang=${lang}">← ${esc(t(lang, "nav_market"))}</a></p>
  </main>`;
}
