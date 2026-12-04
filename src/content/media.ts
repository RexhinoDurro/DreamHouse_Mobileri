import type { Text } from "./categories";

/**
 * Photos that are not category or project photos: Dream House Mobileri's own, from Instagram
 * @dreamhouse.al (the Google listing has none). See photos/MANIFEST.md in the research folder.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening. Which variant shows is `config.hero` (src/content/config.ts). */
export const hero = {
  /** The best room photo: the handleless grey kitchen (post C6jqUuUtWL3, May 2024), 1080x1350. */
  photo: {
    src: "/photos/projects/C6jqUuUtWL3.webp",
    alt: {
      sq: "Kuzhinë në linjë pa doreza, me dollapë të lartë bezhë-gri, pjesë qendrore gri e errët dhe dysheme druri",
      en: "A straight handleless kitchen with tall beige-grey units, a dark grey middle section and a wooden floor",
    },
    focus: "50% 50%",
  } as Photo,
  /** The category the photo shows: the caption under it links there (null = caption without link). */
  category: "kuzhina" as string | null,
  /** Not used ("split" hero). */
  portraits: [] as Photo[],
};

/** The shop. */
export const shop = {
  /** The showroom front on Rruga Mihal Duri at night (post CuPpd8Bu3_Q, July 2023), 960x790. */
  front: {
    src: "/photos/shop/storefront-night-01.webp",
    alt: {
      sq: "Showroom-i Dream House Mobileri në mbrëmje: tabela e ndriçuar me logon DH dhe vitrina prej xhami",
      en: "The Dream House Mobileri showroom in the evening: the lit DH sign and the glass front",
    },
    focus: "50% 50%",
  } as Photo,
  /** About page showroom row: none yet. TODO(client): photos of the showroom inside. */
  showroom: [] as Photo[],
  /** Own workshop not stated (TODO(client)). */
  workshop: [] as Photo[],
};

/** Optional photo per process step on the How-we-work page (same order as `process.steps`); none match. */
export const processPhotos: (Photo | null)[] = [null, null, null];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
