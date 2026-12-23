/**
 * Turkish copy — the primary language of the site.
 * To add a language: copy es.ts, translate the values, register it in ./index.ts
 * (dictionaries + routes) and add its pages under src/pages/<locale>/.
 */
/** One FAQ entry: answer paragraphs, plus an optional bullet list after them. */
export interface FaqItem {
  q: string;
  a: string[];
  list?: string[];
}
export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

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
    { label: 'Taşınma', href: '/dubaiye-tasinma' },
    { label: 'Nasıl Çalışır', href: '#nasil-calisir' },
    { label: 'Neden Biz', href: '#neden-biz' },
    { label: 'SSS', href: '#sss' },
    { label: 'İletişim', href: '/talep' },
  ],
  langSwitch: { label: 'Dil seçimi', short: 'TR', name: 'Türkçe' },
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

  faq: {
    label: 'SSS',
    title: ['Sıkça Sorulan', 'Sorular'],
    subtitle: 'Furkan Concierge hizmetleri hakkında merak ettiğiniz her şey.',
    groups: [
      {
        title: 'Genel Bilgiler',
        items: [
          {
            q: 'Concierge hizmeti nedir?',
            a: [
              'Concierge, seyahatinizi veya Dubai’deki günlük yaşamınızı daha konforlu, kolay ve kişiselleştirilmiş hale getiren özel asistanlık hizmetidir. Furkan Concierge olarak ihtiyaçlarınızı anlayarak size en uygun deneyimleri planlıyor, rezervasyonlarınızı organize ediyor ve süreç boyunca Türkçe destek sağlıyoruz.',
            ],
          },
          {
            q: 'Furkan Concierge kimler için hizmet veriyor?',
            a: [
              'Başta Dubai’yi ziyaret eden Türk misafirler olmak üzere, Dubai’de yaşayan, iş seyahati gerçekleştiren veya özel organizasyonlar planlayan bireylere ve şirketlere hizmet veriyoruz.',
            ],
          },
          {
            q: 'Sadece Dubai’de mi hizmet veriyorsunuz?',
            a: [
              'Dubai merkezli çalışıyoruz. Bununla birlikte, talebinize ve hizmetin kapsamına bağlı olarak Abu Dhabi ve diğer uluslararası destinasyonlarda da organizasyon ve seyahat desteği sunabiliyoruz.',
            ],
          },
        ],
      },
      {
        title: 'Ücretlendirme ve Ödeme',
        items: [
          {
            q: 'Concierge hizmetinin ücreti ne kadar?',
            a: [
              'Hizmet ücretleri talebinizin kapsamına, süresine ve ihtiyaçlarınıza göre değişiklik gösterir. Bazı hizmetlerde sabit organizasyon ücreti, bazılarında ise kişiye özel fiyatlandırma uygulanır. İhtiyaçlarınızı öğrendikten sonra size önceden şeffaf bir fiyat teklifi sunuyoruz.',
            ],
          },
          {
            q: 'Nasıl ödeme yapabilirim?',
            a: [
              'Ödeme yöntemleri, tercih edilen hizmete ve rezervasyon sağlayıcısına göre değişebilir. Ödeme detayları, toplam tutar ve varsa ön ödeme koşulları rezervasyon öncesinde açıkça paylaşılır.',
            ],
          },
          {
            q: 'Rezervasyon iptali veya değişiklik yapılabilir mi?',
            a: [
              'İptal ve değişiklik koşulları, satın alınan hizmetin veya rezervasyonun sağlayıcısına göre farklılık gösterebilir. Rezervasyon öncesinde ilgili koşulları sizinle paylaşıyoruz.',
            ],
          },
        ],
      },
      {
        title: 'Hizmetlerimiz',
        items: [
          {
            q: 'Hangi hizmetleri sunuyorsunuz?',
            a: ['Furkan Concierge kapsamında sunduğumuz başlıca hizmetler:'],
            list: [
              'Dubai’de VIP ve kişiselleştirilmiş seyahat planlaması',
              'Havalimanı transferi ve özel araç organizasyonu',
              'Özel yat ve tekne turları',
              'Jet ski, wake surf ve su sporları',
              'Çöl safarisi ve özel deneyimler',
              'Restoran, beach club ve etkinlik rezervasyonları',
              'Lüks araç kiralama organizasyonu',
              'Padel, fitness ve outdoor aktiviteler',
              'Wellness, spa, sauna ve cold plunge deneyimleri',
              'Kurumsal seyahat ve etkinlik organizasyonu',
            ],
          },
          {
            q: 'Dubai vizesi konusunda yardımcı oluyor musunuz?',
            a: [
              'Evet. Dubai seyahatiniz için vize başvuru sürecinde bilgilendirme ve uygun hizmet sağlayıcılar üzerinden başvuru desteği sunabiliyoruz. Başvuru sonucu ilgili resmi makamların değerlendirmesine bağlıdır.',
            ],
          },
          {
            q: 'Restoran, beach club veya etkinlik rezervasyonu yapabilir misiniz?',
            a: [
              'Evet. Tercihlerinize, bütçenize ve seyahat tarihinize göre restoran, beach club, festival, konser ve özel etkinlikler için uygun seçenekleri araştırıp rezervasyon sürecini organize edebiliriz.',
            ],
          },
        ],
      },
      {
        title: 'Destek ve İletişim',
        items: [
          {
            q: 'Seyahatim boyunca sizinle iletişimde kalabilir miyim?',
            a: [
              'Kesinlikle. İhtiyacınıza göre seyahat öncesinde planlama, seyahat sırasında organizasyon desteği ve rezervasyonlarınızla ilgili koordinasyon sağlıyoruz. İletişim ve destek kapsamı, aldığınız hizmete göre belirlenir.',
            ],
          },
          {
            q: 'Son dakika taleplerimi karşılayabilir misiniz?',
            a: [
              'Müsaitlik ve hizmet sağlayıcıların koşullarına bağlı olarak son dakika taleplerinizi de değerlendirebiliriz. Ancak özellikle popüler restoranlar, etkinlikler ve özel organizasyonlar için önceden iletişime geçmenizi öneriyoruz.',
            ],
          },
          {
            q: 'Nasıl hizmet alabilirim?',
            a: [
              'Web sitemizdeki WhatsApp iletişim butonu üzerinden bize ulaşabilirsiniz. İhtiyaçlarınızı ve beklentilerinizi öğrendikten sonra size uygun seçenekleri ve fiyat teklifimizi iletiyoruz.',
            ],
          },
        ],
      },
    ] as FaqGroup[],
    cta: {
      title: 'Aradığınız cevabı bulamadınız mı?',
      body: 'Size özel çözümler ve kişiselleştirilmiş hizmetler hakkında bizimle iletişime geçin.',
      button: 'WhatsApp Üzerinden İletişime Geçin',
      whatsappMessage: 'Merhaba, hizmetleriniz hakkında bir sorum var.',
    },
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

  relocation: {
    meta: {
      title: 'Dubai’ye Taşınma Danışmanlığı · Furkan Concierge',
      description:
        'Dubai’ye taşınan aileler ve bireyler için tek muhatap: semt seçimi, ev arama, okul, oturum vizesi, Emirates ID, şirket kurulumu ve ilk ayların tüm detayları.',
    },
    hero: {
      eyebrow: 'Dubai’ye Taşınma Danışmanlığı',
      titleLines: ['Yeni bir şehir,', 'tek bir muhatap.'],
      accent: 'tek bir muhatap.',
      lead:
        'Dubai’ye taşınmayı düşünen ailelere ve bireylere, kararın ilk gününden yerleştikleri güne kadar eşlik ediyoruz. Hangi semtte yaşayacağınızdan çocuklarınızın okuluna, banka hesabınızdan şirket kurulumunuza kadar her adımı sizin için planlıyor, doğru kişilerle buluşturuyoruz.',
      cta: 'WhatsApp’tan Görüşme Planlayın',
      secondary: 'Paketleri inceleyin',
      imageAlt: 'Şehir manzaralı, gün ışığı alan bir dairede yeni açılmış bir valiz',
    },
    steps: {
      label: 'Neler Yapıyoruz?',
      title: ['Kararın ilk gününden', 'yerleştiğiniz güne.'],
      items: [
        {
          title: 'Ön görüşme',
          body: 'Bütçenizi, iş durumunuzu, ailenizi ve yaşam tarzınızı dinliyor, size uygun semtleri ve yol haritasını birlikte çıkarıyoruz.',
        },
        {
          title: 'Ev',
          body: 'Bütçenize ve beklentinize göre güvenilir, lisanslı emlak danışmanlarıyla sizi buluşturuyoruz. Ev gezilerini planlıyor, sözleşme öncesi dikkat etmeniz gerekenleri anlatıyoruz.',
        },
        {
          title: 'Okul',
          body: 'Müfredat tercihinize göre okul kısa listesi hazırlıyor, okul ziyaretlerini ve başvuru takvimini organize ediyoruz.',
        },
        {
          title: 'Resmi işlemler',
          body: 'Oturum vizesi, Emirates ID ve şirket kurulumu için güvendiğimiz uzmanlara yönlendiriyor, süreci sizin adınıza takip ediyoruz.',
        },
        {
          title: 'Günlük hayat',
          body: 'Banka hesabı, telefon hattı, araç, sağlık sigortası ve elektrik-su aboneliği gibi ilk ayların tüm detaylarında yanınızdayız.',
        },
        {
          title: 'İlk 30 gün',
          body: 'Taşındıktan sonra da tek bir WhatsApp mesajıyla bize ulaşabilirsiniz.',
        },
      ],
    },
    packages: {
      label: 'Paketler',
      title: ['İhtiyacınız kadar', 'destek.'],
      featured: 'En kapsamlı',
      items: [
        { title: 'Keşif Görüşmesi', body: '1 saatlik birebir görüşme ve size özel taşınma yol haritası.' },
        { title: 'Ev ve Okul', body: 'Semt seçimi, ev arama ve okul süreci.' },
        { title: 'Tam Taşınma', body: 'Tüm adımlar ve taşındıktan sonra 30 gün kişisel destek.' },
      ],
      pricing: 'Her taşınma farklıdır. Fiyatlandırma, ihtiyacınıza göre görüşme sonrası belirlenir.',
      ask: 'Bu paketi sorun',
      askPrefix: 'Merhaba, Dubai’ye taşınma danışmanlığı kapsamında şu paket hakkında bilgi almak istiyorum:',
    },
    cta: {
      title: ['Taşınmayı konuşalım.'],
      button: 'WhatsApp’tan Görüşme Planlayın',
      whatsappMessage: 'Merhaba, Dubai’ye taşınma danışmanlığı için bir görüşme planlamak istiyorum.',
    },
    more: 'Detayları İnceleyin',
  },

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
