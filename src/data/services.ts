import type { ImageMetadata } from 'astro';
import type { Locale } from '@/i18n';

import tour from '@/assets/images/service-tour.jpg';
import nightlife from '@/assets/images/service-nightlife.jpg';
import arrival from '@/assets/images/service-arrival.jpg';
import water from '@/assets/images/service-water.jpg';
import car from '@/assets/images/service-car-premium.jpg';
import corporate from '@/assets/images/service-corporate-hotel.jpg';
import relocation from '@/assets/images/service-relocation.jpg';
import language from '@/assets/images/service-language.jpg';

export interface ServiceCopy {
  title: string;
  tag: string;
  description: string;
  imageAlt: string;
}

export interface Service {
  id: string;
  image: ImageMetadata;
  /** CSS object-position for the image crop. */
  focus?: string;
  copy: Record<Locale, ServiceCopy>;
}

export const services: Service[] = [
  {
    id: 'ozel-dubai-turu',
    image: tour,
    focus: '55% 60%',
    copy: {
      tr: {
        title: 'Özel Dubai Turu',
        tag: 'Kişiye Özel',
        description:
          'Turistik değil, gerçek Dubai. Size özel rota, yerel deneyimler ve şehrin farklı yüzlerini keşfetmeniz için kişiselleştirilmiş bir plan.',
        imageAlt: 'Dubai Creek’te geleneksel ahşap abra teknesinde oturan bir kaptan',
      },
    },
  },
  {
    id: 'restoran-gece-hayati',
    image: nightlife,
    focus: '50% 60%',
    copy: {
      tr: {
        title: 'Restoran & Gece Hayatı Erişimi',
        tag: 'Özenle Seçilmiş',
        description:
          'Özel restoranlardan popüler gece hayatı mekanlarına kadar, seyahatinizin tarzına uygun mekanları keşfetmenize ve rezervasyon sürecini kolaylaştırmanıza yardımcı oluyoruz.',
        imageAlt: 'Gün batımında şehre bakan bir rooftop barda oturan misafirlerin siluetleri',
      },
    },
  },
  {
    id: 'vip-karsilama',
    image: arrival,
    focus: '50% 62%',
    copy: {
      tr: {
        title: 'VIP Karşılama & Meet & Greet',
        tag: 'Varıştan Ayrılışa',
        description:
          'Havalimanına inişinizden itibaren seyahatinizin daha hızlı ve konforlu başlaması için VIP karşılama, havalimanı asistansı ve ihtiyacınıza uygun transfer seçeneklerini organize ediyoruz.',
        imageAlt: 'Gün ışığıyla dolan bir havalimanı terminalinde valiziyle yürüyen bir yolcu',
      },
    },
  },
  {
    id: 'su-sporlari',
    image: water,
    focus: '50% 55%',
    copy: {
      tr: {
        title: 'Su Sporları',
        tag: 'Denizde Bir Gün',
        description:
          'Wakesurf, jet ski ve özel tekne turları. Dubai’nin en keyifli su aktivitelerini sizin için seçiyor, planlıyor ve rezervasyonlarını yapıyoruz.',
        imageAlt: 'Ahşap güverteli, minderli modern bir teknenin kıç tarafı',
      },
    },
  },
  {
    id: 'arac-kiralama',
    image: car,
    focus: '45% 62%',
    copy: {
      tr: {
        title: 'Araç Kiralama',
        tag: 'Size Uygun',
        description:
          'Şehir içi konforlu araçlardan SUV ve aile araçlarına, üstü açık modellere kadar; seyahat planınıza ve ihtiyacınıza uygun kiralama seçenekleri.',
        imageAlt: 'Akşam ışığında, tarihi evlerin önüne park edilmiş koyu yeşil bir Range Rover',
      },
    },
  },
  {
    id: 'kurumsal-yonetici',
    image: corporate,
    focus: '50% 55%',
    copy: {
      tr: {
        title: 'Kurumsal & Yönetici Hizmetleri',
        tag: 'Tek Noktadan',
        description:
          'İş seyahatlerinden fuar ve etkinlik organizasyonlarına, yönetici ulaşımından kurumsal misafirlerin ağırlanmasına kadar şirketlere ve profesyonellere özel seyahat çözümleri sunuyoruz.',
        imageAlt: 'Kemerli büyük bir pencerenin önünde, sıcak ışıklı çağdaş bir otel lounge’u',
      },
    },
  },
  {
    id: 'yerlesim-kisisel-asistanlik',
    image: relocation,
    focus: '40% 50%',
    copy: {
      tr: {
        title: 'Dubai’ye Yerleşim & Kişisel Asistanlık',
        tag: 'Yeni Bir Başlangıç',
        description:
          'Dubai’ye taşınan ya da taşınmayı planlayan kişi ve ailelere ilk adımlarda kişisel destek: bölgeyi tanıma, günlük ihtiyaçlar, rezervasyonlar ve ulaşım.',
        imageAlt: 'Gün ışığı alan, şehir manzaralı modern bir yaşam alanı',
      },
    },
  },
  {
    id: 'yabanci-dil-okulu',
    image: language,
    focus: '50% 50%',
    copy: {
      tr: {
        title: 'Yabancı Dil Okulu Asistanlığı',
        tag: 'Kişisel Rehberlik',
        description:
          'Dubai ve farklı destinasyonlarda dil eğitimi almak isteyenler için okul araştırması, program seçenekleri, başvuru süreci ve seyahat planlamasında kişisel destek sağlıyoruz.',
        imageAlt: 'Kitaplarla çevrili sakin bir çalışma alanında kitap okuyan bir öğrenci',
      },
    },
  },
];
