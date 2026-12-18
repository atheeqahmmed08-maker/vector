import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, Guide, Product, Seller } from "./content";
import { experiences, products } from "./content";
import type { Booking, Order } from "./db";
import { aed, esc, avatar, L } from "./html";
import { LIVE } from "./config";

export function bookingReceipt(lang: Lang, b: Booking, e: Experience, g: Guide) {
  const title = L(lang, e.title, e.titleAr);
  const place = L(lang, e.place, e.placeAr);
  const host = L(lang, g.name, g.nameAr);
  const hostAlt = L(lang, g.imageAlt ?? host, g.imageAltAr ?? host);
  return `<main id="main" class="wrap detail-wrap narrow">
    <p class="kicker">${esc(b.ref)}</p>
    <h1>${esc(t(lang, LIVE ? "receipt_booked" : "receipt_booked_test"))}</h1>
    <div class="receipt">
      <p><b>${esc(title)}</b><br>
      ${esc(b.trip_date)} · ${b.people} ${esc(t(lang, "form_people"))}<br>
      ${esc(place)}</p>
      <p>${esc(t(lang, "receipt_ref"))}: <span class="ref">${esc(b.ref)}</span></p>
      <div class="person">
        ${avatar(host, g.image, hostAlt)}
        <div><b>${esc(host)}</b><span>${esc(t(lang, "sample_profile"))}</span></div>
      </div>
      <p class="note">${esc(LIVE ? t(lang, "receipt_keep") : t(lang, "test_record_note"))}</p>
    </div>
    <div class="actions">
      <a class="btn ghost" href="/experiences?lang=${lang}">${esc(t(lang, "receipt_experiences"))}</a>
      <a class="btn ghost" href="/?lang=${lang}">${esc(t(lang, "receipt_back"))}</a>
    </div>
  </main>`;
}

export function orderReceipt(lang: Lang, o: Order, p: Product, s: Seller) {
  const name = L(lang, p.name, p.nameAr);
  const seller = L(lang, s.name, s.nameAr);
  const town = L(lang, s.town, s.townAr);
  return `<main id="main" class="wrap detail-wrap narrow">
    <p class="kicker">${esc(o.ref)}</p>
    <h1>${esc(t(lang, LIVE ? "receipt_ordered" : "receipt_ordered_test"))}</h1>
    <div class="receipt">
      <p><b>${esc(name)}</b> × ${o.qty}<br>
      ${esc(seller)} · ${esc(town)}</p>
      <p>${esc(t(lang, "receipt_ref"))}: <span class="ref">${esc(o.ref)}</span></p>
      <p class="note">${esc(LIVE ? t(lang, "receipt_keep") : t(lang, "test_record_note"))}</p>
    </div>
    <div class="actions">
      <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "receipt_goods"))}</a>
      <a class="btn ghost" href="/?lang=${lang}">${esc(t(lang, "receipt_back"))}</a>
    </div>
  </main>`;
}

export function guideDashboard(lang: Lang, g: Guide, rows: Booking[]) {
  const total = rows.reduce((s, r) => s + r.amount, 0);
  const guests = rows.reduce((s, r) => s + r.people, 0);
  const name = L(lang, g.name, g.nameAr);
  return `<main id="main" class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "dash_share"))} · ${esc(t(lang, "sample_profile"))}</p>
      <h1>${esc(name)}</h1>
    </header>
    <div class="stats">
      <div><b>${rows.length}</b><span>${esc(t(lang, "dash_bookings"))}</span></div>
      <div><b>${guests}</b><span>${esc(t(lang, "dash_guests"))}</span></div>
      <div><b>${total}</b><span>AED · ${esc(t(lang, "dash_earned"))}</span></div>
    </div>
    <p class="demo-note">${esc(t(lang, "dash_test_note"))}</p>
    <section>
      <h2>${esc(t(lang, "dash_bookings"))}</h2>
      ${rows.length === 0 ? `<p class="empty">${esc(t(lang, "dash_none"))}</p>` : `<div class="table-wrap"><table>
        <thead><tr><th>${esc(t(lang, "form_date"))}</th><th>${esc(t(lang, "form_name"))}</th><th>${esc(t(lang, "form_people"))}</th><th>AED</th></tr></thead>
        <tbody>${rows
          .map((b) => {
            const e = experiences.find((x) => x.id === b.experience_id);
            return `<tr><td>${esc(b.trip_date)}<br><span class="badge wait">${esc(e ? L(lang, e.title, e.titleAr) : b.experience_id)}</span></td><td>${esc(b.visitor)}<br><span class="table-sub">${esc(b.email)}</span></td><td>${b.people}</td><td>${b.amount}</td></tr>`;
          })
          .join("")}</tbody>
      </table></div>`}
    </section>
  </main>`;
}

