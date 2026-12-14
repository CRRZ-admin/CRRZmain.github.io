export const translations = {
  en: {
    lang: 'en',
    langName: 'English',
    langAlt: 'SI',
    langAltUrl: '/sl/',
    
    meta: {
      title: 'CRRZ d.o.o. – Machine Learning & Data Solutions',
      description: 'From messy data and manual work to systems that run themselves. ML models, data pipelines and automation that reach production.',
    },

    nav: {
      services: 'Services',
      process: 'Process',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },

    hero: {
      headline: 'From messy data and manual work to systems that run themselves.',
      subline: 'Stop losing time to repetitive tasks and unreliable data. Get ML models, automated pipelines and data systems that actually reach production.',
      ctaPrimary: 'Discuss your project',
      ctaSecondary: 'See services',
    },

    services: {
      title: 'Services',
      subtitle: 'Outcomes you can expect from working with us',
    },

    process: {
      title: 'How we work',
      subtitle: 'What to expect when you reach out',
      steps: [
        {
          title: 'Intro call',
          description: 'You share your situation, goals and constraints. No commitment.',
        },
        {
          title: 'Scope & proposal',
          description: 'You receive a clear scope document with deliverables and timeline.',
        },
        {
          title: 'Build with check-ins',
          description: 'You stay informed as we build, with regular updates.',
        },
        {
          title: 'Handover & documentation',
          description: 'You get everything documented and handed over to your team.',
        },
        {
          title: 'Optional support',
          description: 'You keep the system running smoothly with ongoing maintenance.',
        },
      ],
    },

    projects: {
      title: 'Projects',
      subtitle: 'Real results from recent work',
    },

    about: {
      title: 'About',
      paragraph1: 'CRRZ is a compact freelance engineering firm. We help companies turn raw data into working systems: ML models that predict and classify, pipelines that run on schedule, and automation that removes manual work.',
      paragraph2: 'You talk directly to the engineers doing the work. No layers, no handoffs, no surprises.',
    },

    contact: {
      title: 'Contact',
      subtitle: 'Ready to get your data working for you?',
      email: 'Email',
      formName: 'Your name',
      formEmail: 'Your email',
      formMessage: 'Message',
      formSubmit: 'Send message',
      formFallback: 'Or email us directly:',
      linkedin: 'LinkedIn',
    },

    footer: {
      copyright: '© {year} CRRZ d.o.o. All rights reserved.',
      privacy: 'When you use our contact form, we process your name, email and message to respond to your inquiry.',
    },
  },

  sl: {
    lang: 'sl',
    langName: 'Slovenščina',
    langAlt: 'EN',
    langAltUrl: '/',

    meta: {
      title: 'CRRZ d.o.o. – Strojno učenje in podatkovne rešitve',
      description: 'Od neurejenih podatkov in ročnega dela do sistemov, ki delujejo sami. ML modeli, podatkovni cevovodi in avtomatizacija, ki pridejo v produkcijo.',
    },

    nav: {
      services: 'Storitve',
      process: 'Proces',
      projects: 'Projekti',
      about: 'O nas',
      contact: 'Kontakt',
    },

    hero: {
      headline: 'Od neurejenih podatkov in ročnega dela do sistemov, ki delujejo sami.',
      subline: 'Nehajte izgubljati čas z repetitivnimi nalogami in nezanesljivimi podatki. Dobite ML modele, avtomatizirane cevovode in podatkovne sisteme, ki dejansko pridejo v produkcijo.',
      ctaPrimary: 'Pogovorimo se o vašem projektu',
      ctaSecondary: 'Poglejte storitve',
    },

    services: {
      title: 'Storitve',
      subtitle: 'Rezultati, ki jih lahko pričakujete od sodelovanja z nami',
    },

    process: {
      title: 'Kako delamo',
      subtitle: 'Kaj lahko pričakujete, ko se obrnete na nas',
      steps: [
        {
          title: 'Uvodni pogovor',
          description: 'Delite svojo situacijo, cilje in omejitve. Brez obveznosti.',
        },
        {
          title: 'Obseg in predlog',
          description: 'Prejmete jasen dokument z obsegom, rezultati in časovnico.',
        },
        {
          title: 'Gradnja s preverjanjem',
          description: 'Ostanete obveščeni med gradnjo, z rednimi posodobitvami.',
        },
        {
          title: 'Predaja in dokumentacija',
          description: 'Dobite vse dokumentirano in predano vaši ekipi.',
        },
        {
          title: 'Opcijska podpora',
          description: 'Ohranite sistem v gladkem delovanju s stalnim vzdrževanjem.',
        },
      ],
    },

    projects: {
      title: 'Projekti',
      subtitle: 'Pravi rezultati iz nedavnega dela',
    },

    about: {
      title: 'O nas',
      paragraph1: 'CRRZ je kompaktno samostojno inženirsko podjetje. Podjetjem pomagamo spremeniti surove podatke v delujoče sisteme: ML modele, ki napovedujejo in klasificirajo, cevovode, ki se izvajajo po urniku, in avtomatizacijo, ki odpravlja ročno delo.',
      paragraph2: 'Govorite neposredno z inženirji, ki delajo na projektu. Brez posrednikov, brez predaj, brez presenečenj.',
    },

    contact: {
      title: 'Kontakt',
      subtitle: 'Ste pripravljeni, da vaši podatki začnejo delati za vas?',
      email: 'E-pošta',
      formName: 'Vaše ime',
      formEmail: 'Vaš e-naslov',
      formMessage: 'Sporočilo',
      formSubmit: 'Pošlji sporočilo',
      formFallback: 'Ali nam pišite neposredno:',
      linkedin: 'LinkedIn',
    },

    footer: {
      copyright: '© {year} CRRZ d.o.o. Vse pravice pridržane.',
      privacy: 'Ko uporabite naš kontaktni obrazec, obdelujemo vaše ime, e-pošto in sporočilo, da odgovorimo na vaše povpraševanje.',
    },
  },
} as const;

export type Lang = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;
