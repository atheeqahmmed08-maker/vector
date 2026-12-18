import type { Lang } from "./i18n";
import { t } from "./i18n";
import type { Experience, Guide, Product, Seller } from "./content";
import { experiences, products } from "./content";
import type { Booking, Order, SellerProfile } from "./db";
import { aed, esc, avatar, L } from "./html";
import { LIVE, PAYMENTS_ENABLED } from "./config";

export function bookingPayment(lang: Lang, b: Booking, e: Experience, g: Guide, notice = "", directSelected = false, stripeAvailable = false) {
  const title = L(lang, e.title, e.titleAr);
  const host = L(lang, g.name, g.nameAr);
  const place = L(lang, e.place, e.placeAr);
  return `<main id="main" class="wrap detail-wrap narrow">
    <p class="kicker">${esc(b.ref)} · ${esc(lang === "ar" ? (PAYMENTS_ENABLED ? "الدفع" : "تصريح الزيارة") : (PAYMENTS_ENABLED ? "Payment" : "Visit pass"))}</p>
    <h1>${esc(lang === "ar" ? (PAYMENTS_ENABLED ? "أكمل دفع الجولة" : "تصريح الزيارة جاهز") : (PAYMENTS_ENABLED ? "Complete your tour payment" : "Your visit pass is ready"))}</h1>
    <div class="receipt">
      <p><b>${esc(title)}</b><br>${esc(b.trip_date)} · ${b.people} ${esc(t(lang, "form_people"))}<br>${esc(place)}</p>
      <p>${esc(lang === "ar" ? "مساعد الجولة" : "Tour assistant")}: <b>${esc(host)}</b></p>
      <p class="price">${aed(b.amount)} <small>${b.people} × ${aed(e.price)} ${esc(t(lang, "per_person"))}</small></p>
      ${notice ? `<p class="note" role="status">${esc(notice)}</p>` : ""}
      <div style="${PAYMENTS_ENABLED ? "" : "display:none"}">
      <h2>${esc(lang === "ar" ? "اختر طريقة الدفع" : "Choose how to pay")}</h2>
      <section class="payment-choice"><h3>${esc(lang === "ar" ? "الدفع لمساعد الجولة" : "Pay the tour assistant")}</h3>
        <p>${esc(lang === "ar" ? "ادفع نقدًا أو بتحويل عند اللقاء مع مساعد الجولة في الموعد المتفق عليه. سيؤكد المساعد استلام المبلغ قبل إصدار التصريح." : "Pay in cash or by transfer when you meet your tour assistant at the agreed time. The assistant will confirm receipt before your pass is issued.")}</p>
        ${directSelected ? `<p class="badge wait">${esc(lang === "ar" ? "تم اختيار الدفع المباشر · بانتظار تأكيد المساعد" : "Direct payment selected · waiting for assistant confirmation")}</p>` : `<form method="post" action="/pay/direct/${encodeURIComponent(b.ref)}"><input type="hidden" name="lang" value="${lang}"><button class="btn ghost" type="submit">${esc(lang === "ar" ? "اختيار الدفع المباشر" : "Choose direct payment")}</button></form>`}
      </section>
      ${stripeAvailable ? `<section class="payment-choice"><h3>${esc(lang === "ar" ? "الدفع عبر الإنترنت" : "Pay online")}</h3><p>${esc(lang === "ar" ? "ادفع الآن عبر صفحة الدفع الآمنة." : "Pay now through the secure checkout page.")}</p><form method="post" action="/pay/online/${encodeURIComponent(b.ref)}"><input type="hidden" name="lang" value="${lang}"><button class="btn clay" type="submit">${esc(lang === "ar" ? "الدفع الآمن عبر الإنترنت" : "Pay securely online")} · ${aed(b.amount)}</button></form></section>` : `<p class="note">${esc(lang === "ar" ? "الدفع عبر الإنترنت غير مُفعّل لهذا المساعد بعد. يمكنك اختيار الدفع المباشر أعلاه." : "Online checkout is not enabled for this tour assistant yet. You can choose direct payment above.")}</p>`}
      <p class="note">${esc(lang === "ar" ? "لن يصدر تصريح حتى تأكيد الدفع." : "No pass is issued until payment is confirmed.")}</p>
      </div>
      ${PAYMENTS_ENABLED ? "" : `<h2>${esc(lang === "ar" ? "اختر طريقة الدفع المفضلة" : "Choose your preferred payment method")}</h2><p>${esc(lang === "ar" ? "الدفع معطل حاليًا خلال الفترة التجريبية. لن يتم تحصيل أي مبلغ. رسوم التجربة التوضيحية 100 درهم للشخص." : "Payments are currently disabled for the trial. No money is collected. The illustrative experience fee is AED 100 per person.")}</p><form class="payment-choice" method="get" action="/pass/${encodeURIComponent(b.pass_token)}"><input type="hidden" name="lang" value="${lang}"><label><input type="radio" name="payment" value="online" checked> ${esc(lang === "ar" ? "الدفع عبر الإنترنت" : "Pay online")}</label><label><input type="radio" name="payment" value="guide"> ${esc(lang === "ar" ? "الدفع مباشرة لمساعد الجولة" : "Pay the tour assistant directly")}</label><button class="btn clay" type="submit">${esc(lang === "ar" ? "عرض التصريح" : "View your pass")}</button></form>`}
    </div>
    <div class="actions"><a class="btn ghost" href="/experiences?lang=${lang}">${esc(t(lang, "receipt_experiences"))}</a></div>
  </main>`;
}

