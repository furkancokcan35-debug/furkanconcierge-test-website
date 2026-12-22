# Furkan Concierge — website

Static site built with [Astro](https://astro.build). Zero client framework; one small motion script.
Turkish-first, with English (`/en/`) and Spanish (`/es/`) versions. Visual/verbal rules: `BRAND_GUIDELINES.md`.

## Commands

| Command | |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | dev server at http://localhost:4321 |
| `npm run build` | production build → `dist/` (images optimised to AVIF/WebP) |
| `node serve.mjs` | serve `dist/` at http://localhost:3000 |
| `node screenshot.mjs http://localhost:3000 label --w=390 --h=844 --full` | screenshot to `temporary screenshots/` |

Deploys to Netlify as-is (`netlify.toml`).

## Where things live

```
src/config/site.ts        WhatsApp number, social links, logo paths, site URL   ← edit contact info here
src/i18n/{tr,en,es}.ts    page copy per language (headlines, CTAs, metadata)
src/data/services.ts      the 8 services (copy, image, crop)
src/data/gallery.ts       "Seçilmiş Anlar" images and captions
src/styles/tokens.css     brand design tokens (colours, type scale, spacing, motion)
src/styles/global.css     foundations, buttons, labels, reveal animations
src/scripts/motion.ts     reveals, header, mobile menu, parallax, services index, sticky CTA
src/components/           Header, Hero, Intro, ServiceShowcase, Process, WhyUs,
                          ExperienceGallery, GlobalReach, ContactCta, Footer, StickyCta, Logo, Icon
src/assets/images/        source photos (Astro generates responsive sizes)
public/logo/              drop final logo SVGs here (see README inside)
```

## Common edits

- **WhatsApp number** → `site.contact.whatsappNumber` (digits only) and `whatsappDisplay`.
- **Instagram / email** → set `site.social.instagram` / `site.contact.email`; they appear in the footer automatically.
- **Logo** → add SVGs to `public/logo/`, set the paths in `site.logo`. Until then a temporary typographic placeholder is shown.
- **Founder photo** → replace `src/assets/images/founder-desert.jpg` (WhyUs section) with a real portrait.
- **Photography** → current images are Unsplash placeholders (free licence). Replace files in `src/assets/images/` with own photography when available, keeping the filenames, or update the imports.

## Adding a language

1. Copy `src/i18n/en.ts` → `<locale>.ts`, translate, register it in `src/i18n/index.ts` (dictionaries + routes).
2. Add a `<locale>` entry to each item's `copy` in `src/data/services.ts` and `gallery.ts`.
3. Add it to `locales` in `astro.config.mjs`, create its two pages under `src/pages/<locale>/`, and list them in `public/sitemap.xml`.
