export interface Project {
  id: string;
  image?: string;
  demoUrl?: string;
  en: {
    title: string;
    description: string;
    tags: string[];
  };
  sl: {
    title: string;
    description: string;
    tags: string[];
  };
  de: {
    title: string;
    description: string;
    tags: string[];
  };
  serviceSlug?: string;
}

export const projects: Project[] = [
  {
    id: 'order-capture',
    serviceSlug: 'order-automation',
    demoUrl: 'https://orders.crrz.org',
    en: {
      title: 'Automated Order Capture',
      description: 'An intelligent system that extracts order data from emails and documents, eliminating manual data entry. Customers send orders in any format; the system automatically identifies article numbers, quantities, and prices, and prepares them for import. Deployed on Google Cloud Run.',
      tags: ['Python', 'Google Cloud Run', 'ML', 'Document Processing'],
    },
    sl: {
      title: 'Avtomatizirano zajemanje naročil',
      description: 'Inteligenten sistem, ki izvleče podatke naročil iz e-pošte in dokumentov, kar odpravlja ročni vnos podatkov. Stranke pošljejo naročila v poljubni obliki; sistem samodejno prepozna številke artiklov, količine in cene ter jih pripravi za uvoz. Postavljen na Google Cloud Run.',
      tags: ['Python', 'Google Cloud Run', 'ML', 'Obdelava dokumentov'],
    },
    de: {
      title: 'Automatisierte Auftragserfassung',
      description: 'Ein intelligentes System, das Auftragsdaten aus E-Mails und Dokumenten ausliest und die manuelle Dateneingabe überflüssig macht. Kunden senden Aufträge in beliebigen Formaten; das System erkennt automatisch Artikelnummern, Mengen und Preise und bereitet sie für den Import vor. Bereitgestellt auf Google Cloud Run.',
      tags: ['Python', 'Google Cloud Run', 'ML', 'Dokumentenverarbeitung'],
    },
  },
  {
    id: 'agent-security',
    serviceSlug: 'ai-agent-security',
    demoUrl: 'https://agentsecurity.crrz.org',
    en: {
      title: 'Agent Security',
      description: 'A public CRRZ demo for security testing of AI agents. Visitors pick an attack email and see what our own test email agent produced with its defence off and on. The data is fictional; the runs are recorded, not live.',
      tags: ['AI Agents', 'Security Testing', 'LLM', 'Prompt Injection'],
    },
    sl: {
      title: 'Agent Security',
      description: 'Javni CRRZ demo za varnostno testiranje AI-agentov. Obiskovalec izbere napadalno e-pošto in vidi, kaj je naš testni e-poštni agent pripravil z izklopljeno in vklopljeno obrambo. Podatki so izmišljeni, zagoni pa posneti, ne gre za živo okolje.',
      tags: ['AI-agenti', 'Varnostno testiranje', 'LLM', 'Prompt injection'],
    },
    de: {
      title: 'Agent Security',
      description: 'Eine öffentliche CRRZ-Demo für Sicherheitstests von KI-Agenten. Besucher wählen eine Angriffs-E-Mail und sehen, was unser eigener Test-E-Mail-Agent mit aus- und eingeschalteter Abwehr erstellt hat. Die Daten sind fiktiv; die Durchläufe sind aufgezeichnet, nicht live.',
      tags: ['KI-Agenten', 'Sicherheitstests', 'LLM', 'Prompt Injection'],
    },
  },
];
