/**
 * RUNTIME CONFIGURATION
 * ---------------------
 * Live bookings require the first three settings below. Payment settings are separate:
 *
 *   VECTOR_LIVE=1                turn live bookings on
 *   VECTOR_DASHBOARD_KEY=...     private key for /guide and /seller pages
 *   VECTOR_NOTIFY_WEBHOOK=...    https endpoint that receives each new booking/order
 *   STRIPE_SECRET_KEY=...        Stripe platform secret key for Checkout
 *   STRIPE_WEBHOOK_SECRET=...    Stripe signing secret for /stripe/webhook
 *   VECTOR_STRIPE_ACCOUNT_G1=... connected account for tour assistant g1 (repeat per guide)
 *   VECTOR_ACCEPT_PAYMENTS=1     explicitly enable direct/online money movement
 *
 * Without the three live settings, server booking and order submissions are rejected.
 * Static visit forms can display a local pass without saving a booking.
 * Money movement stays disabled unless VECTOR_ACCEPT_PAYMENTS=1.
 */
export const DASH_KEY = (process.env.VECTOR_DASHBOARD_KEY ?? "").trim();
export const NOTIFY_WEBHOOK = (process.env.VECTOR_NOTIFY_WEBHOOK ?? "").trim();
// Keep money movement disabled until the owner explicitly enables it.
export const PAYMENTS_ENABLED = process.env.VECTOR_ACCEPT_PAYMENTS === "1";
export const STRIPE_SECRET_KEY = (process.env.STRIPE_SECRET_KEY ?? "").trim();
export const STRIPE_WEBHOOK_SECRET = (process.env.STRIPE_WEBHOOK_SECRET ?? "").trim();
export const STRIPE_ENABLED = PAYMENTS_ENABLED && STRIPE_SECRET_KEY.startsWith("sk_") && STRIPE_WEBHOOK_SECRET.startsWith("whsec_");
export function stripeAccountForGuide(guideId: string): string {
  const key = `VECTOR_STRIPE_ACCOUNT_${guideId.replace(/[^a-z0-9]/gi, "").toUpperCase()}`;
  return (process.env[key] ?? "").trim();
}
export const LIVE_WANTED = process.env.VECTOR_LIVE === "1";
export const LIVE = LIVE_WANTED && DASH_KEY.length > 0 && NOTIFY_WEBHOOK.length > 0;

export function liveOffReasons(): string[] {
  const out: string[] = [];
  if (!LIVE_WANTED) out.push("VECTOR_LIVE is not 1");
  if (!DASH_KEY) out.push("VECTOR_DASHBOARD_KEY is not set");
  if (!NOTIFY_WEBHOOK) out.push("VECTOR_NOTIFY_WEBHOOK is not set");
  return out;
}
