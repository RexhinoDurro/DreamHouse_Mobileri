import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list on the home, Products and category pages.
 *
 * Dream House names no materials, finishes or fittings in its posts (only features such as soft-close
 * hinges and a multifunction sink), so the list is empty and the section is off. TODO(client).
 * Empty array = the section disappears. `photo` is optional (a close-up from the store's own
 * photos, e.g. a sample board); without photos the list is text only.
 * `categories` limits an entry to those category pages (omit = shown everywhere).
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
