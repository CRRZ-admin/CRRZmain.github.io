export const translations = {
  en: {
    lang: 'en',
    langName: 'English',
    langAlt: 'SI',
    langAltUrl: '/sl/',
    
    meta: {
      title: 'CRRZ d.o.o. – Machine Learning & Data Solutions',
      description: 'CRRZ builds machine learning models, data analysis and automated data processes, from first assessment to deployment in the cloud.',
    },

    nav: {
      services: 'Services',
      process: 'Process',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },

    hero: {
      headline: 'Machine learning and data solutions that get to production.',
      subline: 'CRRZ builds machine learning models, data analysis and automated data processes, from first assessment to deployment in the cloud.',
      ctaPrimary: 'Discuss your project',
      ctaSecondary: 'See services',
    },

    services: {
      title: 'Services',
      subtitle: 'Solution packages for data, ML and automation projects',
    },

    process: {
      title: 'How we work',
      subtitle: 'Our approach to every engagement',
      steps: [
        {
          title: 'Intro call',
          description: 'We discuss your situation, goals and constraints.',
        },
        {
          title: 'Scope & proposal',
          description: 'You receive a clear scope document with deliverables and timeline.',
        },
        {
          title: 'Build with check-ins',
          description: 'Regular updates keep you informed as we build.',
        },
        {
          title: 'Handover & documentation',
          description: 'Everything is documented and handed over to your team.',
        },
        {
          title: 'Optional support',
          description: 'Ongoing monitoring and maintenance if needed.',
        },
      ],
    },

    projects: {
      title: 'Projects',
      subtitle: 'Selected case studies',
    },

    about: {
      title: 'About',
      paragraph1: 'CRRZ is a compact freelance engineering firm specializing in machine learning, data science, process automation, and data analysis. We transform raw data into actionable insights through advanced analytics and intelligent systems.',
      paragraph2: 'Our expertise enables us to develop systems that learn, adapt, and optimize processes. With a focus on process automation, we streamline operations and increase efficiency, empowering businesses to make data-driven decisions. You talk directly to the engineers doing the work.',
    },

    contact: {
      title: 'Contact',
      subtitle: 'Get in touch to discuss your project',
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
      description: 'CRRZ gradi modele strojnega učenja, analizo podatkov in avtomatizirane podatkovne procese, od prve ocene do postavitve v oblaku.',
    },

    nav: {
      services: 'Storitve',
      process: 'Proces',
      projects: 'Projekti',
      about: 'O nas',
      contact: 'Kontakt',
    },

    hero: {
      headline: 'Strojno učenje in podatkovne rešitve, ki pridejo v produkcijo.',
      subline: 'CRRZ gradi modele strojnega učenja, analizo podatkov in avtomatizirane podatkovne procese, od prve ocene do postavitve v oblaku.',
      ctaPrimary: 'Pogovorimo se o vašem projektu',
      ctaSecondary: 'Poglejte storitve',
    },

    services: {
      title: 'Storitve',
      subtitle: 'Rešitve za podatkovne, ML in avtomatizacijske projekte',
    },

    process: {
      title: 'Kako delamo',
      subtitle: 'Naš pristop k vsakemu projektu',
      steps: [
        {
          title: 'Uvodni pogovor',
          description: 'Pogovorimo se o vaši situaciji, ciljih in omejitvah.',
        },
        {
          title: 'Obseg in predlog',
          description: 'Prejmete jasen dokument z obsegom, rezultati in časovnico.',
        },
        {
          title: 'Gradnja s preverjanjem',
          description: 'Redno vas obveščamo o napredku pri gradnji.',
        },
        {
          title: 'Predaja in dokumentacija',
          description: 'Vse je dokumentirano in predano vaši ekipi.',
        },
        {
          title: 'Opcijska podpora',
          description: 'Stalno spremljanje in vzdrževanje po potrebi.',
        },
      ],
    },

    projects: {
      title: 'Projekti',
      subtitle: 'Izbrane študije primerov',
    },

    about: {
      title: 'O nas',
      paragraph1: 'CRRZ je ekipa ambicioznih programerjev, specializiranih za strojno učenje, podatkovno znanost, avtomatizacijo procesov in analizo podatkov. Surove podatke pretvarjamo v uporabne vpoglede z napredno analitiko in inteligentnimi sistemi.',
      paragraph2: 'Naša strokovna znanja nam omogočajo razvoj sistemov, ki se učijo, prilagajajo in optimizirajo procese. S poudarkom na avtomatizaciji procesov poenostavljamo delovanje in povečujemo učinkovitost. Govorite neposredno z inženirji, ki delajo na projektu.',
    },

    contact: {
      title: 'Kontakt',
      subtitle: 'Stopite v stik za pogovor o vašem projektu',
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
