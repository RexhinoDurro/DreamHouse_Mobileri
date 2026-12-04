/**
 * Business facts in one place: Dream House Mobileri, Tirana. Sources (read 4 Dec 2026): the Google
 * Maps listing, Instagram @dreamhouse.al (bio, posts, the business card and the shop front shown
 * there). See /home/claude/mobileri/dreamhouse/FACTS.md. Unknown values stay null: null hides
 * them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  /** The name on the sign and the logo (DH, DREAM HOUSE, MOBILERI). */
  name: "Dream House Mobileri",
  /** The name on Google Maps (same). */
  legalName: "Dream House Mobileri",

  // TODO(client): the domain (set NEXT_PUBLIC_SITE_URL in docker-compose.yml).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dreamhousemobileri.direktmarketing.dev",

  contact: {
    // Google Maps, the Instagram bio and the business card.
    phoneDisplay: "+355 68 203 3596",
    phoneHref: "tel:+355682033596",
    // TODO(client): WhatsApp. The 2023 business card lists 069 635 5135 for WhatsApp; some posts
    // show the main number with a WhatsApp icon. The site uses the main number until confirmed.
    whatsapp: "355682033596",
    // TODO(client): mdreamhouse22@gmail.com appeared on a July 2023 post; hidden until confirmed current.
    email: null as string | null,
  },

  address: {
    // TODO(client): the street number (Street View suggests 4, not confirmed).
    street: "Rruga Mihal Duri",
    area: null as string | null,
    city: "Tiranë",
    postalCode: "1000" as string | null,
    country: "AL",
    // The pin on the Google Maps listing (plus code 8RH7+P3 Tiranë).
    lat: 41.3292735,
    lng: 19.8126265,
  },

  /** Google Maps and the Instagram bio: open every day, 08:30 to 18:00. */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:30", closes: "18:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /**
   * Google Maps. The listing has one rating (5.0) and no review text, so nothing is shown:
   * rating and reviewCount stay null until there are enough reviews.
   */
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x1350310becc64531:0x71b3cbfb658f6501",
    embedUrl: "https://www.google.com/maps?q=41.3292735,19.8126265&z=17&output=embed",
  },

  /**
   * Accounts the store runs. TODO(client): the Facebook page "Dream House Mobileri" (on the
   * business card; its address was not found, so it is not linked).
   */
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/dreamhouse.al/", handle: "@dreamhouse.al" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
