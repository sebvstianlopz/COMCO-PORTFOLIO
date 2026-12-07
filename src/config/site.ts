/**
 * Everything COMCO may need to change without touching layout lives here.
 */
export const site = {
  name: 'COMCO',
  email: 'ce@comco.digital',
  /**
   * WhatsApp number in international format, digits only (e.g. "17875551234").
   * PLACEHOLDER until COMCO supplies the real number.
   */
  whatsapp: '10000000000',
  whatsappIsPlaceholder: true,
  /**
   * The owner, shown on the About page. PLACEHOLDER: leave empty until COMCO confirms
   * the name and title; the lines are hidden while empty.
   */
  owner: {
    name: '',
    role: { en: '', es: '' },
  },
  instagram: {
    misraices: 'cafemisraices',
    pidekeai: 'pidekeai',
    monarca: 'monarcafit',
    /** PLACEHOLDER: the deck shows "@trompo's", which is not a valid handle. Confirm with COMCO. */
    trompos: 'trompos',
  },
} as const;

export const igUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
/** True once the real WhatsApp number is set. Until then no WhatsApp link is rendered. */
export const waReady = !site.whatsappIsPlaceholder;
export const waUrl = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
