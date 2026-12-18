import { Database } from "bun:sqlite";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const dbPath = process.env.VECTOR_DB ?? join(import.meta.dir, "..", "data", "vector.db");
mkdirSync(dirname(dbPath), { recursive: true });

export const db = new Database(dbPath, { create: true });
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  experience_id TEXT NOT NULL,
  guide_id TEXT NOT NULL,
  visitor TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  people INTEGER NOT NULL,
  trip_date TEXT NOT NULL,
  amount INTEGER NOT NULL,
  note TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  payment_method TEXT,
  stripe_session_id TEXT,
  paid_at TEXT,
  pass_token TEXT UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  product_id TEXT NOT NULL,
  seller_id TEXT NOT NULL,
  buyer TEXT NOT NULL,
  email TEXT NOT NULL,
  qty INTEGER NOT NULL,
  amount INTEGER NOT NULL,
  address TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS seller_profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  town TEXT NOT NULL,
  offerings TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  created_at TEXT NOT NULL
);
`);

const bookingColumns = db.query("PRAGMA table_info(bookings)").all() as Array<{ name: string }>;
if (!bookingColumns.some((column) => column.name === "payment_status")) db.exec("ALTER TABLE bookings ADD COLUMN payment_status TEXT NOT NULL DEFAULT 'pending'");
if (!bookingColumns.some((column) => column.name === "payment_method")) db.exec("ALTER TABLE bookings ADD COLUMN payment_method TEXT");
if (!bookingColumns.some((column) => column.name === "stripe_session_id")) db.exec("ALTER TABLE bookings ADD COLUMN stripe_session_id TEXT");
if (!bookingColumns.some((column) => column.name === "paid_at")) db.exec("ALTER TABLE bookings ADD COLUMN paid_at TEXT");
if (!bookingColumns.some((column) => column.name === "pass_token")) {
  db.exec("ALTER TABLE bookings ADD COLUMN pass_token TEXT");
  const unassignedPasses = db.query("SELECT id FROM bookings WHERE pass_token IS NULL").all() as Array<{ id: number }>;
  const setPassToken = db.query("UPDATE bookings SET pass_token = ? WHERE id = ?");
  for (const row of unassignedPasses) setPassToken.run(randomUUID().replaceAll("-", ""), row.id);
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS bookings_pass_token_unique ON bookings(pass_token)");
}

const profileColumns = db.query("PRAGMA table_info(seller_profiles)").all() as Array<{ name: string }>;
if (!profileColumns.some((column) => column.name === "offerings")) {
  db.exec("ALTER TABLE seller_profiles ADD COLUMN offerings TEXT NOT NULL DEFAULT ''");
}

export type SellerProfile = {
  id: string;
  name: string;
  category: string;
  town: string;
  offerings: string;
  description: string;
  created_at: string;
};

export function createSellerProfile(input: {
  name: string;
  category: string;
  town: string;
  offerings: string;
  description: string;
}): SellerProfile {
  for (let attempt = 0; attempt < 5; attempt++) {
    const id = `VEC-${randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
    try {
      return db
        .query(
          `INSERT INTO seller_profiles (id, name, category, town, offerings, description, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *`
        )
        .get(id, input.name, input.category, input.town, input.offerings, input.description, new Date().toISOString()) as SellerProfile;
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes("UNIQUE constraint failed")) throw error;
    }
  }
  throw new Error("Could not allocate a seller ID");
}

export function sellerProfileById(id: string): SellerProfile | null {
  return (db.query("SELECT * FROM seller_profiles WHERE id = ?").get(id) as SellerProfile) ?? null;
}

export function sellerProfiles(): SellerProfile[] {
  return db.query("SELECT * FROM seller_profiles ORDER BY created_at DESC").all() as SellerProfile[];
}

export type Booking = {
  id: number;
  ref: string;
  experience_id: string;
  guide_id: string;
  visitor: string;
  email: string;
  phone: string | null;
  people: number;
  trip_date: string;
  amount: number;
  note: string | null;
  payment_status: "pending" | "paid" | "not_collected";
  payment_method: string | null;
  stripe_session_id: string | null;
  paid_at: string | null;
  pass_token: string;
  created_at: string;
};

export type Order = {
  id: number;
  ref: string;
  product_id: string;
  seller_id: string;
  buyer: string;
  email: string;
  qty: number;
  amount: number;
  address: string;
  created_at: string;
};

