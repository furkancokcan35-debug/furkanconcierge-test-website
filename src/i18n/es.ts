/**
 * Spanish copy. Mirrors tr.ts key for key — the Dictionary type flags anything missing.
 * Section anchors (#hizmetler, …) are shared ids, so they stay the same in every language.
 */
import type { Dictionary } from './tr';

export const es: Dictionary = {
  lang: 'es',
  locale: 'es_ES',

  meta: {
    title: 'Furkan Concierge · Concierge Personal de Viajes y Estilo de Vida · Desde Dubái al Mundo',
    description:
      'Servicio de concierge personal de viajes y estilo de vida con sede en Dubái. Planificación de viajes a medida, acceso a restaurantes y vida nocturna, recepción VIP, alquiler de vehículos y servicios corporativos, en Dubái y en distintos rincones del mundo.',
    ogImageAlt: 'Terrazas de hotel con vistas al mar en Positano y barcos fondeados en la bahía',
  },

  a11y: {
    skip: 'Ir al contenido',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    mainNav: 'Menú principal',
    home: 'Furkan Concierge, página de inicio',
    newTab: '(WhatsApp se abre en una pestaña nueva)',
  },

  nav: [
    { label: 'Servicios', href: '#hizmetler' },
    { label: 'Mudanza', href: '/es/mudarse-a-dubai' },
    { label: 'Cómo Funciona', href: '#nasil-calisir' },
    { label: 'Por Qué Nosotros', href: '#neden-biz' },
    { label: 'FAQ', href: '#sss' },
    { label: 'Contacto', href: '/es/solicitud' },
  ],
  langSwitch: { label: 'Idioma', short: 'ES', name: 'Español' },
  navCta: 'WhatsApp',
  menuLabel: 'Menú',
  closeLabel: 'Cerrar',

  hero: {
    eyebrow: 'Concierge Personal de Viajes & Estilo de Vida',
    titleLines: ['Viajes diseñados para usted.', 'Desde Dubái al mundo.'],
    lead:
      'Desde su viaje hasta experiencias exclusivas, desde reservas hasta servicios de estilo de vida: planificamos cada detalle por usted y creamos una experiencia a su medida, en Dubái y en distintos rincones del mundo.',
    primaryCta: 'Planifiquemos su Experiencia',
    secondaryCta: 'Descubra los Servicios',
    scroll: 'Desplácese',
    imageAlt: 'Terrazas de hotel con vistas al mar en Positano, un pino y barcos fondeados en la bahía',
  },

  intro: {
    label: 'Nuestro Enfoque',
    imageAlt: 'Un hotel boutique tropical con piscina turquesa y tumbonas entre palmeras y bungalós de madera',
    statement: ['No solo un planificador de viajes,', 'sino su compañero personal', 'de viajes y estilo de vida.'],
    body: [
      'Furkan Concierge es un servicio de concierge de viajes y estilo de vida pensado para quienes desean descubrir nuevas experiencias en Dubái y en distintos rincones del mundo, viajar de una forma más personal y disfrutar de su tiempo sin preocuparse por los detalles.',
      'Desde encontrar un buen restaurante hasta planificar una experiencia especial, desde el transporte y las reservas hasta itinerarios completamente personalizados, le acompañamos en cada etapa del proceso.',
    ],
    aim: 'Nuestro objetivo no es ofrecerle paquetes cerrados, sino crear una experiencia a su medida según sus intereses, su forma de viajar y sus expectativas.',
    pillars: ['Viajes', 'Experiencias', 'Reservas', 'Recepción', 'Estilo de Vida'],
  },

  services: {
    label: 'Qué Ofrecemos',
    title: ['Permítanos planificar', 'su experiencia.'],
    intro:
      'Desde una sola cena hasta un viaje completo: planifique todo lo que necesita con una sola persona y un solo mensaje.',
    cta: 'Más Información',
    counter: 'Servicio',
    swipeHint: 'Deslice para descubrir',
    whatsappPrefix: 'Hola, me gustaría recibir información sobre este servicio:',
  },

  process: {
    label: 'Cómo Funciona',
    quote: 'Acceso personal, cuidadosamente organizado.',
    title: ['Todo empieza', 'con un solo mensaje.'],
    steps: [
      {
        title: 'Escríbanos',
        body: 'Comparta por WhatsApp sus fechas, con quién viaja y qué tipo de experiencia imagina.',
      },
      {
        title: 'Diseñamos el plan juntos',
        body: 'Le proponemos las opciones adecuadas y definimos cada detalle con usted. Sin opciones innecesarias, solo las que encajan con usted.',
      },
      {
        title: 'Nosotros nos ocupamos del resto',
        body: 'Reservas, traslados y su agenda se coordinan de principio a fin. Durante todo su viaje, estamos a un mensaje de distancia.',
      },
    ],
    imageAlt: 'Una mano dejando caer arena del desierto entre los dedos',
    cta: 'Envíe el primer mensaje',
  },

  why: {
    label: 'Por Qué Furkan Concierge',
    title: ['No solo he recorrido el mundo.', 'He vivido en él.'],
    body: [
      'Vivir en distintos países, trabajar en empresas internacionales y compartir espacio con personas de todo el mundo me enseñó a ver los viajes no solo con ojos de turista, sino comprendiendo las culturas locales y las distintas formas de vida.',
      'Gracias a que me comunico en cuatro idiomas y a la experiencia internacional acumulada a lo largo de los años, llegar a las personas, los lugares y las experiencias adecuadas en distintos destinos resulta mucho más natural.',
      'Ese era exactamente mi objetivo al fundar Furkan Concierge: ofrecer a los demás el apoyo personal, fiable y realmente útil que yo buscaba en mis propios viajes.',
    ],
    signature: 'Furkan',
    signatureRole: 'Fundador, Furkan Concierge',
    stats: [
      { value: '70+', label: 'Países Visitados' },
      { value: '7 Años', label: 'en Dubái' },
      { value: '4 Idiomas', label: 'Comunicación Internacional' },
      { value: 'Global', label: 'Perspectiva' },
    ],
    imageAlt: 'La silueta de un viajero sentado frente a una ventana que da a los tejados de una ciudad europea',
  },

  gallery: {
    label: 'Momentos Seleccionados',
    title: ['Desde distintos', 'rincones del mundo.'],
    body: 'A veces un fin de semana de carreras, a veces unos días en medio del océano, a veces una experiencia que nunca planeó. Muchas veces son estos momentos los que hacen inolvidable un viaje.',
  },

  global: {
    label: 'Desde Dubái al Mundo',
    title: ['Nuestra base es Dubái.', 'Nuestros planes no tienen límites.'],
    body:
      'Una mirada local que conoce el día a día de Dubái y, por el mundo, una experiencia de viaje adquirida en más de 70 países. Llegue adonde llegue su próximo destino, le acompañamos en la planificación.',
    columns: [
      {
        title: 'En Dubái',
        body: 'Tours privados, restaurantes, traslados, deportes acuáticos y los primeros pasos para vivir en la ciudad.',
      },
      {
        title: 'En el Mundo',
        body: 'Del Mediterráneo a Asia: diseño de itinerarios, reservas de alojamiento y restaurantes, y planificación de eventos y experiencias.',
      },
    ],
    imageAlt: 'Vista aérea de la costa de Dubái y Palm Jumeirah',
  },

  faq: {
    label: 'FAQ',
    title: ['Preguntas', 'Frecuentes'],
    subtitle: 'Todo lo que quiere saber sobre los servicios de Furkan Concierge.',
    groups: [
      {
        title: 'Información General',
        items: [
          {
            q: '¿Qué es un servicio de concierge?',
            a: [
              'Un concierge es un servicio de asistencia personal que hace que su viaje o su día a día en Dubái sea más cómodo, sencillo y personalizado. En Furkan Concierge entendemos sus necesidades, planificamos las experiencias que mejor se adaptan a usted, organizamos sus reservas y le acompañamos durante todo el proceso.',
            ],
          },
          {
            q: '¿A quién ofrece sus servicios Furkan Concierge?',
            a: [
              'A quienes visitan Dubái, a quienes viven en la ciudad, a viajeros de negocios y a particulares y empresas que planifican eventos especiales.',
            ],
          },
          {
            q: '¿Solo trabajan en Dubái?',
            a: [
              'Nuestra base está en Dubái. Aun así, según su solicitud y el alcance del servicio, también podemos ofrecer organización y apoyo de viaje en Abu Dabi y otros destinos internacionales.',
            ],
          },
        ],
      },
      {
        title: 'Tarifas y Pagos',
        items: [
          {
            q: '¿Cuánto cuesta el servicio de concierge?',
            a: [
              'Las tarifas varían según el alcance, la duración y sus necesidades. Algunos servicios tienen una tarifa de organización fija y otros un precio personalizado. Una vez que conocemos lo que necesita, le enviamos un presupuesto transparente por adelantado.',
            ],
          },
          {
            q: '¿Cómo puedo pagar?',
            a: [
              'Los métodos de pago pueden variar según el servicio elegido y el proveedor de la reserva. Los detalles del pago, el importe total y, en su caso, las condiciones del anticipo se comunican con claridad antes de reservar.',
            ],
          },
          {
            q: '¿Se puede cancelar o modificar una reserva?',
            a: [
              'Las condiciones de cancelación y modificación pueden variar según el proveedor del servicio o de la reserva. Le informamos de ellas antes de confirmar.',
            ],
          },
        ],
      },
      {
        title: 'Nuestros Servicios',
        items: [
          {
            q: '¿Qué servicios ofrecen?',
            a: ['Los principales servicios de Furkan Concierge son:'],
            list: [
              'Planificación de viajes VIP y personalizados en Dubái',
              'Traslados al aeropuerto y vehículos privados',
              'Excursiones privadas en yate y barco',
              'Moto de agua, wake surf y deportes acuáticos',
              'Safari por el desierto y experiencias exclusivas',
              'Reservas de restaurantes, beach clubs y eventos',
              'Alquiler de vehículos de lujo',
              'Pádel, fitness y actividades al aire libre',
              'Wellness, spa, sauna y cold plunge',
              'Viajes y eventos corporativos',
            ],
          },
          {
            q: '¿Ayudan con el visado para Dubái?',
            a: [
              'Sí. Le informamos sobre el proceso de solicitud del visado y ofrecemos apoyo a través de proveedores adecuados. La resolución depende de la evaluación de las autoridades oficiales.',
            ],
          },
          {
            q: '¿Pueden reservar restaurantes, beach clubs o eventos?',
            a: [
              'Sí. Según sus preferencias, su presupuesto y las fechas de su viaje, buscamos las mejores opciones de restaurantes, beach clubs, festivales, conciertos y eventos especiales y organizamos la reserva.',
            ],
          },
        ],
      },
      {
        title: 'Soporte y Contacto',
        items: [
          {
            q: '¿Puedo estar en contacto con ustedes durante el viaje?',
            a: [
              'Por supuesto. Según lo que necesite, le ayudamos con la planificación antes del viaje, con la organización durante el mismo y con la coordinación de sus reservas. El alcance del soporte depende del servicio contratado.',
            ],
          },
          {
            q: '¿Atienden solicitudes de última hora?',
            a: [
              'Según la disponibilidad y las condiciones de los proveedores, también podemos atender solicitudes de última hora. Aun así, para restaurantes populares, eventos y organizaciones especiales le recomendamos contactarnos con antelación.',
            ],
          },
          {
            q: '¿Cómo puedo contratar el servicio?',
            a: [
              'Escríbanos a través del botón de WhatsApp de nuestra web. Tras conocer sus necesidades y expectativas, le enviamos las opciones adecuadas y nuestro presupuesto.',
            ],
          },
        ],
      },
    ],
    cta: {
      title: '¿No encuentra la respuesta que busca?',
      body: 'Contáctenos para conocer soluciones a medida y servicios personalizados.',
      button: 'Contáctenos por WhatsApp',
      whatsappMessage: 'Hola, tengo una pregunta sobre sus servicios.',
    },
  },

  cta: {
    label: 'Contacto',
    title: ['Díganos adónde quiere ir.', 'Nosotros planificamos el resto.'],
    body: 'Comparta con nosotros su próximo viaje, una experiencia especial o simplemente la idea que tiene en mente. Demos forma juntos a los detalles.',
    button: 'Escríbanos por WhatsApp',
    note: 'Su viaje empieza aquí.',
    whatsappMessage: 'Hola, me gustaría planificar un viaje.',
  },

  footer: {
    tagline: 'Concierge personal de viajes y estilo de vida con sede en Dubái, en todo el mundo.',
    servicesTitle: 'Servicios',
    contactTitle: 'Contacto',
    locationTitle: 'Ubicación',
    location: 'Dubái, Emiratos Árabes Unidos',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba',
  },

  stickyCta: 'Escríbanos por WhatsApp',

  relocation: {
    meta: {
      title: 'Mudanza a Dubái · Furkan Concierge',
      description:
        'Un único interlocutor para familias y personas que se mudan a Dubái: elección de barrio, búsqueda de vivienda, colegios, visado de residencia, Emirates ID, creación de empresa y todos los detalles de los primeros meses.',
    },
    hero: {
      eyebrow: 'Asesoría para Mudarse a Dubái',
      titleLines: ['Una nueva ciudad,', 'un único interlocutor.'],
      accent: 'un único interlocutor.',
      lead:
        'Acompañamos a familias y personas que piensan mudarse a Dubái desde el primer día de la decisión hasta el día en que se instalan. Desde el barrio en el que vivirán hasta el colegio de sus hijos, desde su cuenta bancaria hasta la creación de su empresa, planificamos cada paso por usted y le ponemos en contacto con las personas adecuadas.',
      cta: 'Agende una Llamada por WhatsApp',
      secondary: 'Ver los paquetes',
      imageAlt: 'Una maleta recién abierta en un piso luminoso con vistas a la ciudad',
    },
    steps: {
      label: 'Qué Hacemos',
      title: ['Desde el día que decide', 'hasta el día que se instala.'],
      items: [
        {
          title: 'Primera conversación',
          body: 'Escuchamos su presupuesto, su situación laboral, su familia y su estilo de vida, y juntos definimos los barrios que le convienen y la hoja de ruta.',
        },
        {
          title: 'Vivienda',
          body: 'Le ponemos en contacto con agentes inmobiliarios de confianza y con licencia, según su presupuesto y expectativas. Organizamos las visitas y le explicamos qué revisar antes de firmar.',
        },
        {
          title: 'Colegio',
          body: 'Preparamos una lista de colegios según el currículo que prefiera y organizamos las visitas y el calendario de solicitudes.',
        },
        {
          title: 'Trámites oficiales',
          body: 'Para el visado de residencia, el Emirates ID y la creación de empresa, le derivamos a especialistas de confianza y seguimos el proceso en su nombre.',
        },
        {
          title: 'Vida diaria',
          body: 'Cuenta bancaria, línea de teléfono, coche, seguro médico, alta de luz y agua: estamos a su lado en cada detalle de los primeros meses.',
        },
        {
          title: 'Los primeros 30 días',
          body: 'Después de la mudanza, seguimos a un solo mensaje de WhatsApp.',
        },
      ],
    },
    packages: {
      label: 'Paquetes',
      title: ['El apoyo', 'que necesite.'],
      featured: 'El más completo',
      items: [
        { title: 'Llamada de Descubrimiento', body: 'Una reunión individual de una hora y una hoja de ruta de mudanza a su medida.' },
        { title: 'Vivienda y Colegio', body: 'Elección de barrio, búsqueda de vivienda y proceso escolar.' },
        { title: 'Mudanza Completa', body: 'Todos los pasos y 30 días de apoyo personal después de la mudanza.' },
      ],
      pricing: 'Cada mudanza es diferente. El precio se define tras la primera conversación, según lo que necesite.',
      ask: 'Consultar este paquete',
      askPrefix: 'Hola, me gustaría recibir información sobre este paquete de mudanza a Dubái:',
    },
    cta: {
      title: ['Hablemos de su mudanza.'],
      button: 'Agende una Llamada por WhatsApp',
      whatsappMessage: 'Hola, me gustaría agendar una llamada sobre mudarme a Dubái.',
    },
    more: 'Ver los Detalles',
  },

  enquiry: {
    meta: {
      title: 'Envíe su Solicitud · Furkan Concierge',
      description:
        'Comparta su destino, sus fechas y sus expectativas; nos pondremos en contacto con usted lo antes posible con propuestas a su medida y los siguientes pasos.',
    },
    homeLink: 'Complete el formulario de solicitud',
    hero: {
      eyebrow: 'Solicitud de Concierge Personal',
      titleLines: ['Planifiquemos juntos', 'el viaje de sus sueños.'],
      /** Word in the last line set in Champagne italic. */
      accent: 'sueños.',
      lead:
        'Comparta su destino, sus fechas y sus expectativas. Nos pondremos en contacto con usted lo antes posible con propuestas a su medida y los siguientes pasos.',
    },
    form: {
      title: 'Formulario de solicitud',
      requiredNote: 'campos obligatorios.',
      optional: 'Opcional',
      groups: { trip: 'Su viaje', contact: 'Para poder contactarle' },
      destination: { label: 'Destino', placeholder: 'Maldivas, Dubái, Bali, París...' },
      dates: { label: 'Fechas del viaje', start: 'Inicio', end: 'Fin' },
      guests: { label: 'Número de personas' },
      services: {
        label: '¿Qué necesita?',
        placeholder: 'Seleccione',
        selected: 'servicios seleccionados',
        done: 'Listo',
        remove: 'Quitar:',
        options: [
          'Organización de Luna de Miel',
          'Turismo de Bienestar',
          'Reserva de Hotel & Villa',
          'Planificación de Vuelos',
          'Reserva de Restaurante',
          'Alquiler de Yate & Barco',
          'Jet Privado',
          'Traslado VIP & Coche con Chófer',
          'Vida Nocturna & Reserva VIP',
          'Organización de Pedida de Mano',
          'Cumpleaños & Ocasión Especial',
          'Organización de Eventos & Celebraciones',
          'Viaje en Familia',
          'Viaje Corporativo',
          'Personal Shopping & Lifestyle',
          'Otro',
        ],
        other: 'Otro',
      },
      other: { label: 'Indique brevemente lo que necesita' },
      details: {
        label: 'Detalles que desee añadir',
        placeholder:
          'Hoteles preferidos, una celebración especial, necesidades alimentarias, rango de presupuesto u otros detalles importantes para usted...',
        counterSuffix: 'caracteres',
      },
      name: { label: 'Nombre y apellidos' },
      phone: { label: 'Número de WhatsApp', placeholder: '+34 ...', hint: 'Con el prefijo del país, por ejemplo +34 o +971.' },
      email: { label: 'Correo electrónico' },
      preference: { label: '¿Cómo prefiere que le contactemos?', whatsapp: 'WhatsApp', email: 'Correo electrónico' },
      consent: {
        before: 'Acepto que mis datos se traten conforme a la ',
        link: 'Política de Privacidad',
        after: ' para que se pueda responder a mi solicitud.',
      },
      submitWhatsapp: 'Enviar por WhatsApp',
      submitEmail: 'Enviar por correo',
      noscript: 'Se necesita JavaScript para enviar el formulario. También puede enviarnos su solicitud directamente por WhatsApp:',
      afterSubmit: 'Al pulsar Enviar, su solicitud nos llegará a través de WhatsApp o de su aplicación de correo.',
    },
    errors: {
      destination: 'Introduzca un destino.',
      startDate: 'Seleccione la fecha de inicio.',
      pastDate: 'Seleccione una fecha a partir de hoy.',
      endDate: 'La fecha de fin no puede ser anterior a la de inicio.',
      guests: 'Debe haber al menos 1 persona.',
      services: 'Seleccione al menos un servicio.',
      other: 'Indique brevemente lo que necesita.',
      name: 'Introduzca su nombre y apellidos.',
      phone: 'Introduzca un número de WhatsApp válido con el prefijo del país.',
      email: 'Introduzca un correo electrónico válido.',
      consent: 'Acepte la política de privacidad para continuar.',
      summary: 'Revise los campos marcados.',
      noWhatsapp: 'El enlace de WhatsApp no está disponible en este momento. Inténtelo de nuevo más tarde.',
      noEmail: 'Nuestro correo electrónico no está disponible en este momento. Envíe su solicitud por WhatsApp.',
    },
    status: {
      whatsapp: 'WhatsApp se ha abierto en una pestaña nueva. Cuando envíe el mensaje, recibiremos su solicitud.',
      email: 'Se ha abierto su aplicación de correo. Cuando pulse Enviar, recibiremos su solicitud.',
    },
    message: {
      greeting: 'Hola Furkan Concierge, me gustaría enviar una nueva solicitud.',
      emailSubject: 'Nueva Solicitud de Concierge — ',
      name: 'Nombre y apellidos',
      destination: 'Destino',
      start: 'Fecha de inicio',
      end: 'Fecha de fin',
      guests: 'Número de personas',
      services: 'Servicios seleccionados',
      details: 'Detalles adicionales',
      email: 'Correo electrónico',
      phone: 'Número de WhatsApp',
      preference: 'Canal de contacto preferido',
    },
    contact: {
      title: 'Contacto directo',
      whatsapp: 'WhatsApp',
      whatsappLink: 'Envíe un mensaje',
      email: 'Correo electrónico',
      response: 'Tiempo de respuesta',
      responseValue: 'Le respondemos lo antes posible',
      area: 'Zona de servicio',
      areaValue: 'Con sede en Dubái, en todo el mundo',
      processTitle: '¿Cómo funciona?',
      steps: ['Comparta su solicitud', 'Definimos juntos sus necesidades', 'Preparamos un plan a su medida'],
    },
  },
};
