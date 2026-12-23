import type { ImageMetadata } from 'astro';
import type { Locale, Page } from '@/i18n';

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
  /** A page of its own with the full details; the card and footer link there. */
  page?: Page;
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
      en: {
        title: 'Private Dubai Tour',
        tag: 'Tailored to You',
        description:
          'Not the tourist version, but the real Dubai. A route of your own, local experiences and a personalised plan for discovering the different sides of the city.',
        imageAlt: 'A captain sitting in a traditional wooden abra on Dubai Creek',
      },
      es: {
        title: 'Tour Privado por Dubái',
        tag: 'A Su Medida',
        description:
          'No el Dubái turístico, sino el auténtico. Una ruta a su medida, experiencias locales y un plan personalizado para descubrir las distintas caras de la ciudad.',
        imageAlt: 'Un capitán sentado en una abra tradicional de madera en Dubai Creek',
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
      en: {
        title: 'Restaurant & Nightlife Access',
        tag: 'Personally Selected',
        description:
          'From distinctive restaurants to popular nightlife venues, we help you discover the places that suit your style of travel and make reservations easier.',
        imageAlt: 'Silhouettes of guests at a rooftop bar overlooking the city at sunset',
      },
      es: {
        title: 'Acceso a Restaurantes & Vida Nocturna',
        tag: 'Cuidadosamente Seleccionado',
        description:
          'Desde restaurantes exclusivos hasta los locales de ocio nocturno más populares, le ayudamos a descubrir los lugares que encajan con su estilo de viaje y a simplificar las reservas.',
        imageAlt: 'Siluetas de invitados sentados en un bar en una azotea con vistas a la ciudad al atardecer',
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
      en: {
        title: 'VIP Airport Welcome & Meet & Greet',
        tag: 'From Arrival to Departure',
        description:
          'From the moment you land, we arrange a VIP welcome, airport assistance and the transfer options you need, so your trip begins faster and more comfortably.',
        imageAlt: 'A traveller walking with a suitcase through an airport terminal filled with daylight',
      },
      es: {
        title: 'Recepción VIP & Meet & Greet',
        tag: 'De la Llegada a la Salida',
        description:
          'Desde el momento en que aterriza, organizamos recepción VIP, asistencia en el aeropuerto y las opciones de traslado que necesite para que su viaje empiece de forma más rápida y cómoda.',
        imageAlt: 'Un viajero caminando con su maleta por una terminal de aeropuerto llena de luz natural',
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
      en: {
        title: 'Water Sports',
        tag: 'A Day at Sea',
        description:
          'Wakesurfing, jet skiing and private boat trips. We select, plan and book Dubai’s most enjoyable water activities for you.',
        imageAlt: 'The stern of a modern boat with a wooden deck and cushions',
      },
      es: {
        title: 'Deportes Acuáticos',
        tag: 'Un Día en el Mar',
        description:
          'Wakesurf, moto de agua y paseos privados en barco. Seleccionamos, planificamos y reservamos para usted las actividades acuáticas más divertidas de Dubái.',
        imageAlt: 'La popa de un barco moderno con cubierta de madera y cojines',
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
      en: {
        title: 'Car Rental',
        tag: 'Suited to You',
        description:
          'From comfortable city cars to SUVs, family vehicles and convertibles: rental options that suit your travel plans and your needs.',
        imageAlt: 'A dark green Range Rover parked in front of historic houses in the evening light',
      },
      es: {
        title: 'Alquiler de Vehículos',
        tag: 'A Su Medida',
        description:
          'Desde coches cómodos para la ciudad hasta SUV, vehículos familiares y descapotables: opciones de alquiler adaptadas a su plan de viaje y a sus necesidades.',
        imageAlt: 'Un Range Rover verde oscuro aparcado frente a casas históricas con la luz del atardecer',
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
      en: {
        title: 'Corporate & Executive Services',
        tag: 'One Point of Contact',
        description:
          'From business trips, trade fairs and events to executive transport and hosting corporate guests, we offer travel solutions for companies and professionals.',
        imageAlt: 'A contemporary hotel lounge with warm lighting in front of a large arched window',
      },
      es: {
        title: 'Servicios Corporativos & Ejecutivos',
        tag: 'Todo en Uno',
        description:
          'Desde viajes de negocios y ferias hasta la organización de eventos, el transporte de directivos y la atención a invitados corporativos, ofrecemos soluciones de viaje para empresas y profesionales.',
        imageAlt: 'Un lounge de hotel contemporáneo con luz cálida frente a un gran ventanal en arco',
      },
    },
  },
  {
    id: 'yerlesim-kisisel-asistanlik',
    image: relocation,
    page: 'relocation',
    focus: '40% 50%',
    copy: {
      tr: {
        title: 'Dubai’ye Yerleşim & Kişisel Asistanlık',
        tag: 'Yeni Bir Başlangıç',
        description:
          'Dubai’ye taşınan ya da taşınmayı planlayan kişi ve ailelere ilk adımlarda kişisel destek: bölgeyi tanıma, günlük ihtiyaçlar, rezervasyonlar ve ulaşım.',
        imageAlt: 'Gün ışığı alan, şehir manzaralı modern bir yaşam alanı',
      },
      en: {
        title: 'Moving to Dubai & Personal Assistance',
        tag: 'A New Beginning',
        description:
          'Personal support with the first steps for individuals and families who are moving, or planning to move, to Dubai: getting to know the area, daily needs, reservations and transport.',
        imageAlt: 'A bright, modern living space with a city view',
      },
      es: {
        title: 'Mudanza a Dubái & Asistencia Personal',
        tag: 'Un Nuevo Comienzo',
        description:
          'Apoyo personal en los primeros pasos para personas y familias que se mudan o planean mudarse a Dubái: conocer la zona, necesidades del día a día, reservas y transporte.',
        imageAlt: 'Un espacio moderno y luminoso con vistas a la ciudad',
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
      en: {
        title: 'Language School Assistance',
        tag: 'Personal Guidance',
        description:
          'For those who want to study a language in Dubai or elsewhere, we offer personal support with school research, programme options, applications and travel planning.',
        imageAlt: 'A student reading in a quiet study space surrounded by books',
      },
      es: {
        title: 'Asistencia con Escuelas de Idiomas',
        tag: 'Orientación Personal',
        description:
          'Para quienes desean estudiar idiomas en Dubái y otros destinos, ofrecemos apoyo personal en la búsqueda de escuelas, las opciones de programa, el proceso de inscripción y la planificación del viaje.',
        imageAlt: 'Un estudiante leyendo en un tranquilo espacio de estudio rodeado de libros',
      },
    },
  },
];
