/**
 * RUNTIME CONFIGURATION
 * ---------------------
 * Live bookings stay OFF unless every piece is configured:
 *
 *   VECTOR_LIVE=1                turn live bookings on
 *   VECTOR_DASHBOARD_KEY=...     private key for /guide and /seller pages
 *   VECTOR_NOTIFY_WEBHOOK=...    https endpoint that receives each new booking/order
 *
 * Without all three, the site runs in demo mode: forms show a demo receipt,
 * nothing is saved and no one is contacted.
 */
export const DASH_KEY = (process.env.VECTOR_DASHBOARD_KEY ?? "").trim();
export const NOTIFY_WEBHOOK = (process.env.VECTOR_NOTIFY_WEBHOOK ?? "").trim();
export const LIVE_WANTED = process.env.VECTOR_LIVE === "1";
export const LIVE = LIVE_WANTED && DASH_KEY.length > 0 && NOTIFY_WEBHOOK.length > 0;

export function liveOffReasons(): string[] {
  const out: string[] = [];
  if (!LIVE_WANTED) out.push("VECTOR_LIVE is not 1");
  if (!DASH_KEY) out.push("VECTOR_DASHBOARD_KEY is not set");
  if (!NOTIFY_WEBHOOK) out.push("VECTOR_NOTIFY_WEBHOOK is not set");
  return out;
}
