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
    },
  },
];
