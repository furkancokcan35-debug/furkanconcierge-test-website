import type { ImageMetadata } from 'astro';
import type { Locale } from '@/i18n';

import yas from '@/assets/images/gallery-yas-marina.jpg';
import kyoto from '@/assets/images/gallery-kyoto.jpg';
import maldives from '@/assets/images/gallery-maldives.jpg';
import safari from '@/assets/images/gallery-safari.jpg';
import surf from '@/assets/images/gallery-surf.jpg';

export interface GalleryItem {
  image: ImageMetadata;
  focus?: string;
  /** Layout slot in the editorial grid (see ExperienceGallery.astro). */
  slot: 'a' | 'b' | 'c' | 'd' | 'e';
  copy: Record<Locale, { caption: string; alt: string }>;
}

export const gallery: GalleryItem[] = [
  {
    image: yas,
    slot: 'a',
    focus: '62% 55%',
    copy: {
      tr: {
        caption: 'Formula 1 · Yas Marina, Abu Dhabi',
        alt: 'Yas Marina pistinin virajı, yanında ışıklı kabuğuyla Yas Hotel ve marinada demirli tekneler',
      },
      en: {
        caption: 'Formula 1 · Yas Marina, Abu Dhabi',
        alt: 'A corner of the Yas Marina circuit beside the Yas Hotel with its illuminated shell, and boats moored in the marina',
      },
      es: {
        caption: 'Fórmula 1 · Yas Marina, Abu Dabi',
        alt: 'Una curva del circuito de Yas Marina junto al Yas Hotel con su cubierta iluminada y barcos amarrados en el puerto deportivo',
      },
    },
  },
  {
    image: kyoto,
    slot: 'b',
    focus: '50% 50%',
    copy: {
      tr: {
        caption: 'Kyoto, Japonya',
        alt: 'Akşam ışığında Kyoto’nun ahşap evleri arasından yükselen Yasaka Pagodası',
      },
      en: {
        caption: 'Kyoto, Japan',
        alt: 'Yasaka Pagoda rising among the wooden houses of Kyoto in the evening light',
      },
      es: {
        caption: 'Kioto, Japón',
        alt: 'La pagoda Yasaka alzándose entre las casas de madera de Kioto con la luz del atardecer',
      },
    },
  },
  {
    image: maldives,
    slot: 'c',
    focus: '40% 50%',
    copy: {
      tr: {
        caption: 'Maldivler',
        alt: 'Turkuaz lagün üzerinde ahşap iskelelerle bağlanan su üstü villalar',
      },
      en: {
        caption: 'Maldives',
        alt: 'Overwater villas linked by wooden walkways above a turquoise lagoon',
      },
      es: {
        caption: 'Maldivas',
        alt: 'Villas sobre el agua unidas por pasarelas de madera sobre una laguna turquesa',
      },
    },
  },
  {
    image: safari,
    slot: 'e',
    focus: '30% 60%',
    copy: {
      tr: {
        caption: 'Serengeti, Tanzanya',
        alt: 'Gün batımında akasya ağaçları arasında savanda ilerleyen açık tavanlı bir safari aracı',
      },
      en: {
        caption: 'Serengeti, Tanzania',
        alt: 'An open-top safari vehicle crossing the savannah among acacia trees at sunset',
      },
      es: {
        caption: 'Serengueti, Tanzania',
        alt: 'Un vehículo de safari descapotable avanzando por la sabana entre acacias al atardecer',
      },
    },
  },
  {
    image: surf,
    slot: 'd',
    focus: '50% 55%',
    copy: {
      tr: {
        caption: 'Okyanusta bir sabah',
        alt: 'Kıvrılan bir dalganın içinde sörf yapan birinin silueti',
      },
      en: {
        caption: 'A morning on the ocean',
        alt: 'The silhouette of a surfer inside a curling wave',
      },
      es: {
        caption: 'Una mañana en el océano',
        alt: 'La silueta de un surfista dentro de una ola que rompe',
      },
    },
  },
];
