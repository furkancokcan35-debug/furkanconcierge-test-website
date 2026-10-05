/**
 * Turkish copy — the primary language of the site.
 * To add English: copy this file to en.ts, translate the values,
 * register it in ./index.ts and add a page at src/pages/en/index.astro.
 */
export const tr = {
  lang: 'tr',
  locale: 'tr_TR',

  meta: {
    title: 'Furkan Concierge · Kişisel Seyahat ve Yaşam Concierge’i · Dubai’den Dünyaya',
    description:
      'Dubai merkezli kişisel seyahat ve yaşam concierge hizmeti. Kişiye özel seyahat planlama, restoran ve gece hayatı erişimi, VIP karşılama, araç kiralama ve kurumsal hizmetler; Dubai’de ve dünyanın farklı noktalarında.',
    ogImageAlt: 'Positano’da denize bakan otel terasları ve koyda demirli tekneler',
  },

  a11y: {
    skip: 'İçeriğe geç',
    menuOpen: 'Menüyü aç',
    menuClose: 'Menüyü kapat',
    mainNav: 'Ana menü',
    home: 'Furkan Concierge ana sayfa',
    newTab: '(WhatsApp yeni sekmede açılır)',
  },

  nav: [
    { label: 'Hizmetler', href: '#hizmetler' },
    { label: 'Nasıl Çalışır', href: '#nasil-calisir' },
    { label: 'Neden Biz', href: '#neden-biz' },
    { label: 'İletişim', href: '/talep' },
  ],
  navCta: 'WhatsApp',
  menuLabel: 'Menü',
  closeLabel: 'Kapat',

  hero: {
    eyebrow: 'Kişisel Seyahat & Yaşam Concierge',
    titleLines: ['Sizin için tasarlanan yolculuklar.', 'Dubai’den dünyaya.'],
    lead:
      'Seyahatinizden özel deneyimlere, rezervasyonlardan yaşam tarzı hizmetlerine kadar her detayı sizin için planlıyor; Dubai’de ve dünyanın farklı noktalarında size özel bir deneyim yaratıyoruz.',
    primaryCta: 'Deneyiminizi Planlayalım',
    secondaryCta: 'Hizmetleri Keşfedin',
    scroll: 'Kaydırın',
    imageAlt: 'Positano’da denize bakan otel terasları, çam ağacı ve koyda demirli tekneler',
  },

  intro: {
    label: 'Yaklaşımımız',
    imageAlt: 'Palmiyeler ve ahşap bungalovlar arasında turkuaz havuzu ve şezlonglarıyla tropik bir butik otel',
    statement: ['Sadece bir seyahat planlayıcısı değil,', 'kişisel seyahat ve', 'yaşam partneriniz.'],
    body: [
      'Furkan Concierge; Dubai’de ve dünyanın farklı noktalarında yeni deneyimler keşfetmek, seyahatlerini daha kişisel hale getirmek ve detaylarla uğraşmadan zamanının tadını çıkarmak isteyenler için tasarlanmış bir seyahat ve yaşam concierge hizmetidir.',
      'İyi bir restoran keşfetmekten özel bir deneyim planlamaya, ulaşım ve rezervasyonlardan tamamen kişiselleştirilmiş seyahat rotalarına kadar sürecin her aşamasında yanınızdayız.',
    ],
    aim: 'Amacımız size hazır paketler sunmak değil; ilgi alanlarınıza, seyahat tarzınıza ve beklentilerinize göre size özel bir deneyim yaratmak.',
    pillars: ['Seyahat', 'Deneyimler', 'Rezervasyon', 'Karşılama', 'Yaşam'],
  },

  services: {
    label: 'Ne Sunuyoruz',
    title: ['Deneyiminizi', 'biz planlayalım.'],
    intro:
      'Tek bir akşam yemeğinden bütün bir seyahate kadar; ihtiyacınız olan her şeyi tek bir kişiyle, tek bir mesajla planlayın.',
    cta: 'Bilgi Alın',
    counter: 'Hizmet',
    swipeHint: 'Kaydırarak keşfedin',
    whatsappPrefix: 'Merhaba, şu hizmet hakkında bilgi almak istiyorum:',
  },

  process: {
    label: 'Nasıl Çalışır',
    quote: 'Kişisel erişim, özenle düzenlenmiş.',
    title: ['Her şey', 'tek bir mesajla başlar.'],
    steps: [
      {
        title: 'Bize yazın',
        body: 'WhatsApp üzerinden tarihlerinizi, kimlerle seyahat ettiğinizi ve nasıl bir deneyim hayal ettiğinizi paylaşın.',
      },
      {
        title: 'Planı birlikte kuralım',
        body: 'Size uygun seçenekleri öneriyor, her detayı sizinle netleştiriyoruz. Gereksiz seçenek yok, yalnızca size uyanlar.',
      },
      {
        title: 'Gerisini biz düzenleyelim',
        body: 'Rezervasyonlar, transferler ve programınız baştan sona koordine edilir. Seyahatiniz boyunca bir mesaj uzağınızdayız.',
      },
    ],
    imageAlt: 'Çöl kumunu parmaklarının arasından bırakan bir el',
    cta: 'İlk mesajı gönderin',
  },

  why: {
    label: 'Neden Furkan Concierge',
    title: ['Dünyayı sadece gezmedim.', 'İçinde yaşadım.'],
    body: [
      'Farklı ülkelerde yaşamak, uluslararası şirketlerde çalışmak ve dünyanın dört bir yanından insanlarla aynı ortamı paylaşmak bana seyahate yalnızca turist gözüyle değil, yerel kültürleri ve farklı yaşam tarzlarını anlayarak bakmayı öğretti.',
      'Dört dilde iletişim kurabilmem ve yıllar içinde oluşan uluslararası deneyimim sayesinde farklı destinasyonlarda doğru insanlara, mekanlara ve deneyimlere ulaşmak çok daha doğal hale geliyor.',
      'Furkan Concierge’i kurarken amacım da tam olarak buydu: kendi seyahatlerimde aradığım kişisel, güvenilir ve gerçekten işe yarayan desteği başkalarına sunmak.',
    ],
    signature: 'Furkan',
    signatureRole: 'Kurucu, Furkan Concierge',
    stats: [
      { value: '70+', label: 'Ülke Deneyimi' },
      { value: '7 Yıl', label: 'Dubai Deneyimi' },
      { value: '4 Dil', label: 'Uluslararası İletişim' },
      { value: 'Global', label: 'Bakış Açısı' },
    ],
    imageAlt: 'Bir Avrupa şehrinin kiremit çatılarına açılan pencerenin önünde oturan bir yolcunun silueti',
  },

  gallery: {
    label: 'Seçilmiş Anlar',
    title: ['Dünyanın farklı', 'köşelerinden.'],
    body: 'Bazen bir yarış hafta sonu, bazen okyanusun ortasında birkaç gün, bazen de hiç planlamadığınız bir deneyim. Seyahati unutulmaz yapan çoğu zaman bu anlar.',
  },

  global: {
    label: 'Dubai’den Dünyaya',
    title: ['Merkezimiz Dubai.', 'Planlarımız sınırsız.'],
    body:
      'Dubai’de günlük yaşamı bilen yerel bir bakış; dünyanın farklı köşelerinde ise 70’ten fazla ülkede edinilmiş bir seyahat deneyimi. Bir sonraki rotanız nereye uzanırsa uzansın, planlamada yanınızdayız.',
    columns: [
      {
        title: 'Dubai’de',
        body: 'Özel turlar, restoranlar, transferler, su sporları ve şehirde yaşamın ilk adımları.',
      },
      {
        title: 'Dünyada',
        body: 'Akdeniz’den Asya’ya rota tasarımı, konaklama ve restoran rezervasyonları, etkinlik ve deneyim planlaması.',
      },
    ],
    imageAlt: 'Dubai kıyı şeridinin ve Palm Jumeirah’nın havadan görünümü',
  },

  cta: {
    label: 'İletişim',
    title: ['Nereye gitmek istediğinizi söyleyin.', 'Gerisini biz planlayalım.'],
    body: 'Bir sonraki seyahatinizi, özel bir deneyimi veya sadece aklınızdaki fikri bizimle paylaşın. Detayları birlikte şekillendirelim.',
    button: 'WhatsApp’tan Yazın',
    note: 'Seyahatiniz burada başlıyor.',
    whatsappMessage: 'Merhaba, bir seyahat planlamak istiyorum.',
  },

  footer: {
    tagline: 'Dubai merkezli, dünya genelinde kişisel seyahat ve yaşam concierge’i.',
    servicesTitle: 'Hizmetler',
    contactTitle: 'İletişim',
    locationTitle: 'Konum',
    location: 'Dubai, Birleşik Arap Emirlikleri',
    rights: 'Tüm hakları saklıdır.',
    backToTop: 'Başa dön',
  },

  stickyCta: 'WhatsApp’tan yazın',

  enquiry: {
    meta: {
      title: 'Talep Oluşturun · Furkan Concierge',
      description:
        'Destinasyonunuzu, tarihlerinizi ve beklentilerinizi paylaşın; size özel öneriler ve sonraki adımlar için en kısa sürede sizinle iletişime geçelim.',
    },
    homeLink: 'Talep formunu doldurun',
    hero: {
      eyebrow: 'Kişisel Concierge Talebi',
      titleLines: ['Hayalinizdeki yolculuğu', 'birlikte planlayalım.'],
      /** Word in the last line set in Champagne italic. */
      accent: 'planlayalım.',
      lead:
        'Destinasyonunuzu, tarihlerinizi ve beklentilerinizi paylaşın. Size özel öneriler ve sonraki adımlar için en kısa sürede sizinle iletişime geçelim.',
    },
    form: {
      title: 'Talep formu',
      requiredNote: 'işaretli alanlar zorunludur.',
      optional: 'İsteğe bağlı',
      groups: { trip: 'Seyahatiniz', contact: 'Size ulaşabilmemiz için' },
      destination: { label: 'Destinasyon', placeholder: 'Maldivler, Dubai, Bali, Paris...' },
      dates: { label: 'Seyahat tarihleri', start: 'Başlangıç', end: 'Bitiş' },
      guests: { label: 'Misafir sayısı' },
      services: {
        label: 'Neye ihtiyacınız var?',
        placeholder: 'Seçiniz',
        selected: 'hizmet seçildi',
        done: 'Tamam',
        remove: 'Kaldır:',
        options: [
          'Balayı Organizasyonu',
          'Wellness Turizmi',
          'Otel & Villa Rezervasyonu',
          'Uçuş Planlaması',
          'Restoran Rezervasyonu',
          'Yat & Tekne Kiralama',
          'Özel Jet',
          'VIP Transfer & Şoförlü Araç',
          'Gece Hayatı & VIP Rezervasyon',
          'Evlilik Teklifi Organizasyonu',
          'Doğum Günü & Özel Gün',
          'Etkinlik & Davet Organizasyonu',
          'Aile Seyahati',
          'Kurumsal Seyahat',
          'Kişisel Alışveriş & Lifestyle',
          'Diğer',
        ],
        other: 'Diğer',
      },
      other: { label: 'İhtiyacınızı kısaca belirtin' },
      details: {
        label: 'Eklemek istediğiniz detaylar',
        placeholder:
          'Tercih ettiğiniz oteller, özel bir kutlama, beslenme ihtiyaçları, bütçe aralığı veya sizin için önemli diğer detaylar...',
        counterSuffix: 'karakter',
      },
      name: { label: 'Ad soyad' },
      phone: { label: 'WhatsApp numarası', placeholder: '+971 ...', hint: 'Ülke koduyla birlikte, örneğin +90 veya +971.' },
      email: { label: 'E-posta adresi' },
      preference: { label: 'Size nasıl ulaşalım?', whatsapp: 'WhatsApp', email: 'E-posta' },
      consent: {
        before: 'Talebime yanıt verilebilmesi için bilgilerimin ',
        link: 'Gizlilik Politikası',
        after: ' kapsamında işlenmesini kabul ediyorum.',
      },
      submitWhatsapp: 'WhatsApp ile gönder',
      submitEmail: 'E-posta ile gönder',
      noscript: 'Formu göndermek için JavaScript gereklidir. Talebinizi doğrudan WhatsApp’tan da iletebilirsiniz:',
      afterSubmit: 'Gönder’e bastığınızda talebiniz WhatsApp veya e-posta uygulamanızdan bize ulaşır.',
    },
    errors: {
      destination: 'Lütfen bir destinasyon girin.',
      startDate: 'Lütfen başlangıç tarihini seçin.',
      pastDate: 'Lütfen bugün veya sonrası için bir tarih seçin.',
      endDate: 'Bitiş tarihi başlangıç tarihinden önce olamaz.',
      guests: 'Misafir sayısı en az 1 olmalıdır.',
      services: 'Lütfen en az bir hizmet seçin.',
      other: 'Lütfen ihtiyacınızı kısaca belirtin.',
      name: 'Lütfen adınızı ve soyadınızı girin.',
      phone: 'Lütfen ülke koduyla birlikte geçerli bir WhatsApp numarası girin.',
      email: 'Lütfen geçerli bir e-posta adresi girin.',
      consent: 'Devam etmek için gizlilik onayını kabul edin.',
      summary: 'Lütfen işaretli alanları kontrol edin.',
      noWhatsapp: 'WhatsApp bağlantısı şu anda kullanılamıyor. Lütfen daha sonra tekrar deneyin.',
      noEmail: 'E-posta adresimiz şu anda kullanılamıyor. Lütfen talebinizi WhatsApp ile gönderin.',
    },
    status: {
      whatsapp: 'WhatsApp yeni sekmede açıldı. Mesajı gönderdiğinizde talebiniz bize ulaşacak.',
      email: 'E-posta uygulamanız açıldı. Gönder’e bastığınızda talebiniz bize ulaşacak.',
    },
    message: {
      greeting: 'Merhaba Furkan Concierge, yeni bir talep oluşturmak istiyorum.',
      emailSubject: 'Yeni Concierge Talebi — ',
      name: 'Ad Soyad',
      destination: 'Destinasyon',
      start: 'Başlangıç tarihi',
      end: 'Bitiş tarihi',
      guests: 'Misafir sayısı',
      services: 'Seçilen hizmetler',
      details: 'Ek detaylar',
      email: 'E-posta',
      phone: 'WhatsApp numarası',
      preference: 'Tercih edilen iletişim kanalı',
    },
    contact: {
      title: 'Doğrudan iletişim',
      whatsapp: 'WhatsApp',
      whatsappLink: 'Mesaj gönderin',
      email: 'E-posta',
      response: 'Yanıt süresi',
      responseValue: 'En kısa sürede dönüş yapıyoruz',
      area: 'Hizmet alanı',
      areaValue: 'Dubai merkezli, dünya genelinde',
      processTitle: 'Nasıl ilerliyor?',
      steps: ['Talebinizi paylaşın', 'İhtiyaçlarınızı birlikte netleştirelim', 'Size özel planı hazırlayalım'],
    },
  },
};

export type Dictionary = typeof tr;
