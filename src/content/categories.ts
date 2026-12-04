/**
 * Product categories of Dream House Mobileri. Each one gets its own page at
 * /[lang]/products/[slug], a tile on the home and Products pages, a choice in the quote form and a
 * filter on the Projects page.
 *
 * Only what the store's own Instagram photos show, with at least 3 usable photos each: kitchens
 * (4), living rooms / TV walls (3), bedrooms and study corners (3). The store's captions also name
 * bathrooms and children's bedrooms ("dhomë gjumi për fëmijë"); bathrooms have no usable own photo
 * yet (TODO(client)). Texts are from FACTS.md: made to order ("sipas porosisë"), models and colour
 * combinations to fit the space. No prices, times, guarantees or materials (none stated).
 */
import type { Locale } from "@/i18n/config";

export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

export const categories: Category[] = [
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Made-to-order kitchens in Tirana" },
    short: { sq: "Pa doreza, klasike me korniza ose në ngjyra të errëta.", en: "Handleless, classic with framed doors, or in dark finishes." },
    intro: {
      sq: "Kuzhina sipas porosisë suaj, me modelin dhe kombinimin e ngjyrave që i përshtatet hapësirës. Këtu janë disa nga kuzhinat që kemi punuar.",
      en: "Kitchens made to your order, in the model and colour combination that suits the space. Here are some of the kitchens we have made.",
    },
    photo: "/photos/work/kitchen-dark-09.webp",
    photoAlt: {
      sq: "Kuzhinë me dyer në ngjyrë të errët, kolonë e veshur me dërrasa vertikale gri dhe vitrinë me raft për shishe vere",
      en: "A kitchen with dark fronts, a column clad in grey vertical slats and a glass cabinet with a wine rack",
    },
    focus: "72% 50%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-ndenje",
    title: { sq: "Dhoma ndenjeje", en: "Living rooms" },
    item: { sq: "Dhomë ndenjeje", en: "Living room" },
    seoTitle: { sq: "Mure televizori dhe mobilje për dhomën e ndenjes në Tiranë", en: "TV walls and living room furniture in Tirana" },
    short: { sq: "Mure televizori me panele, dërrasa druri dhe rafte me ndriçim.", en: "TV walls with panels, wooden slats and lit shelves." },
    intro: {
      sq: "Mure televizori dhe mobilje për dhomën e ndenjes, sipas hapësirës dhe ngjyrave që zgjidhni: panele, dërrasa vertikale, rafte dhe ndriçim.",
      en: "TV walls and living room furniture made for the space and in the colours you choose: panels, vertical slats, shelves and lighting.",
    },
    photo: "/photos/projects/CyOAO_DtMu8.webp",
    photoAlt: {
      sq: "Mur televizori me panel me damarë si mermer, dërrasa vertikale gri të errët, raft druri me ndriçim dhe mobilje e varur me sirtarë",
      en: "A TV wall with a marble-look panel, dark grey vertical slats, a lit wooden shelf unit and a wall-hung cabinet with drawers",
    },
    focus: "50% 45%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi dhe studimi", en: "Bedrooms and study corners" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi, garderoba dhe tavolina studimi me porosi në Tiranë", en: "Bedrooms, wardrobes and study desks made to order in Tirana" },
    short: { sq: "Krevate të veshura, garderoba dhe kënde studimi.", en: "Upholstered beds, wardrobes and study corners." },
    intro: {
      sq: "Dhoma gjumi, edhe për fëmijë, dhe kënde studimi sipas porosisë suaj: krevate të veshura, garderoba, tavolina pune dhe rafte, në ngjyrat që i shkojnë dhomës.",
      en: "Bedrooms, children's rooms included, and study corners made to your order: upholstered beds, wardrobes, desks and shelves, in colours that suit the room.",
    },
    photo: "/photos/projects/C7FMdNsNc5G.webp",
    photoAlt: {
      sq: "Dhomë gjumi me krevat të veshur me stof rozë të errët, ende pa dyshek, mur me korniza dekorative dhe pasqyrë në formë harku",
      en: "A bedroom with a dusky pink upholstered bed, not yet with a mattress, a wall with decorative mouldings and an arched mirror",
    },
    focus: "50% 62%",
    options: [],
    gallery: [
      {
        src: "/photos/work/desk-06.webp",
        alt: { sq: "Tavolinë pune në ngjyrë druri me ndarje anësore, me kompjuter mbi të", en: "A wood-tone desk with a side compartment and a computer on it" },
        focus: "50% 45%",
      },
    ],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
