import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, Guide, Product, Seller } from "./content";
import { experiences, products } from "./content";
import type { Booking, Order } from "./db";
import { aed, esc, initials, L } from "./html";

export function bookingReceipt(lang: Lang, b: Booking, e: Experience, g: Guide) {
  return `<main class="wrap">
    <div class="hero"><p class="kicker">${esc(b.ref)}</p><h1>${esc(t(lang, "receipt_booked"))}</h1></div>
    <div class="receipt">
      <p><b>${esc(L(lang, e.title, e.titleAr))}</b><br>
      ${esc(b.trip_date)} · ${b.people} ${esc(t(lang, "form_people"))}<br>
      ${esc(L(lang, e.place, e.placeAr))}</p>
      <p>${esc(t(lang, "form_name"))}: <b>${esc(b.visitor)}</b><br>
      ${esc(b.email)}${b.note ? `<br><span style="color:var(--muted)">${esc(b.note)}</span>` : ""}</p>
      <p>${esc(t(lang, "receipt_ref"))}: <span class="ref">${esc(b.ref)}</span></p>
      <div class="person">
        <div class="avatar">${esc(initials(L(lang, g.name, g.nameAr)))}</div>
        <div><b>${esc(L(lang, g.name, g.nameAr))}</b><span>${esc(t(lang, "receipt_guide"))}</span></div>
      </div>
      <div class="split">
        <div class="bar"><i style="width:100%"></i></div>
        <div class="legend"><span>${aed(b.amount)} ${esc(t(lang, "receipt_guide"))}</span><span>${esc(t(lang, "receipt_platform"))}: 0</span></div>
      </div>
      <p>${esc(t(lang, "receipt_where"))}: <b>${aed(b.amount)}</b> ${esc(t(lang, "receipt_guide"))}.</p>
      <a class="btn" href="tel:${esc(g.phone)}">${esc(t(lang, "receipt_call"))}</a>
      <p class="note">${esc(t(lang, "receipt_keep"))}</p>
    </div>
    <div class="actions" style="margin-top:18px">
      <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "receipt_orders"))}</a>
      <a class="btn ghost" href="/?lang=${lang}">${esc(t(lang, "receipt_back"))}</a>
    </div>
  </main>`;
}

export function orderReceipt(lang: Lang, o: Order, p: Product, s: Seller) {
  return `<main class="wrap">
    <div class="hero"><p class="kicker">${esc(o.ref)}</p><h1>${esc(t(lang, "receipt_ordered"))}</h1></div>
    <div class="receipt">
      <p><b>${esc(L(lang, p.name, p.nameAr))}</b> × ${o.qty}<br>
      ${esc(L(lang, s.name, s.nameAr))} · ${esc(L(lang, s.town, s.townAr))}</p>
      <p>${esc(t(lang, "receipt_ref"))}: <span class="ref">${esc(o.ref)}</span></p>
      <div class="split">
        <div class="bar"><i style="width:100%"></i></div>
        <div class="legend"><span>${aed(o.amount)} → ${esc(L(lang, s.name, s.nameAr))}</span><span>${esc(t(lang, "receipt_platform"))}: 0</span></div>
      </div>
      <p class="note">${esc(t(lang, "order_note"))}</p>
    </div>
    <div class="actions" style="margin-top:18px">
      <a class="btn ghost" href="/market?lang=${lang}">${esc(t(lang, "nav_market"))}</a>
      <a class="btn ghost" href="/?lang=${lang}">${esc(t(lang, "receipt_back"))}</a>
    </div>
  </main>`;
}

export function guideDashboard(lang: Lang, g: Guide, rows: Booking[]) {
  const earned = rows.reduce((s, r) => s + r.amount, 0);
  const guests = rows.reduce((s, r) => s + r.people, 0);
  return `<main class="wrap">
    <div class="hero">
      <p class="kicker">${esc(t(lang, "dash_share"))}</p>
      <h1>${esc(L(lang, g.name, g.nameAr))}</h1>
      <p class="lede">${esc(L(lang, g.school, g.schoolAr))} · ${esc(L(lang, g.town, g.townAr))}</p>
      <div class="stats">
        <div><b>${rows.length}</b><span>${esc(t(lang, "dash_bookings"))}</span></div>
        <div><b>${guests}</b><span>${esc(t(lang, "dash_guests"))}</span></div>
        <div><b>${earned}</b><span>AED ${esc(t(lang, "dash_earned"))}</span></div>
      </div>
    </div>
    <section>
      <h2>${esc(t(lang, "dash_bookings"))}</h2>
      ${rows.length === 0 ? `<p class="empty">${esc(t(lang, "dash_none"))}</p>` : `<table>
        <thead><tr><th>${esc(t(lang, "form_date"))}</th><th>${esc(t(lang, "form_name"))}</th><th>${esc(t(lang, "form_people"))}</th><th>AED</th></tr></thead>
        <tbody>${rows
          .map((b) => {
            const e = experiences.find((x) => x.id === b.experience_id);
            return `<tr><td>${esc(b.trip_date)}<br><span class="badge wait">${esc(e ? L(lang, e.title, e.titleAr) : b.experience_id)}</span></td><td>${esc(b.visitor)}<br><span style="color:var(--muted);font-size:12px">${esc(b.email)}</span></td><td>${b.people}</td><td>${b.amount}</td></tr>`;
          })
          .join("")}</tbody>
      </table>`}
    </section>
  </main>`;
}

