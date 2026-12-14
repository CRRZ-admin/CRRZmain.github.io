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
}

export const projects: Project[] = [
  {
    id: 'order-capture',
    demoUrl: 'https://order-capture-demo-523265570025.europe-west1.run.app',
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
  },
];
