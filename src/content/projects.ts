import type { Text } from "./categories";

/**
 * Dream House jobs, one entry per Instagram post (@dreamhouse.al), best first and categories
 * mixed: the first 3 are the home "Nga punimet tona" (chosen so that no photo repeats on the home page:
 * the hero and the three category tiles use the others). They also feed the Projects page and the
 * gallery on each category page. Sources and sizes: /home/claude/mobileri/dreamhouse/photos/MANIFEST.md.
 * Crops made for the site (no upscaling): blurred fill bands at the edges of CzT2NAdN2Lp,
 * Cy5a9L2Nosm, desk-06 and study-wall-unit-05; leftover logo/footer slivers on CxqXe_aNsn_ and
 * kitchen-white-02; a reflection of a person at the right edge of C7FMdNsNc5G.
 * No post names a neighbourhood, so `area` is null everywhere. None is a 3D render.
 * Left out (TODO(client)): the bathroom (C1iIR4ZNzwq) and the mirror wall (CyIgJTKNSlv) look like
 * a render and a reposted video still; the shoe cabinets (CzLokmTNKrA) have no category.
 * The desk (Cykzvw5tKIm) is in the bedroom category's gallery instead, so this page holds 9 (3x3).
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  /** What the piece is, when the category's singular says too little ("Mur televizori"). */
  title?: Text;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

const ig = (code: string) => `https://www.instagram.com/p/${code}/`;

export const projects: Project[] = [
  {
    photos: ["/photos/projects/CzT2NAdN2Lp.webp"],
    alt: [{ sq: "Mur televizori me dërrasa vertikale në ngjyrë druri, raft librash i hapur dhe mobilje e ulët me sirtarë krem", en: "A TV wall with wood-tone vertical slats, an open bookcase and a low cream cabinet with drawers" }],
    category: "dhoma-ndenje",
    title: { sq: "Mur televizori me raft librash", en: "TV wall with a bookcase" },
    area: null,
    date: { sq: "Nëntor 2023", en: "November 2023" },
    href: ig("CzT2NAdN2Lp"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/CxqXe_aNsn_.webp"],
    alt: [{ sq: "Kuzhinë e bardhë në formë U me dyer me korniza, doreza metalike dhe sipërfaqe pune bezhë", en: "A white U-shaped kitchen with framed doors, metal handles and a beige worktop" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Shtator 2023", en: "September 2023" },
    href: ig("CxqXe_aNsn_"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/study-wall-unit-05.webp"],
    alt: [{ sq: "Mobilje studimi me garderobë me dy dyer kafe të zbehtë, tavolinë pune me sirtarë dhe rafte të bardha në mur", en: "A study unit with a two-door wardrobe in muted brown, a desk with drawers and white wall shelves" }],
    category: "dhoma-gjumi",
    title: { sq: "Garderobë dhe tavolinë studimi", en: "Wardrobe and study desk" },
    area: null,
    date: { sq: "Dhjetor 2023", en: "December 2023" },
    href: ig("C1iJZ0Vtlc1"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/CyOAO_DtMu8.webp"],
    alt: [{ sq: "Mur televizori me panel me damarë si mermer, dërrasa vertikale gri të errët, raft druri me ndriçim dhe mobilje e varur me sirtarë", en: "A TV wall with a marble-look panel, dark grey vertical slats, a lit wooden shelf unit and a wall-hung cabinet with drawers" }],
    category: "dhoma-ndenje",
    title: { sq: "Mur televizori", en: "TV wall" },
    area: null,
    date: { sq: "Tetor 2023", en: "October 2023" },
    href: ig("CyOAO_DtMu8"),
    source: "instagram",
    focus: "50% 45%",
  },
  {
    photos: ["/photos/work/kitchen-dark-09.webp"],
    alt: [{ sq: "Kuzhinë me dyer në ngjyrë të errët, kolonë e veshur me dërrasa vertikale gri dhe vitrinë me raft për shishe vere", en: "A kitchen with dark fronts, a column clad in grey vertical slats and a glass cabinet with a wine rack" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Tetor 2023", en: "October 2023" },
    href: ig("CyflDFRNoFB"),
    source: "instagram",
    focus: "60% 50%",
  },
  {
    photos: ["/photos/projects/C7FMdNsNc5G.webp"],
    alt: [{ sq: "Dhomë gjumi me krevat të veshur me stof rozë të errët, ende pa dyshek, mur me korniza dekorative dhe pasqyrë në formë harku", en: "A bedroom with a dusky pink upholstered bed, not yet with a mattress, a wall with decorative mouldings and an arched mirror" }],
    category: "dhoma-gjumi",
    area: null,
    date: { sq: "Maj 2024", en: "May 2024" },
    href: ig("C7FMdNsNc5G"),
    source: "instagram",
    focus: "50% 60%",
  },
  {
    photos: ["/photos/projects/C6jqUuUtWL3.webp"],
    alt: [{ sq: "Kuzhinë në linjë pa doreza, me dollapë të lartë bezhë-gri, pjesë qendrore gri e errët dhe dysheme druri", en: "A straight handleless kitchen with tall beige-grey units, a dark grey middle section and a wooden floor" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Maj 2024", en: "May 2024" },
    href: ig("C6jqUuUtWL3"),
    source: "instagram",
    focus: "50% 45%",
  },
  {
    photos: ["/photos/projects/Cy5a9L2Nosm.webp"],
    alt: [{ sq: "Mur televizori me veshje guri në tone gri dhe kafe, dërrasa vertikale druri, raft druri dhe mobilje e bardhë e ulët", en: "A TV wall with grey and brown stone cladding, vertical wooden slats, a wooden shelf and a low white cabinet" }],
    category: "dhoma-ndenje",
    title: { sq: "Mur televizori me gur", en: "Stone-clad TV wall" },
    area: null,
    date: { sq: "Tetor 2023", en: "October 2023" },
    href: ig("Cy5a9L2Nosm"),
    source: "instagram",
    focus: "45% 55%",
  },
  {
    photos: ["/photos/work/kitchen-white-02.webp"],
    alt: [{ sq: "Kuzhinë e bardhë në formë L me dyer me korniza, pllaka të bardha në mur dhe sipërfaqe pune gri, gjatë montimit", en: "A white L-shaped kitchen with framed doors, white wall tiles and a grey worktop, during fitting" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Nëntor 2023", en: "November 2023" },
    href: ig("C0JgJiVN1th"),
    source: "instagram",
    focus: "45% 45%",
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
