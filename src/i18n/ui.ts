export const locales = ['it', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'it';

export const pages = ['home', 'services', 'manifesto', 'contact'] as const;
export type Page = (typeof pages)[number];

export const routes: Record<Page, Record<Locale, string>> = {
  home: { it: '/', en: '/en/' },
  services: { it: '/servizi/', en: '/en/services/' },
  manifesto: { it: '/manifesto/', en: '/en/manifesto/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
};

export const ui = {
  it: {
    site: {
      name: 'Studio Devastante',
      copyright: '© 2026 Studio Devastante di Nicola Perantoni',
      vat: 'P.IVA 04623590231',
      privacy: 'Privacy',
      cookies: 'Cookie',
      consent: 'Preferenze',
    },
    seo: {
      ogLocale: 'it_IT',
      jobTitle: 'Fotografo',
      offers: [
        'Reportage di gare ed eventi',
        'Campagne ed editoriali',
        'Fotografia still-life',
        'Ritratti',
      ],
      ogImageAlt: 'Studio Devastante — fotografia di Nicola Perantoni, Verona',
      pages: {
        home: {
          title: 'Studio Devastante — Fotografia di Nicola Perantoni, Verona',
          description:
            'Studio Devastante è lo studio fotografico di Nicola Perantoni, con base a Verona: reportage, editoriali e campagne, in studio o outdoor. Still-life e video.',
        },
        services: {
          title: 'Servizi — Studio Devastante',
          description:
            'Reportage di gare ed eventi, campagne ed editoriali, fotografia still-life e ritratti. Studio Devastante, Verona: disponibile in Italia e all’estero.',
        },
        manifesto: {
          title: 'Manifesto — Studio Devastante',
          description:
            'Realizziamo reportage, editoriali e campagne, in studio o outdoor. Still-life e video. Crediamo fortemente nell’immagine come racconto di una storia.',
        },
        contact: {
          title: 'Contatti — Studio Devastante',
          description:
            'Contatta Studio Devastante: email, WhatsApp e Instagram. Con base a Verona, disponibile ovunque.',
        },
      },
    },
    menu: {
      open: 'Menu',
      close: 'Chiudi',
      aria: 'Sezioni',
      items: { home: 'Home', services: 'Servizi', manifesto: 'Manifesto', contact: 'Contatti' },
    },
    contacts: {
      email: 'Email',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      location: 'Sede',
      locationValue: 'Italia — Disponibile ovunque',
      portfolio: 'Portfolio',
      groupWhere: 'Dove',
      groupContact: 'Contatti',
      groupFollow: 'Seguici su',
      portfolioLink: 'Scarica il PDF',
      portfolioPdf: '/portfolio-it.pdf',
    },
    home: {
      stageAria:
        'Foto. Scorri con la rotella, trascina, usa le frecce o clicca una foto per portarla al centro.',
      photoAlt: (i: number, n: number) => `Fotografia di Nicola Perantoni, ${i} di ${n}`,
      claim: [
        'Realizziamo reportage, editoriali e campagne, in studio o outdoor. Still‑life e video.',
        'Crediamo fortemente nell’immagine come racconto di una storia, e grazie a essa cerchiamo sempre di alzare l’asticella, come un atleta.',
      ],
      arrowsAria: 'Scorri le foto',
      prev: 'Foto precedente',
      next: 'Foto successiva',
    },
    services: {
      title: 'Servizi',
      items: [
        { title: 'Reportage di gare ed eventi', desc: 'Dalla partenza al traguardo.' },
        {
          title: 'Campagne ed editoriali',
          desc: 'Shooting per brand e magazine, in studio oppure on site.',
        },
        {
          title: 'Fotografia still-life',
          desc: 'Prodotti, materiali, texture e componenti tecnici.',
        },
        { title: 'Ritratti', desc: 'Dinamici, primi piani e contestualizzati.' },
      ],
    },
    manifesto: {
      title: 'Manifesto',
      points: [
        'Amiamo il movimento, l’adrenalina, la tranquillità e il silenzio che anticipano la performance, il sogno del record personale, la forza, la mentalità e la grinta necessarie per raggiungere il proprio obiettivo. Qualsiasi esso sia.',
        'Ci nutriamo di tutto ciò che può stimolare la nostra creatività: arte, musica, libri, cinema e design.',
        'Cerchiamo il silenzio, la natura, il tempo passato con il proprio sé.',
        'Coltiviamo la contaminazione tra persone, discipline e arti.',
        'La fotografia è la nostra cura.',
      ],
    },
    contact: {
      title: 'Contatti',
      intro:
        'Ci piace conoscere nuove persone. Ci piace affrontare nuove sfide. Ci piace anche il caffè: contattaci, e prendiamone uno insieme.',
    },
  },
  en: {
    site: {
      name: 'Studio Devastante',
      copyright: '© 2026 Studio Devastante by Nicola Perantoni',
      vat: 'VAT IT04623590231',
      privacy: 'Privacy',
      cookies: 'Cookies',
      consent: 'Preferences',
    },
    seo: {
      ogLocale: 'en_US',
      jobTitle: 'Photographer',
      offers: [
        'Race and event coverage',
        'Campaigns and editorials',
        'Still-life photography',
        'Portraits',
      ],
      ogImageAlt: 'Studio Devastante — photography by Nicola Perantoni, Verona',
      pages: {
        home: {
          title: 'Studio Devastante — Photography by Nicola Perantoni, Verona',
          description:
            'Studio Devastante is the photography studio of Nicola Perantoni, based in Verona, Italy: reportage, editorials and campaigns, in studio or outdoors. Still-life and video.',
        },
        services: {
          title: 'Services — Studio Devastante',
          description:
            'Race and event coverage, campaigns and editorials, still-life photography and portraits. Studio Devastante, Verona: available in Italy and abroad.',
        },
        manifesto: {
          title: 'Manifesto — Studio Devastante',
          description:
            'We shoot reportage, editorials and campaigns, in studio or outdoors. Still-life and video. We firmly believe in images as a way to tell a story.',
        },
        contact: {
          title: 'Contact — Studio Devastante',
          description:
            'Get in touch with Studio Devastante: email, WhatsApp and Instagram. Based in Verona, available anywhere.',
        },
      },
    },
    menu: {
      open: 'Menu',
      close: 'Close',
      aria: 'Sections',
      items: { home: 'Home', services: 'Services', manifesto: 'Manifesto', contact: 'Contact' },
    },
    contacts: {
      email: 'Email',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      location: 'Location',
      locationValue: 'Italy — Available anywhere',
      portfolio: 'Portfolio',
      groupWhere: 'Where',
      groupContact: 'Contact',
      groupFollow: 'Follow us',
      portfolioLink: 'Download the PDF',
      portfolioPdf: '/portfolio-en.pdf',
    },
    home: {
      stageAria:
        'Photos. Scroll with the wheel, drag, use the arrows or click a photo to bring it to the centre.',
      photoAlt: (i: number, n: number) => `Photograph by Nicola Perantoni, ${i} of ${n}`,
      claim: [
        'We shoot reportage, editorials and campaigns, in studio or outdoors. Still‑life and video.',
        'We firmly believe in images as a way to tell a story, and through them we always try to raise the bar, like an athlete.',
      ],
      arrowsAria: 'Browse the photos',
      prev: 'Previous photo',
      next: 'Next photo',
    },
    services: {
      title: 'Services',
      items: [
        { title: 'Race and event coverage', desc: 'From start to finish.' },
        {
          title: 'Campaigns and editorials',
          desc: 'Shoots for brands and magazines, in studio or on site.',
        },
        {
          title: 'Still-life photography',
          desc: 'Products, materials, textures and technical components.',
        },
        { title: 'Portraits', desc: 'Dynamic, close-up and in context.' },
      ],
    },
    manifesto: {
      title: 'Manifesto',
      points: [
        'We love movement, adrenaline, the calm and silence that come before a performance, the dream of a personal best, the strength, the mindset and the grit it takes to reach your goal. Whatever it may be.',
        'We feed on everything that can stimulate our creativity: art, music, books, cinema and design.',
        'We seek silence, nature, time spent with oneself.',
        'We cultivate the cross-pollination of people, disciplines and arts.',
        'Photography is our cure.',
      ],
    },
    contact: {
      title: 'Contact',
      intro:
        "We like meeting new people. We like taking on new challenges. We also like coffee: get in touch, and let's have one together.",
    },
  },
} as const;
