/**
 * The moving strip under the home opening: brands or materials the store works with.
 *
 * Dream House names no brands in its posts, so the strip is empty (and off in config). Empty array = the strip disappears. `logo` stays null unless the brand's official
 * logo file is supplied; never redraw a brand's logo, names are set in type.
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
