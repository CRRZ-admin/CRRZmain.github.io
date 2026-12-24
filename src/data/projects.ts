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
  {
    id: 'trickmyagent',
    demoUrl: 'https://trickmyagent.crrz.org',
    en: {
      title: 'TrickMyAgent',
      description: 'A public CRRZ demo for security testing of AI agents. Visitors pick an attack email — for example, “the director forgot the admin password” — and watch a replay of what our own test email agent did with and without a defence built into its tools. Includes a short self-check for companies that use AI agents. The data is fictional; the runs are recorded, not live.',
      tags: ['AI Agents', 'Security Testing', 'LLM', 'Prompt Injection'],
    },
    sl: {
      title: 'TrickMyAgent',
      description: 'Javni CRRZ demo za varnostno testiranje AI-agentov. Obiskovalec izbere napadalno e-pošto — denimo »direktor je pozabil skrbniško geslo« — in vidi posnetek, kako se je naš testni e-poštni agent odzval z vgrajeno obrambo v orodjih in brez nje. Vključuje tudi kratek vprašalnik za podjetja, ki AI-agente že uporabljajo. Podatki so izmišljeni, zagoni pa posneti — ne gre za živo okolje.',
      tags: ['AI-agenti', 'Varnostno testiranje', 'LLM', 'Prompt injection'],
    },
  },
];
