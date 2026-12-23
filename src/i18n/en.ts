/**
 * English copy (British spelling). Mirrors tr.ts key for key — the Dictionary type flags anything missing.
 * Section anchors (#hizmetler, …) are shared ids, so they stay the same in every language.
 */
import type { Dictionary } from './tr';

export const en: Dictionary = {
  lang: 'en',
  locale: 'en_GB',

  meta: {
    title: 'Furkan Concierge · Personal Travel & Lifestyle Concierge · From Dubai to the World',
    description:
      'A personal travel and lifestyle concierge based in Dubai. Tailored travel planning, restaurant and nightlife access, VIP airport welcome, car rental and corporate services, in Dubai and around the world.',
    ogImageAlt: 'Hotel terraces overlooking the sea in Positano, with boats anchored in the bay',
  },

  a11y: {
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainNav: 'Main menu',
    home: 'Furkan Concierge home page',
    newTab: '(WhatsApp opens in a new tab)',
  },

  nav: [
    { label: 'Services', href: '#hizmetler' },
    { label: 'Relocation', href: '/en/moving-to-dubai' },
    { label: 'How It Works', href: '#nasil-calisir' },
    { label: 'Why Us', href: '#neden-biz' },
    { label: 'FAQ', href: '#sss' },
    { label: 'Contact', href: '/en/enquiry' },
  ],
  langSwitch: { label: 'Language', short: 'EN', name: 'English' },
  navCta: 'WhatsApp',
  menuLabel: 'Menu',
  closeLabel: 'Close',

  hero: {
    eyebrow: 'Personal Travel & Lifestyle Concierge',
    titleLines: ['Journeys designed for you.', 'From Dubai to the world.'],
    lead:
      'From your travels to special experiences, from reservations to lifestyle services, we plan every detail for you and create an experience of your own, in Dubai and around the world.',
    primaryCta: 'Plan Your Experience',
    secondaryCta: 'Explore Our Services',
    scroll: 'Scroll',
    imageAlt: 'Hotel terraces overlooking the sea in Positano, a pine tree and boats anchored in the bay',
  },

  intro: {
    label: 'Our Approach',
    imageAlt: 'A tropical boutique hotel with a turquoise pool and sun loungers among palm trees and wooden bungalows',
    statement: ['Not just a travel planner,', 'but your personal travel', 'and lifestyle partner.'],
    body: [
      'Furkan Concierge is a travel and lifestyle concierge for people who want to discover new experiences in Dubai and around the world, travel in a more personal way, and enjoy their time without worrying about the details.',
      'From finding a good restaurant to planning a special experience, from transport and reservations to fully personalised itineraries, we are with you at every stage.',
    ],
    aim: 'Our aim is not to offer you ready-made packages, but to create an experience shaped around your interests, your style of travel and your expectations.',
    pillars: ['Travel', 'Experiences', 'Reservations', 'Welcome', 'Lifestyle'],
  },

  services: {
    label: 'What We Offer',
    title: ['Let us plan', 'your experience.'],
    intro:
      'From a single dinner to an entire trip, plan everything you need with one person and one message.',
    cta: 'Enquire',
    counter: 'Service',
    swipeHint: 'Swipe to explore',
    whatsappPrefix: 'Hello, I would like some information about this service:',
  },

  process: {
    label: 'How It Works',
    quote: 'Personal access, thoughtfully arranged.',
    title: ['Everything begins', 'with a single message.'],
    steps: [
      {
        title: 'Write to us',
        body: 'Share your dates, who you are travelling with and the kind of experience you have in mind on WhatsApp.',
      },
      {
        title: 'We shape the plan together',
        body: 'We suggest the options that suit you and settle every detail with you. No unnecessary choices, only the ones that fit.',
      },
      {
        title: 'We take care of the rest',
        body: 'Your reservations, transfers and schedule are coordinated from start to finish. Throughout your trip, we are only a message away.',
      },
    ],
    imageAlt: 'A hand letting desert sand run through its fingers',
    cta: 'Send the first message',
  },

  why: {
    label: 'Why Furkan Concierge',
    title: ['I haven’t just travelled the world.', 'I’ve lived in it.'],
    body: [
      'Living in different countries, working for international companies and sharing spaces with people from all over the world taught me to see travel not only through the eyes of a tourist, but by understanding local cultures and different ways of life.',
      'Being able to communicate in four languages, together with the international experience I have built over the years, makes it far more natural to reach the right people, places and experiences in each destination.',
      'That was exactly my aim when I founded Furkan Concierge: to offer others the personal, reliable and genuinely useful support I looked for on my own travels.',
    ],
    signature: 'Furkan',
    signatureRole: 'Founder, Furkan Concierge',
    stats: [
      { value: '70+', label: 'Countries Experienced' },
      { value: '7 Years', label: 'Dubai Experience' },
      { value: '4', label: 'Languages Spoken' },
      { value: 'Global', label: 'Perspective' },
    ],
    imageAlt: 'The silhouette of a traveller sitting at a window that opens onto the tiled rooftops of a European city',
  },

  gallery: {
    label: 'Selected Moments',
    title: ['From different corners', 'of the world.'],
    body: 'Sometimes a race weekend, sometimes a few days in the middle of the ocean, sometimes an experience you never planned. More often than not, these are the moments that make a journey unforgettable.',
  },

  global: {
    label: 'From Dubai to the World',
    title: ['Our base is Dubai.', 'Our plans have no borders.'],
    body:
      'In Dubai, a local view from someone who knows daily life in the city; around the world, travel experience gained in more than 70 countries. Wherever your next journey takes you, we are here to help you plan it.',
    columns: [
      {
        title: 'In Dubai',
        body: 'Private tours, restaurants, transfers, water sports and your first steps in settling into the city.',
      },
      {
        title: 'Worldwide',
        body: 'Itinerary design from the Mediterranean to Asia, hotel and restaurant reservations, and planning for events and experiences.',
      },
    ],
    imageAlt: 'Aerial view of the Dubai coastline and Palm Jumeirah',
  },

  faq: {
    label: 'FAQ',
    title: ['Frequently Asked', 'Questions'],
    subtitle: 'Everything you would like to know about Furkan Concierge.',
    groups: [
      {
        title: 'General Information',
        items: [
          {
            q: 'What is a concierge service?',
            a: [
              'A concierge is a personal assistance service that makes your trip, or your daily life in Dubai, more comfortable, easier and more personal. At Furkan Concierge we take the time to understand your needs, plan the experiences that suit you best, organise your reservations and support you throughout.',
            ],
          },
          {
            q: 'Who is Furkan Concierge for?',
            a: [
              'We work with visitors to Dubai, residents, business travellers, and individuals and companies planning special events.',
            ],
          },
          {
            q: 'Do you only work in Dubai?',
            a: [
              'We are based in Dubai. Depending on your request and the scope of the service, we can also provide planning and travel support in Abu Dhabi and other international destinations.',
            ],
          },
        ],
      },
      {
        title: 'Pricing and Payment',
        items: [
          {
            q: 'How much does the concierge service cost?',
            a: [
              'Fees vary with the scope and duration of your request and with your needs. Some services have a fixed arrangement fee, while others are priced individually. Once we know what you need, we send you a clear quote in advance.',
            ],
          },
          {
            q: 'How can I pay?',
            a: [
              'Payment methods may vary depending on the service you choose and the booking provider. Payment details, the total amount and any deposit terms are shared clearly before you book.',
            ],
          },
          {
            q: 'Can I cancel or change a reservation?',
            a: [
              'Cancellation and change terms may vary depending on the provider of the service or reservation. We share the relevant terms with you before booking.',
            ],
          },
        ],
      },
      {
        title: 'Our Services',
        items: [
          {
            q: 'Which services do you offer?',
            a: ['The main services we offer at Furkan Concierge are:'],
            list: [
              'VIP and personalised travel planning in Dubai',
              'Airport transfers and private cars',
              'Private yacht and boat trips',
              'Jet skiing, wakesurfing and water sports',
              'Desert safaris and special experiences',
              'Restaurant, beach club and event reservations',
              'Luxury car rental arrangements',
              'Padel, fitness and outdoor activities',
              'Wellness, spa, sauna and cold plunge experiences',
              'Corporate travel and event planning',
            ],
          },
          {
            q: 'Can you help with a Dubai visa?',
            a: [
              'Yes. We can explain the visa application process for your trip to Dubai and offer application support through suitable service providers. The outcome depends on the assessment of the relevant authorities.',
            ],
          },
          {
            q: 'Can you book restaurants, beach clubs or events?',
            a: [
              'Yes. Based on your preferences, budget and travel dates, we can research suitable options for restaurants, beach clubs, festivals, concerts and special events, and organise the reservations.',
            ],
          },
        ],
      },
      {
        title: 'Support and Contact',
        items: [
          {
            q: 'Can I stay in touch with you during my trip?',
            a: [
              'Of course. Depending on your needs, we help with planning before you travel, arrangements while you are away and the coordination of your reservations. The scope of contact and support depends on the service you choose.',
            ],
          },
          {
            q: 'Can you handle last-minute requests?',
            a: [
              'Subject to availability and providers’ terms, we can consider last-minute requests too. For popular restaurants, events and special occasions in particular, we recommend getting in touch in advance.',
            ],
          },
          {
            q: 'How do I get started?',
            a: [
              'Reach us through the WhatsApp button on our website. Once we understand your needs and expectations, we will send you suitable options and our quote.',
            ],
          },
        ],
      },
    ],
    cta: {
      title: 'Couldn’t find the answer you were looking for?',
      body: 'Get in touch to talk about tailored solutions and personalised services.',
      button: 'Contact Us on WhatsApp',
      whatsappMessage: 'Hello, I have a question about your services.',
    },
  },

  cta: {
    label: 'Contact',
    title: ['Tell us where you want to go.', 'We’ll plan the rest.'],
    body: 'Share your next trip, a special experience or simply the idea you have in mind. Let’s shape the details together.',
    button: 'Message Us on WhatsApp',
    note: 'Your journey begins here.',
    whatsappMessage: 'Hello, I would like to plan a trip.',
  },

  footer: {
    tagline: 'Your personal travel and lifestyle concierge, based in Dubai and working worldwide.',
    servicesTitle: 'Services',
    contactTitle: 'Contact',
    locationTitle: 'Location',
    location: 'Dubai, United Arab Emirates',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },

  stickyCta: 'Message us on WhatsApp',

  relocation: {
    meta: {
      title: 'Relocation to Dubai · Furkan Concierge',
      description:
        'One point of contact for families and individuals moving to Dubai: choosing a neighbourhood, finding a home, schools, residence visa, Emirates ID, company setup and every detail of the first months.',
    },
    hero: {
      eyebrow: 'Relocation to Dubai',
      titleLines: ['A new city,', 'one point of contact.'],
      accent: 'one point of contact.',
      lead:
        'We guide families and individuals considering a move to Dubai from the day they decide until the day they settle in. From the neighbourhood you will live in to your children’s school, from your bank account to setting up your company, we plan every step for you and put you in touch with the right people.',
      cta: 'Book a Call on WhatsApp',
      secondary: 'See the packages',
      imageAlt: 'A freshly opened suitcase in a sunlit flat with a city view',
    },
    steps: {
      label: 'What We Do',
      title: ['From the day you decide', 'to the day you settle in.'],
      items: [
        {
          title: 'First conversation',
          body: 'We listen to your budget, your work, your family and your lifestyle, and together we map out the neighbourhoods that suit you and your plan.',
        },
        {
          title: 'Home',
          body: 'We connect you with trusted, licensed property agents who match your budget and expectations. We plan the viewings and explain what to check before you sign.',
        },
        {
          title: 'School',
          body: 'We prepare a school shortlist based on your preferred curriculum and organise school visits and the application timeline.',
        },
        {
          title: 'Paperwork',
          body: 'For your residence visa, Emirates ID and company setup, we refer you to specialists we trust and follow up on the process on your behalf.',
        },
        {
          title: 'Daily life',
          body: 'Bank account, phone line, car, health insurance, electricity and water: we are with you for every detail of the first months.',
        },
        {
          title: 'The first 30 days',
          body: 'Once you have moved, we are still a single WhatsApp message away.',
        },
      ],
    },
    packages: {
      label: 'Packages',
      title: ['As much support', 'as you need.'],
      featured: 'Most complete',
      items: [
        { title: 'Discovery Call', body: 'A one-hour, one-to-one call and a relocation roadmap made for you.' },
        { title: 'Home & School', body: 'Choosing a neighbourhood, finding a home and the school process.' },
        { title: 'Full Relocation', body: 'Every step, plus 30 days of personal support after you move.' },
      ],
      pricing: 'Every move is different. Pricing is set after our first conversation, based on what you need.',
      ask: 'Ask about this package',
      askPrefix: 'Hello, I would like to know more about this relocation package:',
    },
    cta: {
      title: ['Let’s talk about your move.'],
      button: 'Book a Call on WhatsApp',
      whatsappMessage: 'Hello, I would like to book a call about relocating to Dubai.',
    },
    more: 'See the Details',
  },

  enquiry: {
    meta: {
      title: 'Make an Enquiry · Furkan Concierge',
      description:
        'Share your destination, dates and expectations, and we will be in touch as soon as possible with tailored suggestions and the next steps.',
    },
    homeLink: 'Fill in the enquiry form',
    hero: {
      eyebrow: 'Personal Concierge Enquiry',
      titleLines: ['Let’s plan the journey', 'you’ve been dreaming of.'],
      /** Word in the last line set in Champagne italic. */
      accent: 'dreaming of.',
      lead:
        'Share your destination, dates and expectations. We will be in touch as soon as possible with tailored suggestions and the next steps.',
    },
    form: {
      title: 'Enquiry form',
      requiredNote: 'marks required fields.',
      optional: 'Optional',
      groups: { trip: 'Your trip', contact: 'How to reach you' },
      destination: { label: 'Destination', placeholder: 'Maldives, Dubai, Bali, Paris...' },
      dates: { label: 'Travel dates', start: 'Start', end: 'End' },
      guests: { label: 'Number of guests' },
      services: {
        label: 'What do you need?',
        placeholder: 'Please select',
        selected: 'services selected',
        done: 'Done',
        remove: 'Remove:',
        options: [
          'Honeymoon Planning',
          'Wellness Travel',
          'Hotel & Villa Reservations',
          'Flight Planning',
          'Restaurant Reservations',
          'Yacht & Boat Charter',
          'Private Jet',
          'VIP Transfer & Chauffeur',
          'Nightlife & VIP Reservations',
          'Marriage Proposal Planning',
          'Birthdays & Special Occasions',
          'Event & Party Planning',
          'Family Travel',
          'Corporate Travel',
          'Personal Shopping & Lifestyle',
          'Other',
        ],
        other: 'Other',
      },
      other: { label: 'Briefly tell us what you need' },
      details: {
        label: 'Anything you would like to add',
        placeholder:
          'Preferred hotels, a special celebration, dietary requirements, budget range or any other details that matter to you...',
        counterSuffix: 'characters',
      },
      name: { label: 'Full name' },
      phone: { label: 'WhatsApp number', placeholder: '+44 ...', hint: 'Including the country code, for example +44 or +971.' },
      email: { label: 'Email address' },
      preference: { label: 'How should we contact you?', whatsapp: 'WhatsApp', email: 'Email' },
      consent: {
        before: 'I agree to my information being processed under the ',
        link: 'Privacy Policy',
        after: ' so that my enquiry can be answered.',
      },
      submitWhatsapp: 'Send via WhatsApp',
      submitEmail: 'Send via email',
      noscript: 'JavaScript is required to send the form. You can also send us your enquiry directly on WhatsApp:',
      afterSubmit: 'When you press Send, your enquiry reaches us through WhatsApp or your email app.',
    },
    errors: {
      destination: 'Please enter a destination.',
      startDate: 'Please select a start date.',
      pastDate: 'Please select today or a later date.',
      endDate: 'The end date cannot be before the start date.',
      guests: 'There must be at least 1 guest.',
      services: 'Please select at least one service.',
      other: 'Please briefly tell us what you need.',
      name: 'Please enter your full name.',
      phone: 'Please enter a valid WhatsApp number including the country code.',
      email: 'Please enter a valid email address.',
      consent: 'Please accept the privacy consent to continue.',
      summary: 'Please check the highlighted fields.',
      noWhatsapp: 'The WhatsApp link is currently unavailable. Please try again later.',
      noEmail: 'Our email address is currently unavailable. Please send your enquiry via WhatsApp.',
    },
    status: {
      whatsapp: 'WhatsApp has opened in a new tab. We will receive your enquiry once you send the message.',
      email: 'Your email app has opened. We will receive your enquiry once you press Send.',
    },
    message: {
      greeting: 'Hello Furkan Concierge, I would like to make a new enquiry.',
      emailSubject: 'New Concierge Enquiry — ',
      name: 'Full name',
      destination: 'Destination',
      start: 'Start date',
      end: 'End date',
      guests: 'Number of guests',
      services: 'Selected services',
      details: 'Additional details',
      email: 'Email',
      phone: 'WhatsApp number',
      preference: 'Preferred contact channel',
    },
    contact: {
      title: 'Contact us directly',
      whatsapp: 'WhatsApp',
      whatsappLink: 'Send a message',
      email: 'Email',
      response: 'Response time',
      responseValue: 'We reply as soon as possible',
      area: 'Service area',
      areaValue: 'Based in Dubai, working worldwide',
      processTitle: 'What happens next?',
      steps: ['Share your enquiry', 'We define your needs together', 'We prepare your tailored plan'],
    },
  },
};
