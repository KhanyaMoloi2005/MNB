# MNB Projects (Pty) Ltd — Corporate Website

Corporate website for **Melvin Nkosi Bhembe Projects (Pty) Ltd**, trading as **MNB Projects**: a South African
integrated services company offering Logistics & Transport, Plant Hire, Maintenance and Construction.

Built with [Astro](https://astro.build) as a fast, static, SEO-friendly site. There is no database and no server to
maintain, and the site can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel).

## Quick start

```bash
npm install
npm run dev       # local development at http://localhost:4321
npm run build     # production build into ./dist
npm run preview   # preview the production build
```

Node 18.20+ (Node 20 or 22 recommended).

## Updating company details (one file)

All contact, registration and integration details live in **`src/config/site.ts`**. Any value left as `null` is either
shown as a clearly marked placeholder (e.g. *[Email address to be confirmed]*) or hidden until supplied:

| Setting | Effect when filled in |
| --- | --- |
| `contact.email` | Shown in footer and contact page, and enables the "Open in email app" fallback on the form |
| `contact.phone` | Shown as a click-to-call link |
| `contact.whatsapp` | Enables the floating WhatsApp button and WhatsApp links (format: `27821234567`) |
| `contact.address`, `operatingLocations`, `hours` | Shown on the contact page and in the footer |
| `registration.*` | Company reg. no., VAT, CIDB grading and B-BBEE status on the About page and in the footer |
| `social.*` | Turns the greyed-out social icons into live links |
| `formEndpoint` | Activates real form submission (see below) |
| `mapEmbedUrl` | Adds a Google Map below the contact form |

Set the environment variable `SITE_URL` (e.g. `https://www.yourdomain.co.za`) at build time to enable canonical URLs,
absolute Open Graph URLs and a populated `sitemap.xml`.

### Contact form

The form validates every field in the browser. **Until `formEndpoint` is set, submissions are not sent anywhere**, and
the visitor is told so clearly: they see "Your enquiry has not been sent" and can copy their message. To activate it,
create a form endpoint with a service such as Formspree, Web3Forms or Basin (or your own API) that accepts a JSON
`POST`, and paste its URL into `formEndpoint`. Fields sent: `fullName`, `company`, `email`, `phone`, `service`,
`location`, `message`.

### Google Map

Google Maps → search the address → **Share → Embed a map** → copy only the `src="…"` URL into `mapEmbedUrl`.

## Project structure

```
src/
  config/site.ts         ← company details, placeholders, integrations
  data/services.ts       ← the four service divisions (content + images)
  data/industries.ts     ← industries served
  components/            ← Header, Footer, PageIntro, Close, ContactForm, Photo, Logo…
  layouts/BaseLayout.astro  ← <head>, SEO meta, Open Graph, JSON-LD, fonts
  pages/                 ← Home, About, Services (+ 4 division pages), Industries, Contact, Privacy, 404
  styles/global.css      ← design tokens and base styles (colours, type, spacing, buttons)
  assets/brand/          ← logo badge (from images/Logo.jpg, background outside the diamond made transparent)
  assets/photos/         ← optimised photography (served as WebP with responsive sizes)
images/                  ← original uploads (unchanged)
public/                  ← favicons, web manifest, social share image
```

## Design

The design is deliberately simple: white space, one typeface and one accent colour, so the photographs carry the
page. It was redesigned against four anti-"AI look" design skills: Impeccable, Hallmark, Unslop and Taste. The
house rules, so future edits stay consistent:

- **One typeface:** IBM Plex Sans (weights 400–600). Hierarchy comes from size, not heavy weights.
- **One accent:** the logo's red, used only for the primary button. Everything else is warm grey on near-white.
- **Photographs at full strength:** no dark overlays, no captions, no filters on top of them.
- **No decoration:** no eyebrow labels in spaced-out capitals, no numbered badges (01/02), no icon tiles, no
  gradients, no glows, no card grids.
- **Lists are plain text rows** separated by hairlines.
- **Motion:** the page intro fades in once on load; nothing animates on scroll. Disabled for reduced-motion users.
- **Tokens:** every colour and size is a variable in `src/styles/global.css`. Change them there, not inline.

## Imagery

* **Company photos** (`images/WhatsApp Image …`): 12 of the 15 uploads are used. They were colour-graded, gently
  upscaled and sharpened. Two third-party phone-number stickers (on a low-bed trailer and a truck door) were softly
  blurred. Three were left out: one shows a third-party company name and number prominently, one shows a masked
  person, and one is a night shot of a fuel forecourt.
* **Stock photos** fill gaps where no company photo existed (maintenance, open-pit mining, property development,
  industrial plant, civil works). They come from Unsplash under the
  [Unsplash Licence](https://unsplash.com/license), which permits free commercial use without attribution:
  `open-pit-mine` (1523848309072), `earthworks-aerial` (1517089596392), `rebar-crew` (1504307651254),
  `electrical-maintenance` (1621905251189), `roofing` (1632759145351), `towers-construction` (1565008447742),
  `industrial-plant` (1513828583688), `site-team-slab` (1541888946425), `truck-highway` (1601584115197).

No image is captioned or described as MNB Projects' own fleet, project or client. Replace stock photos with real
company photography as it becomes available. Put new files in `src/assets/photos/` and update the import.

## Content principles

The site intentionally does **not** claim clients, completed projects, testimonials, fleet sizes, certifications, CIDB
grading, B-BBEE level, awards or contact details. Future goals (e.g. Southern African growth) are presented as
objectives, not achievements.

## Information still needed from the company

- [ ] Company email address, telephone and WhatsApp number
- [ ] Physical address (enables Google Map), operating regions and office hours
- [ ] Company registration number and VAT number
- [ ] CIDB grading and B-BBEE status (if applicable)
- [ ] Director's portrait photograph, biography, qualifications and experience
- [ ] Social media profile links
- [ ] Form submission service (endpoint URL)
- [ ] Domain name (`SITE_URL`)
- [ ] Information Officer details and approval of the draft privacy notice
- [ ] Confirmation that the uploaded photos may be used publicly
- [ ] Business plan (it was not in the repository; content was taken from the project brief)