export function sellerDashboard(lang: Lang, s: Seller, rows: Order[]) {
  const total = rows.reduce((sum, r) => sum + r.amount, 0);
  const outside = new Set(rows.map((r) => r.address.trim().toLowerCase())).size;
  const name = L(lang, s.name, s.nameAr);
  return `<main id="main" class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(t(lang, "dash_share"))} · ${esc(t(lang, "sample_profile"))}</p>
      <h1>${esc(name)}</h1>
    </header>
    <div class="stats">
      <div><b>${rows.length}</b><span>${esc(t(lang, "dash_orders"))}</span></div>
      <div><b>${outside}</b><span>${esc(t(lang, "form_address"))}</span></div>
      <div><b>${total}</b><span>AED · ${esc(t(lang, "dash_earned"))}</span></div>
    </div>
    <p class="demo-note">${esc(t(lang, "dash_test_note"))}</p>
    <div class="actions" style="margin-bottom:1rem">
      <a class="btn" href="/seller/${esc(s.id)}/card?lang=${lang}">${esc(t(lang, "seller_card_title"))}</a>
    </div>
    <section>
      <h2>${esc(t(lang, "dash_orders"))}</h2>
      ${rows.length === 0 ? `<p class="empty">${esc(t(lang, "dash_seller_none"))}</p>` : `<div class="table-wrap"><table>
        <thead><tr><th>${esc(t(lang, "form_qty"))}</th><th>${esc(t(lang, "form_name"))}</th><th>${esc(t(lang, "form_address"))}</th><th>AED</th></tr></thead>
        <tbody>${rows
          .map((o) => {
            const p = products.find((x) => x.id === o.product_id);
            return `<tr><td>${o.qty}× <span class="badge wait">${esc(p ? L(lang, p.name, p.nameAr) : o.product_id)}</span></td><td>${esc(o.buyer)}<br><span class="table-sub">${esc(o.email)}</span></td><td>${esc(o.address)}</td><td>${o.amount}</td></tr>`;
          })
          .join("")}</tbody>
      </table></div>`}
    </section>
  </main>`;
}

export function notFound(lang: Lang) {
  return `<main id="main" class="wrap detail-wrap narrow">
    <div class="page-head">
      <h1>${esc(t(lang, "not_found"))}</h1>
      <p class="lede">${esc(t(lang, "not_found_body"))}</p>
    </div>
    <div class="actions"><a class="btn" href="/?lang=${lang}">${esc(t(lang, "back_home"))}</a></div>
  </main>`;
}

export function sellerCard(lang: Lang, s: Seller, qrDataUrl: string) {
  const name = L(lang, s.name, s.nameAr);
  const kind = L(lang, s.kind, s.kindAr);
  const town = L(lang, s.town, s.townAr);
  const story = L(lang, s.story, s.storyAr);
  const alt = L(lang, s.imageAlt ?? name, s.imageAltAr ?? name);
  const profileUrl = `/seller/${s.id}`;
  return `<main id="main" class="wrap detail-wrap narrow">
  <header class="page-head">
    <p class="kicker">${esc(t(lang, "seller_card_title"))}</p>
    <h1>${esc(name)}</h1>
  </header>
  <div class="seller-id-card">
    <div class="seller-id-card-header">
      <div class="seller-id-card-photo">
        ${avatar(name, s.image, alt)}
      </div>
      <div class="seller-id-card-info">
        <h2>${esc(name)}</h2>
        <p class="seller-id-card-meta">${esc(kind)} · ${esc(town)}</p>
      </div>
    </div>
    <div class="seller-id-card-body">
      <p class="seller-id-card-story">${esc(story)}</p>
    </div>
    <div class="seller-id-card-qr">
      <p class="seller-id-card-qr-label">${esc(t(lang, "seller_card_qr_label"))}</p>
      <img src="${esc(qrDataUrl)}" alt="QR code for ${esc(name)}" width="200" height="200" class="seller-id-card-qr-img">
      <p class="seller-id-card-qr-url">${esc(profileUrl)}</p>
    </div>
  </div>
  <div class="actions">
    <button class="btn" type="button" onclick="navigator.clipboard.writeText('${esc(profileUrl)}').then(function(){this.textContent='${esc(t(lang, "seller_card_copied"))}';}.bind(this))">${esc(t(lang, "seller_card_share"))}</button>
    <a class="btn ghost" href="/seller/${esc(s.id)}?lang=${lang}">${esc(t(lang, "dash_share"))}</a>
  </div>
</main>`;
}
