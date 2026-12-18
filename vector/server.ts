import { join } from "node:path";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { experiences, guides, products, sellers } from "./src/content";
import { readLang, t, type Lang } from "./src/i18n";
import {
  bookingByRef,
  bookingByPassToken,
  bookingsForGuide,
  createBooking,
  chooseGuidePayment,
  setBookingNoCharge,
  markBookingPaid,
  setStripeSession,
  createOrder,
  createSellerProfile,
  orderByRef,
  ordersForSeller,
  sellerProfileById,
  sellerProfiles,
} from "./src/db";
import { DASH_KEY, LIVE, NOTIFY_WEBHOOK, PAYMENTS_ENABLED, STRIPE_ENABLED, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, liveOffReasons, stripeAccountForGuide } from "./src/config";
import * as view from "./src/views";
import { toDataURL as qrToDataURL } from "qrcode";

const esc = view.esc;
const PORT = Number(process.env.VECTOR_PORT ?? 3000);
const PUBLIC = join(import.meta.dir, "public");
const PUBLIC_URL = (process.env.VECTOR_PUBLIC_URL ?? "").trim();
const DEMO = !LIVE;
const DASH_COOKIE = "vector_dash";
const dashToken = DASH_KEY ? createHash("sha256").update(`vector-dashboard:${DASH_KEY}`).digest("hex") : "";

const html = (body: string, status = 200, headers: Record<string, string> = {}) =>
  new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...headers },
  });

function page(lang: Lang, path: string, title: string, body: string, status = 200) {
  const profileFlow = path === "/seller/register" || path.startsWith("/p/");
  return html(view.layout(lang, { title, demo: DEMO && !profileFlow, path }, body), status);
}

function back(lang: Lang, to: string, status = 303) {
  const sep = to.includes("?") ? "&" : "?";
  return new Response(null, { status, headers: { location: `${to}${sep}lang=${lang}` } });
}