export function bookingReceipt(lang: Lang, b: Booking, e: Experience, g: Guide, qrDataUrl: string, paymentPreference = "online") {
  const title = L(lang, e.title, e.titleAr);
  const place = L(lang, e.place, e.placeAr);
  const host = L(lang, g.name, g.nameAr);
  const hostAlt = L(lang, g.imageAlt ?? host, g.imageAltAr ?? host);
  return `<main id="main" class="wrap detail-wrap narrow">
    <p class="kicker">${esc(b.ref)}</p>
    <h1>${esc(lang === "ar" ? "تصريح الجولة" : "Your tour pass")}</h1>
    <div class="receipt">
      <p><b>${esc(b.visitor)}</b> · ${esc(t(lang, "form_name"))}<br>
      ${esc(title)}<br>
      ${esc(b.trip_date)} · ${b.people} ${esc(t(lang, "form_people"))}<br>
      ${esc(place)}</p>
      <p>${esc(t(lang, "receipt_ref"))}: <span class="ref">${esc(b.ref)}</span></p>
      ${b.payment_status === "not_collected" ? `<p>${esc(lang === "ar" ? "رسوم التجربة التوضيحية" : "Illustrative experience fee")}: <b>${aed(e.price)} ${esc(t(lang, "per_person"))}</b> · ${esc(lang === "ar" ? "الإجمالي" : "group total")}: <b>${aed(b.amount)}</b></p>` : ""}
      <div class="person">
        ${avatar(host, g.image, hostAlt)}
        <div><b>${esc(host)}</b><span>${esc(lang === "ar" ? "مساعد الجولة" : "Tour assistant")}</span></div>
      </div>
      <p class="note">${b.payment_status === "paid" ? `${esc(lang === "ar" ? "تم تأكيد الدفع." : "Payment confirmed.")}${b.payment_method === "stripe" ? ` ${esc(lang === "ar" ? "عبر الإنترنت." : "Paid online.")}` : ` ${esc(lang === "ar" ? "من مساعد الجولة." : "Confirmed by your tour assistant.")}`}` : esc(lang === "ar" ? "لم يتم تحصيل أي مبلغ الآن." : "No payment was collected for this pass.")}</p>
      ${b.payment_status === "not_collected" ? `<p>${esc(lang === "ar" ? "طريقة الدفع المفضلة" : "Preferred payment method")}: <b>${esc(paymentPreference === "guide" ? (lang === "ar" ? "مباشرة لمساعد الجولة" : "Directly to the tour assistant") : (lang === "ar" ? "عبر الإنترنت" : "Online"))}</b></p>` : ""}
      <img class="pass-qr" src="${qrDataUrl}" alt="${esc(lang === "ar" ? "رمز QR لتصريح الجولة" : "QR code for this tour pass")}" width="180" height="180">
    </div>
    <div class="actions">
      <button class="btn" type="button" onclick="window.print()">${esc(lang === "ar" ? "طباعة التصريح" : "Print pass")}</button>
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
  const total = rows.filter((r) => r.payment_status === "paid").reduce((s, r) => s + r.amount, 0);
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
        <thead><tr><th>${esc(t(lang, "form_date"))}</th><th>${esc(t(lang, "form_name"))}</th><th>${esc(t(lang, "form_people"))}</th><th>AED</th><th>${esc(lang === "ar" ? "الدفع والتصريح" : "Payment & pass")}</th></tr></thead>
        <tbody>${rows
          .map((b) => {
            const e = experiences.find((x) => x.id === b.experience_id);
            const paymentAction = b.payment_status === "paid"
              ? `<span class="badge">${esc(lang === "ar" ? "مدفوع" : "Paid")}</span><br><a class="text-link" href="/pass/${encodeURIComponent(b.pass_token)}?lang=${lang}">${esc(lang === "ar" ? "فتح التصريح" : "Open pass")}</a>`
              : b.payment_status === "not_collected"
                ? `<span class="badge">${esc(lang === "ar" ? "لم يتم التحصيل" : "No payment collected")}</span><br><a class="text-link" href="/pass/${encodeURIComponent(b.pass_token)}?lang=${lang}">${esc(lang === "ar" ? "فتح التصريح" : "Open pass")}</a>`
              : b.payment_method === "guide_direct"
                ? `<span class="badge wait">${esc(lang === "ar" ? "بانتظار الدفع" : "Direct payment due")}</span><form method="post" action="/guide/${encodeURIComponent(g.id)}/confirm-payment"><input type="hidden" name="lang" value="${lang}"><input type="hidden" name="ref" value="${esc(b.ref)}"><button class="btn small" type="submit">${esc(lang === "ar" ? "تأكيد استلام الدفع" : "Confirm direct payment")}</button></form>`
                : `<span class="badge wait">${esc(lang === "ar" ? "بانتظار الدفع عبر الإنترنت" : "Online payment pending")}</span>`;
            return `<tr><td>${esc(b.trip_date)}<br><span class="badge wait">${esc(e ? L(lang, e.title, e.titleAr) : b.experience_id)}</span></td><td>${esc(b.visitor)}<br><span class="table-sub">${esc(b.email)}</span></td><td>${b.people}</td><td>${b.amount}</td><td>${paymentAction}</td></tr>`;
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

export function sellerRegistration(lang: Lang, error = "") {
  const categories = [
    ["produce", lang === "ar" ? "منتجات زراعية" : "Produce"],
    ["food", lang === "ar" ? "أطعمة ومؤن" : "Food & pantry"],
    ["craft", lang === "ar" ? "حرف وتصميم" : "Craft & design"],
    ["experience", lang === "ar" ? "تجارب محلية" : "Local experiences"],
  ];
  const towns = [
    ["Al Mirfa", lang === "ar" ? "المرفأ" : "Al Mirfa"],
    ["Ghayathi", lang === "ar" ? "غياثي" : "Ghayathi"],
    ["Liwa", lang === "ar" ? "ليوا" : "Liwa"],
    ["Elsewhere in Al Dhafra", lang === "ar" ? "مكان آخر في الظفرة" : "Elsewhere in Al Dhafra"],
  ];
  const tx = (en: string, ar: string) => lang === "ar" ? ar : en;
  return `<main id="main" class="wrap detail-wrap narrow">
    <header class="page-head">
      <p class="kicker">${esc(tx("Seller registration", "تسجيل بائع"))}</p>
      <h1>${esc(tx("Create your seller profile", "أنشئ ملفك كبائع"))}</h1>
      <p class="lede">${esc(tx("Introduce your work to visitors exploring Al Dhafra.", "عرّف الزوار بعملك أثناء استكشاف الظفرة."))}</p>
    </header>
    <form class="stack-form" method="post" action="/seller/register">
      <input type="hidden" name="lang" value="${lang}">
      ${error ? `<p class="form-error" role="alert">${esc(error)}</p>` : ""}
      <label for="seller-name">${esc(tx("Seller or business name", "اسم البائع أو النشاط التجاري"))}</label>
      <input id="seller-name" name="name" maxlength="80" required autocomplete="organization">
      <label for="seller-category">${esc(tx("What do you offer?", "ماذا تقدم؟"))}</label>
      <select id="seller-category" name="category" required>${categories.map(([value, label]) => `<option value="${value}">${esc(label)}</option>`).join("")}</select>
      <label for="seller-town">${esc(tx("Where are you based?", "أين يقع نشاطك؟"))}</label>
      <select id="seller-town" name="town" required>${towns.map(([value, label]) => `<option value="${esc(value)}">${esc(label)}</option>`).join("")}</select>
      <label for="seller-offerings">${esc(tx("What goods or services do you offer?", "ما السلع أو الخدمات التي تقدمها؟"))}</label>
      <input id="seller-offerings" name="offerings" maxlength="240" required placeholder="${esc(tx("For example: dates, honey, woven pieces", "مثال: تمر، عسل، منسوجات"))}">
      <label for="seller-description">${esc(tx("Tell visitors about your work", "عرّف الزوار بعملك"))}</label>
      <textarea id="seller-description" name="description" maxlength="500" rows="5" required></textarea>
      <label class="check-row"><input type="checkbox" name="publicConsent" value="yes" required> <span>${esc(tx("I agree to show this information on my public seller profile.", "أوافق على عرض هذه المعلومات في ملفي العام كبائع."))}</span></label>
      <button class="btn" type="submit">${esc(tx("Create seller profile", "إنشاء ملف البائع"))}</button>
      <p class="note">${esc(tx("Your seller name, category, location, goods or services, and description will be public. Do not include private contact or payment information.", "سيظهر اسم البائع والفئة والموقع والسلع أو الخدمات والوصف للعامة. لا تضف معلومات اتصال أو دفع خاصة."))}</p>
    </form>
  </main>`;
}

export function sellerPublicProfile(lang: Lang, profile: SellerProfile, qrDataUrl: string, profileUrl: string) {
  const tx = (en: string, ar: string) => lang === "ar" ? ar : en;
  const categories: Record<string, string> = {
    produce: tx("Produce", "منتجات زراعية"),
    food: tx("Food & pantry", "أطعمة ومؤن"),
    craft: tx("Craft & design", "حرف وتصميم"),
    experience: tx("Local experiences", "تجارب محلية"),
  };
  const towns: Record<string, string> = {
    "Al Mirfa": tx("Al Mirfa", "المرفأ"),
    Ghayathi: tx("Ghayathi", "غياثي"),
    Liwa: tx("Liwa", "ليوا"),
    "Elsewhere in Al Dhafra": tx("Elsewhere in Al Dhafra", "مكان آخر في الظفرة"),
  };
  return `<main id="main" class="wrap detail-wrap narrow">
    <header class="page-head">
      <p class="kicker">${esc(tx("Seller ID", "رقم البائع"))} · ${esc(profile.id)}</p>
      <h1>${esc(profile.name)}</h1>
    </header>
    <section class="receipt seller-public-profile" aria-label="${esc(tx("Seller profile", "ملف البائع"))}">
      <p class="badge">${esc(categories[profile.category] ?? profile.category)} · ${esc(towns[profile.town] ?? profile.town)}</p>
      <p><strong>${esc(tx("Offers", "يقدم"))}:</strong> ${esc(profile.offerings)}</p>
      <p>${esc(profile.description)}</p>
      <div class="seller-id-card-qr">
        <p class="seller-id-card-qr-label">${esc(tx("Scan to open this profile", "امسح الرمز لفتح هذا الملف"))}</p>
        <img src="${esc(qrDataUrl)}" alt="${esc(tx("QR code for", "رمز QR لـ"))} ${esc(profile.name)}" width="200" height="200" class="seller-id-card-qr-img">
        <p class="seller-id-card-qr-url">${esc(profileUrl)}</p>
      </div>
      <div class="actions">
        <a class="btn" href="${esc(qrDataUrl)}" download="${esc(profile.id)}-qr.png">${esc(tx("Download QR code", "تنزيل رمز QR"))}</a>
        <button class="btn ghost" type="button" onclick="navigator.clipboard.writeText('${esc(profileUrl)}').then(function(){this.textContent='${esc(tx("Copied!", "تم النسخ!"))}';}.bind(this))">${esc(tx("Copy profile link", "نسخ رابط الملف"))}</button>
      </div>
    </section>
  </main>`;
}

export function sellerDirectory(lang: Lang, profiles: SellerProfile[], query = "", town = "", searchable = false) {
  const tx = (en: string, ar: string) => lang === "ar" ? ar : en;
  const categories: Record<string, string> = {
    produce: tx("Produce", "منتجات زراعية"),
    food: tx("Food & pantry", "أطعمة ومؤن"),
    craft: tx("Craft & design", "حرف وتصميم"),
    experience: tx("Local experiences", "تجارب محلية"),
  };
  const towns = ["Al Mirfa", "Ghayathi", "Liwa", "Elsewhere in Al Dhafra"];
  const townNames: Record<string, string> = {
    "Al Mirfa": tx("Al Mirfa · Coast", "المرفأ · الساحل"),
    Ghayathi: tx("Ghayathi · Inland", "غياثي · الداخل"),
    Liwa: tx("Liwa · Oasis & desert", "ليوا · الواحة والصحراء"),
    "Elsewhere in Al Dhafra": tx("Other Al Dhafra locations", "مواقع أخرى في الظفرة"),
  };
  const term = query.trim().toLocaleLowerCase();
  const matched = profiles.filter((profile) => {
    const text = [profile.name, profile.category, profile.town, profile.offerings, profile.description].join(" ").toLocaleLowerCase();
    return (!term || text.includes(term)) && (!town || profile.town === town);
  });
  const cards = (rows: SellerProfile[]) => rows.map((profile) => `<article class="seller-directory-card">
      <p class="kicker">${esc(categories[profile.category] ?? profile.category)} · ${esc(profile.town)}</p>
      <h3><a href="/p/${esc(profile.id)}?lang=${lang}">${esc(profile.name)}</a></h3>
      <p><strong>${esc(tx("Offers", "يقدم"))}:</strong> ${esc(profile.offerings)}</p>
      <p>${esc(tx("Seller ID", "رقم البائع"))}: ${esc(profile.id)}</p>
      <p>${esc(profile.description)}</p>
      <a class="text-link" href="/p/${esc(profile.id)}?lang=${lang}">${esc(tx("View seller profile", "عرض ملف البائع"))} →</a>
    </article>`).join("");
  const groups = towns.map((place) => {
    const rows = matched.filter((profile) => profile.town === place);
    if (!rows.length) return "";
    return `<section class="seller-region" aria-labelledby="region-${towns.indexOf(place)}">
      <h2 id="region-${towns.indexOf(place)}">${esc(townNames[place])}</h2>
      <div class="seller-directory-grid">${cards(rows)}</div>
    </section>`;
  }).join("");
  const topFive = matched.slice(0, 5).map((profile) => `<li>
      <a href="/p/${esc(profile.id)}?lang=${lang}">${esc(profile.name)}</a>
      <span>${esc(profile.town)} · ${esc(profile.offerings)}</span>
    </li>`).join("");
  const options = towns.map((place) => `<option value="${esc(place)}"${place === town ? " selected" : ""}>${esc(townNames[place])}</option>`).join("");
  const empty = matched.length ? "" : `<p class="empty">${esc(term || town ? tx("No sellers match those filters yet. Try another search or region.", "لا يوجد بائعون يطابقون هذه التصفية. جرّب بحثًا أو منطقة أخرى.") : tx("No seller profiles are listed yet.", "لا توجد ملفات بائعين مدرجة بعد."))}</p>`;
  const search = searchable ? `<form class="seller-directory-search" method="get" action="/market" role="search" aria-label="${esc(tx("Search the marketplace", "البحث في السوق المحلي"))}">
      <input type="hidden" name="lang" value="${lang}">
      <label for="seller-query">${esc(tx("What are you looking for?", "ما الذي تبحث عنه؟"))}</label>
      <input id="seller-query" name="q" type="search" maxlength="80" value="${esc(query)}" placeholder="${esc(tx("Try dates, honey, fish, or crafts", "جرّب التمر أو العسل أو السمك أو الحرف"))}">
      <label for="seller-region">${esc(tx("Region", "المنطقة"))}</label>
      <select id="seller-region" name="town"><option value="">${esc(tx("All regions", "كل المناطق"))}</option>${options}</select>
      <button class="btn" type="submit">${esc(tx("Search marketplace", "ابحث في السوق المحلي"))}</button>
    </form>` : "";
  return `<main id="main" class="wrap">
    <header class="page-head">
      <p class="kicker">${esc(searchable ? tx("Marketplace", "السوق المحلي") : tx("Local sellers", "البائعون المحليون"))}</p>
      <h1>${esc(searchable ? tx("Al Dhafra Marketplace", "سوق الظفرة المحلي") : tx("Top 5 sellers across Al Dhafra", "أفضل ٥ بائعين في أنحاء الظفرة"))}</h1>
      <p class="lede">${esc(searchable ? tx("Search seller offerings by goods and region.", "ابحث في عروض البائعين حسب السلع والمنطقة.") : tx("Recently added seller profiles from across the region.", "ملفات البائعين المضافة حديثًا من أنحاء المنطقة."))}</p>
    </header>
    ${search}
    <p class="seller-directory-count" aria-live="polite">${esc(tx(`${matched.length} ${matched.length === 1 ? "seller" : "sellers"} found`, `تم العثور على ${matched.length} بائع`))}</p>
    ${searchable ? `${groups}${empty}` : `<div class="top-sellers-scroll" tabindex="0" aria-label="${esc(tx("Top five sellers. Scroll to see more.", "أفضل خمسة بائعين. مرر لرؤية المزيد."))}"><ol class="top-sellers-list">${topFive || `<li class="top-sellers-empty">${esc(tx("Seller profiles will appear here.", "ستظهر ملفات البائعين هنا."))}</li>`}</ol></div>`}
    <div class="actions"><a class="btn ghost" href="/seller/register?lang=${lang}">${esc(tx("Create a seller profile", "أنشئ ملف بائع"))}</a></div>
  </main>`;
}
