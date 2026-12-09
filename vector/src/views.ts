/**
 * VIEWS
 * -----
 * The HTML is split into three modules, joined here so callers
 * still import everything from "./views":
 *
 *   html.ts        escaping, money format, layout, cards
 *   pages.ts       the visitor pages
 *   dashboards.ts  receipts, guide and seller dashboards, impact
 */
export * from "./html";
export * from "./pages";
export * from "./dashboards";
