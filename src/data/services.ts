export interface Service {
  id: string;
  icon: string;
  en: {
    title: string;
    problem: string;
    deliverables: string[];
    process: string;
    timeline: string;
    requirements: string[];
  };
  sl: {
    title: string;
    problem: string;
    deliverables: string[];
    process: string;
    timeline: string;
    requirements: string[];
  };
  de: {
    title: string;
    problem: string;
    deliverables: string[];
    process: string;
    timeline: string;
    requirements: string[];
  };
}

export const services: Service[] = [
  {
    id: 'discovery',
    icon: 'search',
    en: {
      title: 'Discovery & Data Audit',
      problem: 'You have data and an idea, but it is unclear whether the data supports it or where to start.',
      deliverables: [
        'Review of available data sources, quality and gaps',
        'Assessment of feasibility for analysis, automation or ML',
        'Recommended approach and prioritized next steps',
        'Short written summary',
      ],
      process: 'Kickoff call → access to data/samples → review → findings walkthrough.',
      timeline: '1–2 weeks',
      requirements: [
        'Sample data or read access',
        'Description of the business question',
        'A contact person',
      ],
    },
    sl: {
      title: 'Odkrivanje in revizija podatkov',
      problem: 'Imate podatke in idejo, vendar ni jasno, ali podatki to podpirajo ali kje začeti.',
      deliverables: [
        'Pregled razpoložljivih virov podatkov, kakovosti in vrzeli',
        'Ocena izvedljivosti za analizo, avtomatizacijo ali ML',
        'Priporočen pristop in prednostne naslednje korake',
        'Kratek pisni povzetek',
      ],
      process: 'Uvodni klic → dostop do podatkov/vzorcev → pregled → predstavitev ugotovitev.',
      timeline: '1–2 tedna',
      requirements: [
        'Vzorčni podatki ali dostop za branje',
        'Opis poslovnega vprašanja',
        'Kontaktna oseba',
      ],
    },
    de: {
      "title": "Discovery & Daten-Audit",
      "problem": "Sie haben Daten und eine Idee, aber es ist unklar, ob die Daten diese tragen oder wo Sie anfangen sollen.",
      "deliverables": [
        "Prüfung der verfügbaren Datenquellen, ihrer Qualität und Lücken",
        "Einschätzung der Machbarkeit für Analyse, Automatisierung oder ML",
        "Empfohlener Ansatz und priorisierte nächste Schritte",
        "Kurze schriftliche Zusammenfassung"
      ],
      "process": "Auftaktgespräch → Zugang zu Daten/Beispielen → Prüfung → Vorstellung der Ergebnisse.",
      "timeline": "1–2 Wochen",
      "requirements": [
        "Beispieldaten oder Lesezugriff",
        "Beschreibung der Geschäftsfrage",
        "Eine Ansprechperson"
      ]
    },
  },
  {
    id: 'analysis',
    icon: 'chart',
    en: {
      title: 'Data Analysis & Insights',
      problem: 'Data exists but patterns and answers are hard to extract; decisions are not data-driven.',
      deliverables: [
        'Cleaned and prepared dataset',
        'Analysis answering the agreed questions',
        'Visualizations / dashboard or report',
        'Interpretation and recommendations',
      ],
      process: 'Define questions → prepare data → analyze → review draft → final report/dashboard.',
      timeline: '2–4 weeks',
      requirements: [
        'Data exports or access',
        'The questions to answer',
        'Preferred output format (report, Tableau, Grafana, Power BI)',
      ],
    },
    sl: {
      title: 'Analiza podatkov in vpogledi',
      problem: 'Podatki obstajajo, vendar je vzorce in odgovore težko izvleči; odločitve niso podatkovno vodene.',
      deliverables: [
        'Očiščena in pripravljena zbirka podatkov',
        'Analiza, ki odgovarja na dogovorjena vprašanja',
        'Vizualizacije / nadzorna plošča ali poročilo',
        'Interpretacija in priporočila',
      ],
      process: 'Opredelitev vprašanj → priprava podatkov → analiza → pregled osnutka → končno poročilo/nadzorna plošča.',
      timeline: '2–4 tedne',
      requirements: [
        'Izvoz podatkov ali dostop',
        'Vprašanja, na katera je treba odgovoriti',
        'Želeni format izpisa (poročilo, Tableau, Grafana, Power BI)',
      ],
    },
    de: {
      "title": "Datenanalyse & Erkenntnisse",
      "problem": "Daten sind vorhanden, aber Muster und Antworten lassen sich schwer herausarbeiten; Entscheidungen stützen sich nicht auf Daten.",
      "deliverables": [
        "Bereinigter und aufbereiteter Datensatz",
        "Analyse, die die vereinbarten Fragen beantwortet",
        "Visualisierungen / Dashboard oder Bericht",
        "Interpretation und Empfehlungen"
      ],
      "process": "Fragen festlegen → Daten aufbereiten → analysieren → Entwurf besprechen → Abschlussbericht/Dashboard.",
      "timeline": "2–4 Wochen",
      "requirements": [
        "Datenexporte oder Zugriff",
        "Die zu beantwortenden Fragen",
        "Gewünschtes Ausgabeformat (Bericht, Tableau, Grafana, Power BI)"
      ]
    },
  },
  {
    id: 'ml-poc',
    icon: 'brain',
    en: {
      title: 'Machine Learning Model / PoC',
      problem: 'You want to know whether ML can predict, classify or optimize something in your business before committing to a full build.',
      deliverables: [
        'Prepared training/evaluation data',
        'Baseline and candidate models',
        'Evaluation against agreed metrics',
        'PoC results, limitations and recommendation on whether to proceed',
      ],
      process: 'Define target and success metric → data preparation → modeling → evaluation → results review.',
      timeline: '3–6 weeks',
      requirements: [
        'Historical data with the target outcome',
        'Domain context',
        'Definition of what "good" means',
      ],
    },
    sl: {
      title: 'Model strojnega učenja / PoC',
      problem: 'Želite vedeti, ali lahko ML napove, klasificira ali optimizira nekaj v vašem podjetju, preden se zavežete k popolni gradnji.',
      deliverables: [
        'Pripravljeni podatki za učenje/evalvacijo',
        'Izhodiščni in kandidatni modeli',
        'Evalvacija glede na dogovorjene metrike',
        'Rezultati PoC, omejitve in priporočilo o nadaljevanju',
      ],
      process: 'Opredelitev cilja in metrike uspeha → priprava podatkov → modeliranje → evalvacija → pregled rezultatov.',
      timeline: '3–6 tednov',
      requirements: [
        'Zgodovinski podatki s ciljnim izidom',
        'Domenski kontekst',
        'Opredelitev, kaj pomeni "dobro"',
      ],
    },
    de: {
      "title": "Machine-Learning-Modell / PoC",
      "problem": "Sie möchten wissen, ob ML in Ihrem Unternehmen etwas vorhersagen, klassifizieren oder optimieren kann, bevor Sie sich für eine vollständige Umsetzung entscheiden.",
      "deliverables": [
        "Aufbereitete Trainings- und Evaluationsdaten",
        "Baseline- und Kandidatenmodelle",
        "Bewertung anhand vereinbarter Metriken",
        "PoC-Ergebnisse, Grenzen und Empfehlung, ob es weitergehen soll"
      ],
      "process": "Ziel und Erfolgskriterium festlegen → Datenaufbereitung → Modellierung → Evaluation → Ergebnisbesprechung.",
      "timeline": "3–6 Wochen",
      "requirements": [
        "Historische Daten mit dem Zielergebnis",
        "Fachlicher Kontext",
        "Definition, was „gut“ bedeutet"
      ]
    },
  },
  {
    id: 'pipeline',
    icon: 'flow',
    en: {
      title: 'Data Pipeline & Process Automation',
      problem: 'Manual, repetitive data work (exports, cleaning, reporting) costs time and causes errors.',
      deliverables: [
        'Automated data ingestion, cleaning and transformation',
        'Scheduled or triggered runs',
        'Logging and basic error handling',
        'Documentation',
      ],
      process: 'Map current manual process → design pipeline → implement → test on real data → handover.',
      timeline: '2–5 weeks',
      requirements: [
        'Description of the current process',
        'Access to sources/systems',
        'Where outputs should land',
      ],
    },
    sl: {
      title: 'Podatkovni cevovod in avtomatizacija procesov',
      problem: 'Ročno, ponavljajoče se delo s podatki (izvozi, čiščenje, poročanje) stane čas in povzroča napake.',
      deliverables: [
        'Avtomatiziran vnos, čiščenje in transformacija podatkov',
        'Načrtovani ali sproženi zagoni',
        'Beleženje in osnovno ravnanje z napakami',
        'Dokumentacija',
      ],
      process: 'Preslikava trenutnega ročnega procesa → oblikovanje cevovoda → izvedba → testiranje na realnih podatkih → predaja.',
      timeline: '2–5 tednov',
      requirements: [
        'Opis trenutnega procesa',
        'Dostop do virov/sistemov',
        'Kam naj gredo izpisi',
      ],
    },
    de: {
      "title": "Datenpipeline & Prozessautomatisierung",
      "problem": "Manuelle, wiederkehrende Datenarbeit (Exporte, Bereinigung, Reporting) kostet Zeit und verursacht Fehler.",
      "deliverables": [
        "Automatisiertes Einlesen, Bereinigen und Transformieren von Daten",
        "Zeitgesteuerte oder ausgelöste Läufe",
        "Protokollierung und einfache Fehlerbehandlung",
        "Dokumentation"
      ],
      "process": "Aktuellen manuellen Prozess erfassen → Pipeline entwerfen → umsetzen → mit echten Daten testen → Übergabe.",
      "timeline": "2–5 Wochen",
      "requirements": [
        "Beschreibung des aktuellen Prozesses",
        "Zugang zu Quellen/Systemen",
        "Wohin die Ergebnisse gehen sollen"
      ]
    },
  },
  {
    id: 'optimization',
    icon: 'optimize',
    en: {
      title: 'Work & Process Optimization',
      problem: 'Teams lose time on slow, manual or error-prone workflows (handoffs, approvals, reporting, data entry) and it is unclear where AI or automation would actually pay off.',
      deliverables: [
        'Map of the current workflow with bottlenecks and time/error hotspots',
        'Prioritized list of improvements (automation, AI assistants, tooling, process changes)',
        'Implementation of the agreed quick wins',
        'Before/after comparison on agreed metrics',
      ],
      process: 'Interviews and workflow mapping → bottleneck analysis → improvement plan → implement quick wins → measure → handover.',
      timeline: '2–4 weeks',
      requirements: [
        'Access to the people doing the work',
        'Descriptions or recordings of current workflows',
        'Tools in use',
      ],
    },
    sl: {
      title: 'Optimizacija dela in procesov',
      problem: 'Ekipe izgubljajo čas na počasnih, ročnih ali napakam podvrženih delovnih tokovih (predaje, odobritve, poročanje, vnos podatkov) in ni jasno, kje bi AI ali avtomatizacija dejansko obrodila.',
      deliverables: [
        'Preslikava trenutnega delovnega toka z ozkami grli in časovnimi/napačnimi žarišči',
        'Prednostni seznam izboljšav (avtomatizacija, AI asistenti, orodja, spremembe procesov)',
        'Izvedba dogovorjenih hitrih zmag',
        'Primerjava pred/po glede na dogovorjene metrike',
      ],
      process: 'Intervjuji in preslikava delovnega toka → analiza ozkih grl → načrt izboljšav → izvedba hitrih zmag → merjenje → predaja.',
      timeline: '2–4 tedne',
      requirements: [
        'Dostop do ljudi, ki opravljajo delo',
        'Opisi ali posnetki trenutnih delovnih tokov',
        'Orodja v uporabi',
      ],
    },
    de: {
      "title": "Arbeits- & Prozessoptimierung",
      "problem": "Teams verlieren Zeit mit langsamen, manuellen oder fehleranfälligen Abläufen (Übergaben, Freigaben, Reporting, Dateneingabe), und es ist unklar, wo sich KI oder Automatisierung tatsächlich lohnen würde.",
      "deliverables": [
        "Abbildung des aktuellen Ablaufs mit Engpässen und Zeit-/Fehlerquellen",
        "Priorisierte Liste von Verbesserungen (Automatisierung, KI-Assistenten, Werkzeuge, Prozessänderungen)",
        "Umsetzung der vereinbarten schnellen Verbesserungen",
        "Vorher-nachher-Vergleich anhand vereinbarter Kennzahlen"
      ],
      "process": "Interviews und Prozessaufnahme → Engpassanalyse → Verbesserungsplan → schnelle Verbesserungen umsetzen → messen → Übergabe.",
      "timeline": "2–4 Wochen",
      "requirements": [
        "Zugang zu den Personen, die die Arbeit erledigen",
        "Beschreibungen oder Aufzeichnungen der aktuellen Abläufe",
        "Eingesetzte Werkzeuge"
      ]
    },
  },
  {
    id: 'deployment',
    icon: 'cloud',
    en: {
      title: 'Production Deployment & Cloud',
      problem: 'A model, analysis or pipeline works locally but is not available, reliable or maintainable in production.',
      deliverables: [
        'Deployment of the model/pipeline to a cloud environment',
        'API, batch job or scheduled service as appropriate',
        'Secure configuration and storage',
        'Deployment documentation',
      ],
      process: 'Review existing solution → choose architecture → deploy → test → handover.',
      timeline: '2–4 weeks',
      requirements: [
        'Cloud account/access (AWS, Google Cloud) or decision on provider',
        'Existing code/model',
        'Operational requirements',
      ],
    },
    sl: {
      title: 'Produkcijska postavitev in oblak',
      problem: 'Model, analiza ali cevovod deluje lokalno, vendar ni na voljo, zanesljiv ali vzdrževan v produkciji.',
      deliverables: [
        'Postavitev modela/cevovoda v oblačno okolje',
        'API, paketna naloga ali načrtovana storitev po potrebi',
        'Varna konfiguracija in shranjevanje',
        'Dokumentacija postavitve',
      ],
      process: 'Pregled obstoječe rešitve → izbira arhitekture → postavitev → testiranje → predaja.',
      timeline: '2–4 tedne',
      requirements: [
        'Oblačni račun/dostop (AWS, Google Cloud) ali odločitev o ponudniku',
        'Obstoječa koda/model',
        'Operativne zahteve',
      ],
    },
    de: {
      "title": "Produktivsetzung & Cloud",
      "problem": "Ein Modell, eine Analyse oder eine Pipeline funktioniert lokal, ist aber in der Produktion nicht verfügbar, zuverlässig oder wartbar.",
      "deliverables": [
        "Bereitstellung des Modells/der Pipeline in einer Cloud-Umgebung",
        "API, Batch-Job oder zeitgesteuerter Dienst, je nach Bedarf",
        "Sichere Konfiguration und Speicherung",
        "Dokumentation der Bereitstellung"
      ],
      "process": "Bestehende Lösung prüfen → Architektur wählen → bereitstellen → testen → Übergabe.",
      "timeline": "2–4 Wochen",
      "requirements": [
        "Cloud-Konto/Zugang (AWS, Google Cloud) oder Entscheidung über den Anbieter",
        "Vorhandener Code/vorhandenes Modell",
        "Betriebliche Anforderungen"
      ]
    },
  },
  {
    id: 'support',
    icon: 'support',
    en: {
      title: 'Ongoing Support',
      problem: 'Models, pipelines and data change over time and need monitoring and maintenance.',
      deliverables: [
        'Monitoring of pipelines/models',
        'Fixes and updates',
        'Periodic review of results / retraining when needed',
        'Small improvements',
      ],
      process: 'Agreed scope → regular check-ins → monthly summary.',
      timeline: 'Monthly retainer',
      requirements: [
        'Access to the deployed systems',
        'A contact person',
      ],
    },
    sl: {
      title: 'Stalna podpora',
      problem: 'Modeli, cevovodi in podatki se sčasoma spreminjajo in potrebujejo spremljanje in vzdrževanje.',
      deliverables: [
        'Spremljanje cevovodov/modelov',
        'Popravki in posodobitve',
        'Periodični pregled rezultatov / ponovno učenje po potrebi',
        'Manjše izboljšave',
      ],
      process: 'Dogovorjen obseg → redni pregledi → mesečni povzetek.',
      timeline: 'Mesečni retainer',
      requirements: [
        'Dostop do postavljenih sistemov',
        'Kontaktna oseba',
      ],
    },
    de: {
      "title": "Laufende Betreuung",
      "problem": "Modelle, Pipelines und Daten verändern sich mit der Zeit und brauchen Überwachung und Wartung.",
      "deliverables": [
        "Überwachung von Pipelines/Modellen",
        "Fehlerbehebungen und Aktualisierungen",
        "Regelmäßige Prüfung der Ergebnisse / Neutraining bei Bedarf",
        "Kleine Verbesserungen"
      ],
      "process": "Vereinbarter Umfang → regelmäßige Abstimmungen → monatliche Zusammenfassung.",
      "timeline": "Monatlicher Retainer",
      "requirements": [
        "Zugang zu den bereitgestellten Systemen",
        "Eine Ansprechperson"
      ]
    },
  },
  {
    id: 'trading',
    icon: 'trading',
    en: {
      title: 'Trading & Quantitative Tooling',
      problem: 'Traders and small funds need reliable market data, a way to test strategy ideas properly and automation around research and execution, but lack the engineering time to build it.',
      deliverables: [
        'Market and broker data pipelines (historical + live), cleaned and stored',
        'Backtesting and research tooling for strategy ideas',
        'Analytics and monitoring dashboards for strategies and positions',
        'Broker API integration and automation, on request',
      ],
      process: 'Define instruments, data sources and the research question → data pipeline → backtesting/analysis tooling → review → optional automation and monitoring.',
      timeline: '3–6 weeks',
      requirements: [
        'Data sources / broker accounts',
        'Strategy or research goals',
        'Constraints (markets, frequency, risk rules)',
      ],
    },
    sl: {
      title: 'Trgovanje in kvantitativna orodja',
      problem: 'Trgovci in majhni skladi potrebujejo zanesljive tržne podatke, način za pravilno testiranje strategijskih idej in avtomatizacijo okoli raziskav in izvajanja, vendar nimajo inženirskega časa za gradnjo.',
      deliverables: [
        'Cevovodi tržnih in posredniških podatkov (zgodovinski + živi), očiščeni in shranjeni',
        'Orodja za povratno testiranje in raziskave strategijskih idej',
        'Analitične in nadzorne plošče za strategije in pozicije',
        'Integracija posredniškega API-ja in avtomatizacija, na zahtevo',
      ],
      process: 'Opredelitev instrumentov, virov podatkov in raziskovalnega vprašanja → podatkovni cevovod → orodja za povratno testiranje/analizo → pregled → opcijska avtomatizacija in spremljanje.',
      timeline: '3–6 tednov',
      requirements: [
        'Viri podatkov / posredniški računi',
        'Strategija ali raziskovalni cilji',
        'Omejitve (trgi, frekvenca, pravila tveganja)',
      ],
    },
    de: {
      "title": "Trading & quantitative Werkzeuge",
      "problem": "Trader und kleine Fonds brauchen verlässliche Marktdaten, eine Möglichkeit, Strategieideen sauber zu testen, und Automatisierung rund um Recherche und Ausführung, haben aber nicht die Entwicklungszeit, das selbst zu bauen.",
      "deliverables": [
        "Pipelines für Markt- und Brokerdaten (historisch + live), bereinigt und gespeichert",
        "Backtesting- und Recherchewerkzeuge für Strategieideen",
        "Analyse- und Monitoring-Dashboards für Strategien und Positionen",
        "Anbindung an Broker-APIs und Automatisierung, auf Wunsch"
      ],
      "process": "Instrumente, Datenquellen und Forschungsfrage festlegen → Datenpipeline → Backtesting-/Analysewerkzeuge → Review → optional Automatisierung und Monitoring.",
      "timeline": "3–6 Wochen",
      "requirements": [
        "Datenquellen / Brokerkonten",
        "Strategie- oder Rechercheziele",
        "Rahmenbedingungen (Märkte, Frequenz, Risikoregeln)"
      ]
    },
  },
];
