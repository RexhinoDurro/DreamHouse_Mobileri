import type { Text } from "./categories";

/**
 * Google reviews quoted on the site, word for word (blueprint §2.6).
 *
 * Dream House: none (one Google rating, no text). Add reviews ONLY from FACTS.md (real texts from the Google Maps listing), with
 * the reviewer's first name and initial as Google shows it, the stars and the month and year.
 * `lang` is the language the review is written in; never translate it silently (if an English
 * version is needed, add " (përkthyer)" / "(translated)" yourself). Fewer than 3 = no reviews
 * block anywhere. The template ships empty: never invent or paraphrase a review.
 */
export type Review = { name: string; lang: "sq" | "en"; text: string; stars: number; date: Text | null };

export const reviews: Review[] = [];