function ref(prefix: string): string {
  const chars = "ACDEFGHJKLMNPQRTUVWXY3456789";
  let out = "";
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}

export function createBooking(input: {
  experienceId: string;
  guideId: string;
  visitor: string;
  email: string;
  phone: string;
  people: number;
  tripDate: string;
  amount: number;
  note: string;
}): Booking {
  const row = db
    .query(
      `INSERT INTO bookings (ref, experience_id, guide_id, visitor, email, phone, people, trip_date, amount, note, pass_token, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`
    )
    .get(
      ref("VEC"),
      input.experienceId,
      input.guideId,
      input.visitor,
      input.email,
      input.phone,
      input.people,
      input.tripDate,
      input.amount,
      input.note,
      randomUUID().replaceAll("-", ""),
      new Date().toISOString()
    ) as Booking;
  return row;
}

export function markBookingPaid(bookRef: string, method: "guide_direct" | "stripe", stripeSessionId?: string): Booking | null {
  return (db.query(
    `UPDATE bookings
     SET payment_status = 'paid', payment_method = ?, stripe_session_id = COALESCE(?, stripe_session_id), paid_at = COALESCE(paid_at, ?)
     WHERE ref = ? AND payment_status = 'pending'
     RETURNING *`
  ).get(method, stripeSessionId ?? null, new Date().toISOString(), bookRef) as Booking | null) ?? bookingByRef(bookRef);
}

export function setStripeSession(bookRef: string, sessionId: string): boolean {
  return db.query("UPDATE bookings SET stripe_session_id = ?, payment_method = 'stripe' WHERE ref = ? AND payment_status = 'pending'").run(sessionId, bookRef).changes > 0;
}

export function chooseGuidePayment(bookRef: string): boolean {
  return db.query("UPDATE bookings SET payment_method = 'guide_direct' WHERE ref = ? AND payment_status = 'pending'").run(bookRef).changes > 0;
}

export function setBookingNoCharge(bookRef: string): Booking | null {
  return (db.query(
    `UPDATE bookings SET payment_status = 'not_collected', payment_method = 'no_charge'
     WHERE ref = ? AND payment_status = 'pending' RETURNING *`
  ).get(bookRef) as Booking | null) ?? bookingByRef(bookRef);
}

export function createOrder(input: {
  productId: string;
  sellerId: string;
  buyer: string;
  email: string;
  qty: number;
  amount: number;
  address: string;
}): Order {
  return db
    .query(
      `INSERT INTO orders (ref, product_id, seller_id, buyer, email, qty, amount, address, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`
    )
    .get(
      ref("ORD"),
      input.productId,
      input.sellerId,
      input.buyer,
      input.email,
      input.qty,
      input.amount,
      input.address,
      new Date().toISOString()
    ) as Order;
}

export function bookingByRef(bookRef: string): Booking | null {
  return (db.query("SELECT * FROM bookings WHERE ref = ?").get(bookRef) as Booking) ?? null;
}

export function bookingByPassToken(passToken: string): Booking | null {
  return (db.query("SELECT * FROM bookings WHERE pass_token = ?").get(passToken) as Booking) ?? null;
}

export function orderByRef(orderRef: string): Order | null {
  return (db.query("SELECT * FROM orders WHERE ref = ?").get(orderRef) as Order) ?? null;
}

export function bookingsForGuide(guideId: string): Booking[] {
  return db
    .query("SELECT * FROM bookings WHERE guide_id = ? ORDER BY trip_date ASC, id ASC")
    .all(guideId) as Booking[];
}

export function ordersForSeller(sellerId: string): Order[] {
  return db
    .query("SELECT * FROM orders WHERE seller_id = ? ORDER BY id DESC")
    .all(sellerId) as Order[];
}

export function totals() {
  const b = db
    .query("SELECT COUNT(*) AS n, COALESCE(SUM(people), 0) AS guests, COALESCE(SUM(amount), 0) AS aed FROM bookings")
    .get() as { n: number; guests: number; aed: number };
  const o = db
    .query("SELECT COUNT(*) AS n, COALESCE(SUM(amount), 0) AS aed FROM orders")
    .get() as { n: number; aed: number };
  return {
    bookings: b.n,
    guests: b.guests,
    toGuides: b.aed,
    orders: o.n,
    toSellers: o.aed,
  };
}
