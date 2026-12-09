/**
 * PILOT CONTENT
 * -------------
 * The single place the pilot data lives, split by kind:
 *
 *   types.ts           the shape of a guide, walk, seller and product
 *   data-people.ts     the guides and the sellers
 *   data-listings.ts   the walks and the products
 *
 * Everything imports from this file, so nothing else changes when the
 * real names arrive.
 */
export type { Guide, Experience, Seller, Product } from "./types";
export { guides, sellers } from "./data-people";
export { experiences, products } from "./data-listings";
