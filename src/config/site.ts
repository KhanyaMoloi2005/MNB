/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MNB PROJECTS — SITE CONFIGURATION
 *  Single place to update company details. Anything set to `null` is shown on
 *  the website as a clearly marked placeholder ("to be confirmed") or hidden
 *  (e.g. the WhatsApp button, map, social links) until a real value is added.
 *
 *  Do NOT enter information that has not been confirmed by the company.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface SiteConfig {
  name: string;
  tradingName: string;
  legalName: string;
  established: string;
  country: string;
  founder: { name: string; title: string };
  contact: {
    /** e.g. "info@yourdomain.co.za" */
    email: string | null;
    /** Display format, e.g. "+27 11 000 0000" */
    phone: string | null;
    /** International format, digits only, no "+" — e.g. "27820000000". Enables WhatsApp buttons. */
    whatsapp: string | null;
    /** Full physical address lines */
    address: string[] | null;
    /** Provinces / regions served, e.g. ["Gauteng", "Mpumalanga"] */
    operatingLocations: string[] | null;
    /** e.g. "Monday – Friday, 07:00 – 17:00" */
    hours: string | null;
  };
  registration: {
    companyRegistrationNumber: string | null;
    vatNumber: string | null;
    cidbGrading: string | null;
    bbbeeLevel: string | null;
  };
  social: {
    linkedin: string | null;
    facebook: string | null;
    instagram: string | null;
    x: string | null;
  };
  /**
   * Form submission endpoint that accepts a JSON POST (e.g. Formspree, Web3Forms,
   * Basin, or a custom API). While null, the contact form validates input but
   * clearly tells visitors that online submission is not yet active.
   */
  formEndpoint: string | null;
  /** Google Maps embed URL (the `src` of the iframe from Google Maps → Share → Embed a map). */
  mapEmbedUrl: string | null;
}

export const site: SiteConfig = {
  name: 'MNB Projects',
  tradingName: 'MNB Projects (Pty) Ltd',
  legalName: 'Melvin Nkosi Bhembe Projects (Pty) Ltd',
  established: 'April 2026',
  country: 'South Africa',
  founder: { name: 'Melvin Nkosi Bhembe', title: 'Founder & Director' },
  contact: {
    email: null,
    phone: null,
    whatsapp: null,
    address: null,
    operatingLocations: null,
    hours: null,
  },
  registration: {
    companyRegistrationNumber: null,
    vatNumber: null,
    cidbGrading: null,
    bbbeeLevel: null,
  },
  social: {
    linkedin: null,
    facebook: null,
    instagram: null,
    x: null,
  },
  formEndpoint: null,
  mapEmbedUrl: null,
};

export const whatsappLink = (message = 'Hello MNB Projects, I would like to enquire about your services.') =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`
    : null;

export const telLink = () => (site.contact.phone ? `tel:${site.contact.phone.replace(/[^\d+]/g, '')}` : null);
export const mailLink = () => (site.contact.email ? `mailto:${site.contact.email}` : null);

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/', children: true },
  { label: 'Industries', href: '/industries/' },
  { label: 'Contact', href: '/contact/' },
] as const;
