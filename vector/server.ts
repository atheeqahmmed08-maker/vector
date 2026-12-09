import { join } from "node:path";
import { experiences, guides, products, sellers } from "./src/content";
import { readLang, type Lang } from "./src/i18n";
import {
  bookingByRef,
  bookingsForGuide,
  createBooking,
  createOrder,
  orderByRef,
  ordersForSeller,
  totals,
} from "./src/db";
import * as view from "./src/views";

const SAMPLE = process.env.VECTOR_SAMPLE !== "0";
const PORT = Number(process.env.VECTOR_PORT ?? 3000);
const PUBLIC = join(import.meta.dir, "public");

const html = (body: string, status = 200) =>
  new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });

function page(lang: Lang, path: string, title: string, body: string, status = 200) {
  return html(view.layout(lang, { title, sample: SAMPLE, path }, body), status);
}

function back(lang: Lang, to: string) {
  const sep = to.includes("?") ? "&" : "?";
  return new Response(null, { status: 303, headers: { location: `${to}${sep}lang=${lang}` } });
}

const server = Bun.serve({
  port: PORT,
  hostname: process.env.HOST ?? "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    const lang = readLang(url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const t = totals();

    // static
    if (path === "/style.css") {
      return new Response(Bun.file(join(PUBLIC, "style.css")), {
        headers: { "content-type": "text/css; charset=utf-8" },
      });
    }

    if (req.method === "POST") {
      const form = await req.formData();
      const str = (k: string) => String(form.get(k) ?? "").trim();

      if (path === "/book") {
        const e = experiences.find((x) => x.id === str("experienceId"));
        const g = e && guides.find((x) => x.id === e.guideId);
        if (!e || !g) return page(lang, "/", "Not found", view.notFound(lang), 404);
        const visitor = str("visitor");
        const email = str("email");
        if (!visitor || !email) return back(lang, `/experience/${e.id}`);
        const people = Math.min(Math.max(Number(str("people")) || 1, 1), e.groupMax);
        const booking = createBooking({
          experienceId: e.id,
          guideId: g.id,
          visitor,
          email,
          phone: str("phone"),
          people,
          tripDate: str("date") || new Date().toISOString().slice(0, 10),
          amount: people * e.price,
          note: str("note"),
        });
        return back(lang, `/receipt/${booking.ref}`);
      }

      if (path === "/order") {
        const p = products.find((x) => x.id === str("productId"));
        const s = p && sellers.find((x) => x.id === p.sellerId);
        if (!p || !s) return page(lang, "/", "Not found", view.notFound(lang), 404);
        const buyer = str("buyer");
        const email = str("email");
        if (!buyer || !email) return back(lang, `/product/${p.id}`);
        const qty = Math.min(Math.max(Number(str("qty")) || 1, 1), 20);
        const order = createOrder({
          productId: p.id,
          sellerId: s.id,
          buyer,
          email,
          qty,
          amount: qty * p.price,
          address: str("address") || "—",
        });
        return back(lang, `/receipt/${order.ref}`);
      }

      return page(lang, "/", "Not found", view.notFound(lang), 404);
    }

    if (path === "/") {
      return page(lang, "/", "Home", view.home(lang, { toGuides: t.toGuides, toSellers: t.toSellers }));
    }

    if (path === "/experiences") {
      return page(lang, "/experiences", "Walks", view.experienceList(lang));
    }

    if (path.startsWith("/experience/")) {
      const e = experiences.find((x) => x.id === path.slice("/experience/".length));
      const g = e && guides.find((x) => x.id === e.guideId);
      if (!e || !g) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, e.title, view.experienceDetail(lang, e, g));
    }

    if (path === "/market") {
      return page(lang, "/market", "Market", view.market(lang));
    }

    if (path.startsWith("/product/")) {
      const p = products.find((x) => x.id === path.slice("/product/".length));
      const s = p && sellers.find((x) => x.id === p.sellerId);
      if (!p || !s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, p.name, view.productDetail(lang, p, s));
    }

    if (path.startsWith("/receipt/")) {
      const ref = path.slice("/receipt/".length);
      if (ref.startsWith("VEC")) {
        const b = bookingByRef(ref);
        const e = b && experiences.find((x) => x.id === b.experience_id);
        const g = e && guides.find((x) => x.id === e.guideId);
        if (!b || !e || !g) return page(lang, "/", "Not found", view.notFound(lang), 404);
        return page(lang, path, b.ref, view.bookingReceipt(lang, b, e, g));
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

    if (path.startsWith("/seller/")) {
      const s = sellers.find((x) => x.id === path.slice("/seller/".length));
      if (!s) return page(lang, "/", "Not found", view.notFound(lang), 404);
      return page(lang, path, s.name, view.sellerDashboard(lang, s, ordersForSeller(s.id)));
    }

    if (path === "/impact") {
      return page(lang, "/impact", "Impact", view.impact(lang, t));
    }

    return page(lang, path, "Not found", view.notFound(lang), 404);
  },
});

console.log(`Vector running at http://${server.hostname}:${server.port}`);