function localToday(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function validTripDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00`);
  if (Number.isNaN(d.getTime())) return false;
  const round = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return round === s && s >= localToday();
}

const clean = (s: string, max: number) => s.trim().slice(0, max);
const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

function publicOrigin(req: Request): string {
  if (PUBLIC_URL) {
    try { return new URL(PUBLIC_URL).origin; } catch { /* fall through to the request origin */ }
  }
  return new URL(req.url).origin;
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

function validStripeSignature(raw: string, signatureHeader: string | null): boolean {
  if (!signatureHeader || !STRIPE_WEBHOOK_SECRET) return false;
  const parts = signatureHeader.split(",").map((part) => part.split("=", 2));
  const timestamp = parts.find(([key]) => key === "t")?.[1] ?? "";
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value ?? "");
  const seconds = Number(timestamp);
  if (!Number.isFinite(seconds) || Math.abs(Date.now() / 1000 - seconds) > 300 || signatures.length === 0) return false;
  const expected = createHmac("sha256", STRIPE_WEBHOOK_SECRET).update(`${timestamp}.${raw}`).digest("hex");
  return signatures.some((candidate) => {
    if (!/^[a-f0-9]{64}$/i.test(candidate)) return false;
    return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(candidate, "hex"));
  });
}

async function verifyStripeCheckout(sessionId: string, bookingRef: string, expectedAmount: number): Promise<boolean> {
  if (!STRIPE_ENABLED || !sessionId) return false;
  try {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { authorization: `Bearer ${STRIPE_SECRET_KEY}` },
    });
    if (!response.ok) return false;
    const session = await response.json() as { payment_status?: string; amount_total?: number; currency?: string; metadata?: { booking_ref?: string } };
    return session.payment_status === "paid" && session.metadata?.booking_ref === bookingRef && session.amount_total === expectedAmount * 100 && session.currency === "aed";
  } catch {
    return false;
  }
}

function readCookies(req: Request): Record<string, string> {
  const out: Record<string, string> = {};
  const raw = req.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}

function dashAuthed(req: Request): boolean {
  if (!DASH_KEY) return false;
  const token = readCookies(req)[DASH_COOKIE] ?? "";
  if (!token) return false;
  return safeEqual(token, dashToken);
}

function lockedPage(lang: Lang, path: string): Response {
  const body = `<main id="main" class="wrap detail-wrap narrow">
    <div class="page-head"><h1>${esc(t(lang, "dash_locked_title"))}</h1></div>
    <div class="receipt">
      <p>${esc(t(lang, "dash_locked_note"))}</p>
      <pre class="code">VECTOR_DASHBOARD_KEY='choose-a-long-private-password' bun server.ts</pre>
    </div>
  </main>`;
  return page(lang, path, t(lang, "dash_locked_title"), body, 503);
}

function loginPage(lang: Lang, path: string, next: string, message: string | null, status = 401): Response {
  const body = `<main id="main" class="wrap detail-wrap narrow">
    <div class="page-head"><h1>${esc(t(lang, "dash_login_title"))}</h1><p class="lede">${esc(t(lang, "dash_login_sub"))}</p></div>
    <form class="stack-form" method="post" action="/dashboard-login">
      <input type="hidden" name="lang" value="${lang}">
      <input type="hidden" name="next" value="${esc(next)}">
      ${message ? `<p class="form-error" role="alert">${esc(message)}</p>` : ""}
      <label for="key">${esc(t(lang, "dash_login_label"))}</label>
      <input id="key" name="key" type="password" required autocomplete="current-password">
      <button class="btn" type="submit">${esc(t(lang, "dash_login_button"))}</button>
      <p class="note">${esc(t(lang, "dash_login_note"))}</p>
    </form>
  </main>`;
  return page(lang, path, t(lang, "dash_login_title"), body, status);
}

// Sends a new booking or order to the configured webhook. Never logs visitor data.
async function notify(payload: Record<string, unknown>): Promise<boolean> {
  if (!NOTIFY_WEBHOOK) return false;
  try {
    const res = await fetch(NOTIFY_WEBHOOK, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) console.warn(`Notify webhook returned ${res.status} for ${String(payload.ref ?? "")}`);
    return res.ok;
  } catch {
    console.warn(`Notify webhook failed for ${String(payload.ref ?? "")}`);
    return false;
  }
}

const MIME: Record<string, string> = {
  svg: "image/svg+xml",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};
const CONCEPT_PAGES = new Set([
  "vector-concept.html", "discover.html", "experiences.html", "for-locals.html",
  "experience-details.html", "tour-payment.html", "for-visitors.html", "how-vector-works.html", "impact.html", "shop-local.html",
]);

const server = Bun.serve({
  port: PORT,
  hostname: process.env.HOST ?? "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    const cookies = readCookies(req);
    const savedLang = cookies.vector_cookie_choice === "preferences" && cookies.vector_language === "ar" ? "ar" : "en";
    const lang: Lang = url.searchParams.has("lang") ? readLang(url) : savedLang;
    const path = url.pathname.replace(/\/+$/, "") || "/";

    // static files
    if (path === "/cookie-consent.js") {
      return new Response(Bun.file(join(import.meta.dir, "cookie-consent.js")), { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" } });
    }

    if (path === "/style.css") {
      return new Response(Bun.file(join(PUBLIC, "style.css")), {
        headers: { "content-type": "text/css; charset=utf-8" },
      });
    }

    if (path === "/api/sellers") {
      return Response.json(sellerProfiles(), { headers: { "cache-control": "no-store" } });
    }
    if (path === "/api/health") {
      return Response.json({ bookingEnabled: LIVE }, { headers: { "cache-control": "no-store" } });
    }

    if (CONCEPT_PAGES.has(path.slice(1))) {
      return new Response(Bun.file(join(import.meta.dir, path.slice(1))), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }

    if (path === "/vector-concept.css" || path === "/vector-concept.js") {
      const fileName = path.slice(1);
      return new Response(Bun.file(join(import.meta.dir, fileName)), {
        headers: {
          "content-type": path.endsWith(".css") ? "text/css; charset=utf-8" : "text/javascript; charset=utf-8",
          "cache-control": "no-cache",
        },
      });
    }

    if (path.startsWith("/public/img/")) {
      const name = path.slice("/public/img/".length);
      const m = name.match(/^[a-z0-9-]+\.(svg|jpg|png|webp)$/);
      if (!m) return new Response("Not found", { status: 404 });
      const file = Bun.file(join(PUBLIC, "img", name));
      if (await file.exists()) return new Response(file, { headers: { "cache-control": "public, max-age=3600" } });
      return new Response("Not found", { status: 404 });
    }

    if (path.startsWith("/img/")) {
      const name = path.slice("/img/".length);
      const m = name.match(/^[a-z0-9-]+\.(svg|jpg|png|webp)$/);
      if (!m) return new Response("Not found", { status: 404 });
      const file = Bun.file(join(PUBLIC, "img", name));
      if (await file.exists()) {
        return new Response(file, {
          headers: { "content-type": MIME[m[1]], "cache-control": "public, max-age=3600" },
        });
      }
      return new Response("Not found", { status: 404 });
    }

    // team sign in for the dashboards
    if (req.method === "POST" && path === "/dashboard-login") {
      const form = await req.formData();
      const str = (k: string) => String(form.get(k) ?? "").trim();
      const plang: Lang = str("lang") === "ar" ? "ar" : "en";
      const nextRaw = str("next");
      const next = /^\/(guide|seller)\/[a-z0-9-]+$/.test(nextRaw) ? nextRaw : "/";
      const key = String(form.get("key") ?? "");
      if (DASH_KEY && safeEqual(key, DASH_KEY)) {
        const res = back(plang, next);
        res.headers.set("set-cookie", `${DASH_COOKIE}=${dashToken}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200`);
        return res;
      }
      return loginPage(plang, "/dashboard-login", next, t(plang, "dash_login_error"), 401);
    }

    // guide and seller pages: fail closed when no key is configured
    if ((path.startsWith("/guide/") || path.startsWith("/seller/")) && path !== "/seller/register") {
      if (!DASH_KEY) return lockedPage(lang, path);
      if (!dashAuthed(req)) return loginPage(lang, path, path, null, 401);
    }

    if (req.method === "POST") {
      if (path === "/stripe/webhook") {
        const raw = await req.text();
        if (!validStripeSignature(raw, req.headers.get("stripe-signature"))) return new Response("Invalid signature", { status: 400 });
        let event: { type?: string; data?: { object?: { id?: string; payment_status?: string; metadata?: { booking_ref?: string } } } };
        try { event = JSON.parse(raw); } catch { return new Response("Invalid event", { status: 400 }); }
        const session = event.data?.object;
        if (PAYMENTS_ENABLED && (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && session?.payment_status === "paid" && session.metadata?.booking_ref && session.id) {
          const booking = bookingByRef(session.metadata.booking_ref);
          if (booking && booking.payment_status === "pending" && booking.stripe_session_id === session.id) {
            markBookingPaid(booking.ref, "stripe", session.id);
            await notify({ event: "payment_confirmed", ref: booking.ref, visitor: booking.visitor, email: booking.email, passUrl: `${publicOrigin(req)}/pass/${booking.pass_token}`, method: "stripe", amount: booking.amount });
          }
        }
        return new Response("ok", { status: 200 });
      }

      const directPaymentMatch = path.match(/^\/guide\/([a-z0-9-]+)\/confirm-payment$/);
      if (directPaymentMatch) {
        const guide = guides.find((item) => item.id === directPaymentMatch[1]);
        const form = await req.formData();
        const plang: Lang = String(form.get("lang") ?? "") === "ar" ? "ar" : lang;
        const ref = clean(String(form.get("ref") ?? ""), 32);
        const booking = bookingByRef(ref);
        if (!guide || !booking || booking.guide_id !== guide.id) return page(plang, path, "Not found", view.notFound(plang), 404);
        if (!PAYMENTS_ENABLED) return back(plang, `/guide/${guide.id}`);
        if (booking.payment_method !== "guide_direct" && booking.payment_status !== "paid") {
          return page(plang, path, "Payment not selected", view.bookingPayment(plang, booking, experiences.find((item) => item.id === booking.experience_id)!, guide, "Choose direct payment before confirming cash or transfer."), 409);
        }
        if (booking.payment_status !== "paid") {
          markBookingPaid(ref, "guide_direct");
          await notify({ event: "payment_confirmed", ref, visitor: booking.visitor, email: booking.email, passUrl: `${publicOrigin(req)}/pass/${booking.pass_token}`, guideId: guide.id, method: "guide_direct", amount: booking.amount });
        }
        return back(plang, `/guide/${guide.id}`);
      }

      const directChoiceMatch = path.match(/^\/pay\/direct\/(VEC-[A-Z0-9]+)$/);
      if (directChoiceMatch) {
        const form = await req.formData();
        const plang: Lang = String(form.get("lang") ?? "") === "ar" ? "ar" : lang;
        const booking = bookingByRef(directChoiceMatch[1]);
        if (!booking) return page(plang, path, "Not found", view.notFound(plang), 404);
        if (!PAYMENTS_ENABLED) return back(plang, `/payment/${encodeURIComponent(booking.ref)}`);
        chooseGuidePayment(booking.ref);
        return back(plang, `/payment/${encodeURIComponent(booking.ref)}?method=direct`);
      }

      const checkoutMatch = path.match(/^\/pay\/online\/(VEC-[A-Z0-9]+)$/);
      if (checkoutMatch) {
        const form = await req.formData();
        const plang: Lang = String(form.get("lang") ?? "") === "ar" ? "ar" : lang;
        const booking = bookingByRef(checkoutMatch[1]);
        const experience = booking && experiences.find((item) => item.id === booking.experience_id);
        const guide = booking && guides.find((item) => item.id === booking.guide_id);
        const connectedAccount = guide && stripeAccountForGuide(guide.id);
        if (!booking || !experience || !guide) return page(plang, path, "Not found", view.notFound(plang), 404);
        if (!LIVE || !PAYMENTS_ENABLED || !STRIPE_ENABLED || !connectedAccount) return back(plang, `/payment/${booking.ref}`);
        if (booking.payment_status === "paid") return back(plang, `/pass/${booking.pass_token}`);

        const origin = publicOrigin(req);
        const data = new URLSearchParams({
          mode: "payment",
          customer_email: booking.email,
          success_url: `${origin}/payment/${booking.ref}?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/payment/${booking.ref}?cancelled=1`,
          "metadata[booking_ref]": booking.ref,
          "payment_intent_data[transfer_data][destination]": connectedAccount,
          "payment_intent_data[application_fee_amount]": "0",
          "line_items[0][quantity]": "1",
          "line_items[0][price_data][currency]": "aed",
          "line_items[0][price_data][unit_amount]": String(booking.amount * 100),
          "line_items[0][price_data][product_data][name]": experience.title,
          "line_items[0][price_data][product_data][description]": `Tour for ${booking.people} visitor(s) on ${booking.trip_date}`,
        });
        try {
          const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
            method: "POST",
            headers: { authorization: `Bearer ${STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
            body: data,
          });
          const session = await response.json() as { id?: string; url?: string; error?: { message?: string } };
          if (!response.ok || !session.id || !session.url || !setStripeSession(booking.ref, session.id)) {
            return page(plang, `/payment/${booking.ref}`, "Payment unavailable", view.bookingPayment(plang, booking, experience, guide, "Online checkout could not be started. Please try again or pay your assistant directly.", false, true), 502);
          }
          return new Response(null, { status: 303, headers: { location: session.url, "cache-control": "no-store" } });
        } catch {
          return page(plang, `/payment/${booking.ref}`, "Payment unavailable", view.bookingPayment(plang, booking, experience, guide, "Online checkout could not be reached. Please try again or pay your assistant directly.", false, true), 502);
        }
      }

      if (path === "/seller/register") {
        const form = await req.formData();
        const str = (k: string) => String(form.get(k) ?? "").trim();
        const plang: Lang = str("lang") === "ar" ? "ar" : lang;
        const name = clean(str("name"), 80);
        const category = str("category");
        const town = str("town");
        const offerings = clean(str("offerings"), 240);
        const description = clean(str("description"), 500);
        const categories = new Set(["produce", "food", "craft", "experience"]);
        const towns = new Set(["Al Mirfa", "Ghayathi", "Liwa", "Elsewhere in Al Dhafra"]);
        const tx = (en: string, ar: string) => plang === "ar" ? ar : en;
        if (!name || !categories.has(category) || !towns.has(town) || !offerings || !description || str("publicConsent") !== "yes") {
          const error = tx("Complete each field and agree to make the profile public.", "أكمل الحقول ووافق على عرض الملف للعامة.");
          return page(plang, path, tx("Create your seller profile", "أنشئ ملفك كبائع"), view.sellerRegistration(plang, error), 400);
        }
        const profile = createSellerProfile({ name, category, town, offerings, description });
        return back(plang, `/p/${profile.id}`);
      }

      // Demo mode: forms are disabled. Do not read or store any personal details.
      if ((path === "/book" || path === "/order") && !LIVE) {
        return page(lang, path, t(lang, "proto_only_title"), view.notAction(lang), 403);
      }

      if (path === "/book" || path === "/order") {
        const form = await req.formData();
        const str = (k: string) => String(form.get(k) ?? "").trim();
        const plang: Lang = str("lang") === "ar" ? "ar" : lang;

        if (path === "/book") {
          const e = experiences.find((x) => x.id === str("experienceId"));
          const assignedGuide = e && guides.find((x) => x.id === e.guideId);
          const g = e && guides.find((x) => x.id === str("guideId"));
          if (!g || !assignedGuide || g.town !== assignedGuide.town) return page(plang, "/", "Not found", view.notFound(plang), 404);
          if (!e || !g) return page(plang, "/", "Not found", view.notFound(plang), 404);

          const visitor = clean(str("visitor"), 120);
          const email = clean(str("email"), 200);
          const phone = clean(str("phone"), 40);
          const dateStr = str("date");
          const people = Math.min(Math.max(Number(str("people")) || 1, 1), e.groupMax);
          const note = clean(str("note"), 500);

          const errorPage = (msg: string) =>
            page(plang, `/experience/${e.id}`, e.title, view.experienceDetail(plang, e, g, msg), 400);

          if (!visitor || !validEmail(email)) return errorPage(t(plang, "name_error"));
          if (!validTripDate(dateStr)) return errorPage(t(plang, "date_error"));

          const amount = people * e.price;
          const booking = createBooking({
            experienceId: e.id,
            guideId: g.id,
            visitor,
            email,
            phone,
            people,
            tripDate: dateStr,
            amount,
            note,
          });
          if (!PAYMENTS_ENABLED) setBookingNoCharge(booking.ref);
          await notify({
            event: "booking",
            ref: booking.ref,
            experienceId: e.id,
            guideId: g.id,
            visitor,
            email,
            phone,
            people,
            tripDate: dateStr,
            amount,
            note,
          });
          return back(plang, `/payment/${booking.ref}`);
        }

        const p = products.find((x) => x.id === str("productId"));
        const s = p && sellers.find((x) => x.id === p.sellerId);
        if (!p || !s) return page(plang, "/", "Not found", view.notFound(plang), 404);

        const buyer = clean(str("buyer"), 120);
        const email = clean(str("email"), 200);
        const qty = Math.min(Math.max(Number(str("qty")) || 1, 1), 20);
        const address = clean(str("address"), 300);

        const errorPage = (msg: string) =>
          page(plang, `/product/${p.id}`, p.name, view.productDetail(plang, p, s, msg), 400);

        if (!buyer || !validEmail(email) || !address) return errorPage(t(plang, "order_error"));

        const amount = qty * p.price;
        const order = createOrder({
          productId: p.id,
          sellerId: s.id,
          buyer,
          email,
          qty,
          amount,
          address,
        });
        await notify({
          event: "order",
          ref: order.ref,
          productId: p.id,
          sellerId: s.id,
          buyer,
          email,
          qty,
          amount,
          address,
        });
        return back(plang, `/receipt/${order.ref}`);
      }

      return page(lang, "/", "Not found", view.notFound(lang), 404);
    }

    if (path === "/") {
      return page(lang, "/", t(lang, "home_title"), view.home(lang));
    }

    if (path === "/seller/register") {
      return page(lang, path, lang === "ar" ? "تسجيل بائع" : "Seller registration", view.sellerRegistration(lang));
    }

    if (path === "/sellers") {
      return page(lang, path, lang === "ar" ? "البائعون" : "Sellers", view.sellerDirectory(lang, sellerProfiles()));
    }

    if (path.startsWith("/p/")) {
      const profile = sellerProfileById(path.slice("/p/".length));
      if (!profile) return page(lang, "/", "Not found", view.notFound(lang), 404);
      const profileUrl = `${publicOrigin(req)}/p/${profile.id}`;
      const qrDataUrl = await qrToDataURL(profileUrl, { errorCorrectionLevel: "M", margin: 2, width: 256 });
      return page(lang, path, profile.name, view.sellerPublicProfile(lang, profile, qrDataUrl, profileUrl));
    }

    if (path === "/experiences") {
      const town = (url.searchParams.get("town") ?? "").trim();
      const category = (url.searchParams.get("category") ?? "").trim();
      return page(lang, "/experiences", t(lang, "nav_experiences"), view.experienceList(lang, town, category));
    }

    if (path.startsWith("/experience/")) {
      const e = experiences.find((x) => x.id === path.slice("/experience/".length));
      const g = e && guides.find((x) => x.id === e.guideId);
      if (!e || !g) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, view.L(lang, e.title, e.titleAr), view.experienceDetail(lang, e, g));
    }

    if (path === "/map") {
      return page(lang, "/map", t(lang, "map_title"), view.mapPage(lang));
    }

    if (path === "/market") {
      const query = clean(url.searchParams.get("q") ?? "", 80);
      const town = url.searchParams.get("town") ?? "";
      const regions = new Set(["Al Mirfa", "Ghayathi", "Liwa", "Elsewhere in Al Dhafra"]);
      return page(lang, "/market", t(lang, "nav_goods"), view.sellerDirectory(lang, sellerProfiles(), query, regions.has(town) ? town : "", true));
    }

    if (path.startsWith("/product/")) {
      const p = products.find((x) => x.id === path.slice("/product/".length));
      const s = p && sellers.find((x) => x.id === p.sellerId);
      if (!p || !s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, view.L(lang, p.name, p.nameAr), view.productDetail(lang, p, s));
    }

    const paymentMatch = path.match(/^\/payment\/(VEC-[A-Z0-9]+)$/);
    if (paymentMatch) {
      const booking = bookingByRef(paymentMatch[1]);
      const experience = booking && experiences.find((item) => item.id === booking.experience_id);
      const guide = booking && guides.find((item) => item.id === booking.guide_id);
      if (!booking || !experience || !guide) return page(lang, "/", "Not found", view.notFound(lang), 404);
      const sessionId = url.searchParams.get("session_id") ?? "";
      if (booking.payment_status === "pending" && sessionId && booking.stripe_session_id === sessionId && await verifyStripeCheckout(sessionId, booking.ref, booking.amount)) {
        markBookingPaid(booking.ref, "stripe", sessionId);
        await notify({ event: "payment_confirmed", ref: booking.ref, visitor: booking.visitor, email: booking.email, passUrl: `${publicOrigin(req)}/pass/${booking.pass_token}`, method: "stripe", amount: booking.amount });
      }
      const refreshed = bookingByRef(booking.ref)!;
      if (refreshed.payment_status === "paid") return back(lang, `/pass/${encodeURIComponent(refreshed.pass_token)}`);
      const notice = url.searchParams.has("cancelled")
        ? (lang === "ar" ? "تم إلغاء الدفع. لم يتم إصدار أي تصريح." : "Checkout was cancelled. No pass has been issued.")
        : sessionId
          ? (lang === "ar" ? "بانتظار تأكيد الدفع من بوابة الدفع." : "Waiting for payment confirmation from the payment provider.")
          : "";
      return page(lang, path, lang === "ar" ? "دفع الجولة" : "Tour payment", view.bookingPayment(lang, refreshed, experience, guide, notice, refreshed.payment_method === "guide_direct" || url.searchParams.get("method") === "direct", LIVE && STRIPE_ENABLED && Boolean(stripeAccountForGuide(guide.id))));
    }

    const passMatch = path.match(/^\/pass\/([a-f0-9]{32})$/i);
    if (passMatch) {
      const booking = bookingByPassToken(passMatch[1]);
      const experience = booking && experiences.find((item) => item.id === booking.experience_id);
      const guide = booking && guides.find((item) => item.id === booking.guide_id);
      if (!booking || !experience || !guide) return page(lang, "/", "Not found", view.notFound(lang), 404);
      if (booking.payment_status !== "paid" && booking.payment_status !== "not_collected") return back(lang, `/payment/${encodeURIComponent(booking.ref)}`);
      const passUrl = `${publicOrigin(req)}/pass/${encodeURIComponent(booking.pass_token)}`;
      const requestedPreference = url.searchParams.get("payment");
      const paymentPreference = requestedPreference === "guide" ? "guide" : "online";
      const passLink = booking.payment_status === "not_collected" ? `${passUrl}?payment=${paymentPreference}` : passUrl;
      const qrDataUrl = await qrToDataURL(passLink, { errorCorrectionLevel: "M", margin: 2, width: 220 });
      return page(lang, path, lang === "ar" ? "تصريح الجولة" : "Tour pass", view.bookingReceipt(lang, booking, experience, guide, qrDataUrl, paymentPreference));
    }

    if (path.startsWith("/receipt/")) {
      const ref = path.slice("/receipt/".length);
      if (ref.startsWith("VEC")) {
        const b = bookingByRef(ref);
        const e = b && experiences.find((x) => x.id === b.experience_id);
        const g = e && guides.find((x) => x.id === e.guideId);
        if (!b || !e || !g) return page(lang, "/", "Not found", view.notFound(lang), 404);
        return back(lang, b.payment_status === "paid" || b.payment_status === "not_collected" ? `/pass/${encodeURIComponent(b.pass_token)}` : `/payment/${encodeURIComponent(b.ref)}`);
      }
      const o = orderByRef(ref);
      const p = o && products.find((x) => x.id === o.product_id);
      const s = p && sellers.find((x) => x.id === p.sellerId);
      if (!o || !p || !s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, o.ref, view.orderReceipt(lang, o, p, s));
    }

    if (path.startsWith("/guide/")) {
      const g = guides.find((x) => x.id === path.slice("/guide/".length));
      if (!g) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, g.name, view.guideDashboard(lang, g, bookingsForGuide(g.id)));
    }

    // Seller ID card with QR code
    if (path.startsWith("/seller/") && path.endsWith("/card")) {
      const sellerId = path.slice("/seller/".length, -"/card".length);
      const s = sellers.find((x) => x.id === sellerId);
      if (!s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      const qrUrl = `${new URL(req.url).origin}/seller/${s.id}`;
      const qrDataUrl = await qrToDataURL(qrUrl);
      return page(lang, path, `${s.name} · ID Card`, view.sellerCard(lang, s, qrDataUrl));
    }

    if (path.startsWith("/seller/")) {
      const s = sellers.find((x) => x.id === path.slice("/seller/".length));
      if (!s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, s.name, view.sellerDashboard(lang, s, ordersForSeller(s.id)));
    }

    if (path === "/impact") {
      return page(lang, "/impact", t(lang, "nav_approach"), view.approach(lang));
    }

    return page(lang, path, "Not found", view.notFound(lang), 404);
  },
});

console.log(`Vector running at http://${server.hostname}:${server.port}`);
if (LIVE) {
  console.log("Mode: LIVE. New bookings and orders are saved and sent to the notify webhook.");
} else {
  console.log(`Mode: DEMO. Live bookings and orders are off (${liveOffReasons().join("; ")}).`);
}
if (!DASH_KEY) console.log("Dashboards are locked until VECTOR_DASHBOARD_KEY is set.");