export function sellerDashboard(lang: Lang, s: Seller, rows: Order[]) {
  const earned = rows.reduce((sum, r) => sum + r.amount, 0);
  const outside = new Set(rows.map((r) => r.address.trim().toLowerCase())).size;
  return `<main class="wrap">
    <div class="hero">
      <p class="kicker">${esc(L(lang, s.kind, s.kindAr))} · ${esc(L(lang, s.town, s.townAr))}</p>
      <h1>${esc(L(lang, s.name, s.nameAr))}</h1>
      <p class="lede">${esc(L(lang, s.story, s.storyAr))}</p>
      <div class="stats">
        <div><b>${rows.length}</b><span>${esc(t(lang, "dash_bookings"))}</span></div>
        <div><b>${outside}</b><span>${esc(t(lang, "form_address"))}</span></div>
        <div><b>${earned}</b><span>AED ${esc(t(lang, "dash_earned"))}</span></div>
      </div>
    </div>
    <section>
      <h2>${esc(t(lang, "dash_orders"))}</h2>
      ${rows.length === 0 ? `<p class="empty">${esc(t(lang, "dash_seller_none"))}</p>` : `<table>
        <thead><tr><th>${esc(t(lang, "form_qty"))}</th><th>${esc(t(lang, "form_name"))}</th><th>${esc(t(lang, "form_address"))}</th><th>AED</th></tr></thead>
        <tbody>${rows
          .map((o) => {
            const p = products.find((x) => x.id === o.product_id);
            return `<tr><td>${o.qty}× <span class="badge wait">${esc(p ? L(lang, p.name, p.nameAr) : o.product_id)}</span></td><td>${esc(o.buyer)}<br><span style="color:var(--muted);font-size:12px">${esc(o.email)}</span></td><td>${esc(o.address)}</td><td>${o.amount}</td></tr>`;
          })
          .join("")}</tbody>
      </table>`}
    </section>
  </main>`;
}

export function impact(
  lang: Lang,
  data: { bookings: number; guests: number; toGuides: number; orders: number; toSellers: number }
) {
  const kept = data.toGuides + data.toSellers;
  const max = Math.max(kept, 1);
  const gWidth = Math.round((data.toGuides / max) * 100);
  const sWidth = Math.round((data.toSellers / max) * 100);
  return `<main class="wrap">
    <div class="hero">
      <p class="kicker">${esc(t(lang, "nav_impact"))}</p>
      <h1>${esc(t(lang, "impact_title"))}</h1>
      <p class="lede">${esc(t(lang, "impact_sub"))}</p>
    </div>
    <div class="receipt">
      <div class="split">
        <div class="bar"><i style="width:${gWidth}%"></i><i style="width:${sWidth}%;background:var(--clay)"></i></div>
        <div class="legend">
          <span>${esc(t(lang, "impact_guides"))}: <b>${aed(data.toGuides)}</b></span>
          <span>${esc(t(lang, "impact_sellers"))}: <b>${aed(data.toSellers)}</b></span>
        </div>
      </div>
      <div class="stats" style="margin:16px 0 0">
        <div><b>${data.guests}</b><span>${esc(t(lang, "dash_guests"))}</span></div>
        <div><b>${data.bookings}</b><span>${esc(t(lang, "dash_bookings"))}</span></div>
        <div><b>${data.orders}</b><span>${esc(t(lang, "impact_after"))}</span></div>
      </div>
      <p class="note">${esc(t(lang, "impact_note"))}</p>
    </div>
  </main>`;
}

export function notFound(lang: Lang) {
  return `<main class="wrap"><div class="hero"><h1>${esc(t(lang, "not_found"))}</h1>
    <a class="btn" href="/?lang=${lang}">${esc(t(lang, "receipt_back"))}</a></div></main>`;
}
