/**
 * Central site configuration.
 * Contact details, social links, logo paths and metadata live here —
 * update a value once and it changes everywhere on the site.
 */

export const site = {
  name: 'Furkan Concierge',
  url: 'https://furkanconcierge.com',
  city: 'Dubai',
  country: 'Birleşik Arap Emirlikleri',
  countryCode: 'AE',

  contact: {
    /** International format, digits only — used to build wa.me links. */
    whatsappNumber: '971586020299',
    /** Human-readable form shown on the page. */
    whatsappDisplay: '+971 58 602 0299',
    /**
     * Contact email. Leave null until a real inbox exists: the email block and the
     * "E-posta ile gönder" button on /talep stay hidden while this is null.
     */
    email: null as string | null, // e.g. 'hello@furkanconcierge.com'
  },

  /** Legal pages. The privacy consent text on /talep links here once a page exists. */
  legal: {
    privacyPolicyUrl: null as string | null, // e.g. '/gizlilik'
  },

  /** Leave a value as null to hide it. */
  social: {
    instagram: null as string | null, // e.g. 'https://instagram.com/furkanconcierge'
  },

  languages: ['Türkçe', 'English', 'Español'],

  /**
   * Logo files. When a path is set and the file exists in /public/logo,
   * the header and footer use it; otherwise a temporary typographic
   * placeholder is rendered.
   */
  logo: {
    horizontal: null as string | null, // '/logo/furkan-concierge-horizontal.svg' (dark, for light backgrounds)
    horizontalLight: null as string | null, // '/logo/furkan-concierge-light.svg' (light, for dark backgrounds)
    monogram: null as string | null, // '/logo/fc-monogram.svg'
  },
} as const;

/** Build a WhatsApp deep link, optionally with a prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
