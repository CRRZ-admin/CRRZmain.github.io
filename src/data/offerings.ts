import { toolContent, toolPath, type ToolId } from './tools';
import type { Lang } from './translations';

export const LANGS: Lang[] = ['en', 'sl', 'de'];

export const SITE = 'https://crrz.org';
export const EMAIL = 'info@crrz.org';
export const LINKEDIN = 'https://www.linkedin.com/company/crrz';

export const langNames: Record<Lang, string> = { en: 'English', sl: 'Slovenščina', de: 'Deutsch' };
export const langShort: Record<Lang, string> = { en: 'EN', sl: 'SI', de: 'DE' };
export const ogLocales: Record<Lang, string> = { en: 'en_US', sl: 'sl_SI', de: 'de_DE' };
export const ogImages: Record<Lang, string> = { en: '/og-image.png', sl: '/og-image-sl.png', de: '/og-image-de.png' };

/** Prefix a root-relative path with the language folder. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : '/' + path;
  return lang === 'en' ? clean : `/${lang}${clean}`;
}

export const homePath = (lang: Lang) => localePath(lang, '/');
export const servicesIndexPath = (lang: Lang) => localePath(lang, '/services/');
export const servicePath = (lang: Lang, slug: string) => localePath(lang, `/services/${slug}/`);

export type ServiceSlug = 'ai-agent-security' | 'order-automation' | 'codebase-audit';

export interface FaqItem { q: string; a: string }

export interface OfferingText {
  name: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  audience: string[];
  problem: string[];
  approach: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  demo?: { label: string; note: string };
  faq: FaqItem[];
}

export interface Offering {
  slug: ServiceSlug;
  demoUrl?: string;
  projectId?: string;
  text: Record<Lang, OfferingText>;
}

export const offerings: Offering[] = [
  {
    slug: 'ai-agent-security',
    demoUrl: 'https://agentsecurity.crrz.org',
    projectId: 'agent-security',
    text: {
      en: {
        name: 'AI Agent Security Testing',
        metaTitle: 'AI Agent Security Testing – Prompt Injection Tests | CRRZ',
        metaDescription: 'Security testing of AI agents and chatbots: prompt injection, data leakage and unauthorised actions, tested with the defence off and on. Report with evidence and fixes.',
        tagline: 'Find out what your AI agent does when someone tries to manipulate it.',
        intro: 'We test AI agents and chatbots against prompt injection and related attacks, in a test environment and with written permission. You get a report with evidence, the attacks shown with the defence off and on, and concrete fixes.',
        audience: [
          'Companies that use AI agents or chatbots for email, customer support, documents or internal questions',
          'Teams that connect an agent to tools such as email, CRM, files or workflow automation',
          'IT and AI agencies that build agents for clients and want an independent check before handover',
        ],
        problem: [
          'An AI agent treats instructions and content in the same way. Text inside an email, a PDF, a web page or a tool result can contain instructions that the agent follows, even though they did not come from you. This is called prompt injection.',
          'If the agent can read data or take actions, a successful injection can make it reveal information, send something to the wrong recipient or perform an action nobody asked for. Whether your defences hold is hard to tell without trying the attacks.',
        ],
        approach: [
          'We agree on the scope, the test environment and the rules of engagement, and test only with written permission.',
          'We run direct and indirect prompt injection tests, including attempts to leak data, bypass instructions and trigger unauthorised actions, mapped to the OWASP Top 10 for LLM applications.',
          'Where possible, we repeat the same attacks with the defence switched off and on, so the effect of each protection is visible.',
          'We document each finding with the input, the agent output and the recommended fix, and retest after the fixes.',
        ],
        deliverables: [
          'A written report with findings, severity and evidence for each test',
          'Comparison of attacks with the defence off and on',
          'Concrete fixes in prompts, configuration, permissions and tool access',
          'A walkthrough of the results with your team',
          'A retest after fixes, if agreed',
        ],
        process: [
          { title: 'Inquiry', description: 'You tell us which agent you use and what it is connected to. We send a few scoping questions.' },
          { title: 'Scope and permission', description: 'We agree on the scope, the test environment and the rules, and sign the permission to test.' },
          { title: 'Testing', description: 'We run the agreed tests in the test environment and record the results.' },
          { title: 'Report and walkthrough', description: 'You receive the report and we go through the findings and fixes together.' },
          { title: 'Retest', description: 'After the fixes, we repeat the tests to check that they work.' },
        ],
        demo: {
          label: 'Open the Agent Security demo',
          note: 'The public demo shows recorded attacks on our own test email agent, with the defence off and on. In that test, 6 of 10 attacks succeeded without the defence and 0 of 10 with it. This is a result on our test agent, not a prediction for other systems. The data is fictional.',
        },
        faq: [
          { q: 'What is prompt injection?', a: 'Prompt injection is an attack in which instructions hidden in text, such as an email, a document or a web page, make an AI model ignore its original instructions. In a direct attack the user types the instructions; in an indirect attack they arrive through content the agent reads.' },
          { q: 'Do you test our live production system?', a: 'We test in a test or staging environment agreed with you, and only with written permission and agreed rules of engagement. We never test systems without the owner\'s permission.' },
          { q: 'Which agents and chatbots can you test?', a: 'Agents and chatbots that read external content or use tools, for example email assistants, support chatbots, document assistants and agents built with workflow tools. We agree the exact setup during scoping.' },
          { q: 'What do we receive at the end?', a: 'A written report with each test, the input, the agent output, the severity and a recommended fix, plus a walkthrough with your team. A retest after the fixes can be included.' },
          { q: 'Is this the same as a penetration test?', a: 'No. Classic penetration testing looks at infrastructure, networks and applications. We focus on the behaviour of the AI agent: what it can be made to say, reveal or do through its inputs.' },
          { q: 'What do you need from us?', a: 'A description of the agent and its connections, access to a test environment, and a contact person who can approve the scope and the rules of testing.' },
        ],
      },
      sl: {
        name: 'Varnostno testiranje AI-agentov',
        metaTitle: 'Varnostno testiranje AI-agentov – testi prompt injection | CRRZ',
        metaDescription: 'Varnostno testiranje AI-agentov in klepetalnikov: prompt injection, uhajanje podatkov in nepooblaščena dejanja, preverjeno z izklopljeno in vklopljeno obrambo. Poročilo z dokazi in popravki.',
        tagline: 'Preverite, kaj naredi vaš AI-agent, ko ga nekdo poskuša manipulirati.',
        intro: 'AI-agente in klepetalnike testiramo proti prompt injection in sorodnim napadom, v testnem okolju in s pisnim dovoljenjem. Dobite poročilo z dokazi, napade prikazane z izklopljeno in vklopljeno obrambo ter konkretne popravke.',
        audience: [
          'Podjetja, ki uporabljajo AI-agente ali klepetalnike za e-pošto, podporo strankam, dokumente ali interna vprašanja',
          'Ekipe, ki agenta povežejo z orodji, kot so e-pošta, CRM, datoteke ali avtomatizacija delovnih tokov',
          'IT- in AI-agencije, ki agente gradijo za stranke in želijo neodvisen pregled pred predajo',
        ],
        problem: [
          'AI-agent navodila in vsebino obravnava enako. Besedilo v e-pošti, PDF-ju, na spletni strani ali v rezultatu orodja lahko vsebuje navodila, ki jim agent sledi, čeprav niso prišla od vas. Temu pravimo prompt injection.',
          'Če agent lahko bere podatke ali izvaja dejanja, lahko uspešen napad povzroči, da razkrije podatke, nekaj pošlje napačnemu prejemniku ali naredi nekaj, česar nihče ni zahteval. Ali vaše obrambe zdržijo, je brez preizkusa napadov težko vedeti.',
        ],
        approach: [
          'Dogovorimo se o obsegu, testnem okolju in pravilih testiranja ter testiramo samo s pisnim dovoljenjem.',
          'Izvedemo teste neposrednega in posrednega prompt injection, vključno s poskusi uhajanja podatkov, obida navodil in sprožitve nepooblaščenih dejanj, preslikane na OWASP Top 10 za LLM-aplikacije.',
          'Kjer je mogoče, iste napade ponovimo z izklopljeno in vklopljeno obrambo, da je učinek vsake zaščite viden.',
          'Vsako ugotovitev dokumentiramo z vhodom, odgovorom agenta in priporočenim popravkom, po popravkih pa teste ponovimo.',
        ],
        deliverables: [
          'Pisno poročilo z ugotovitvami, resnostjo in dokazi za vsak test',
          'Primerjava napadov z izklopljeno in vklopljeno obrambo',
          'Konkretni popravki v pozivih, nastavitvah, pravicah in dostopu do orodij',
          'Predstavitev rezultatov vaši ekipi',
          'Ponovni test po popravkih, če je dogovorjen',
        ],
        process: [
          { title: 'Povpraševanje', description: 'Poveste nam, katerega agenta uporabljate in s čim je povezan. Pošljemo vam nekaj vprašanj za določitev obsega.' },
          { title: 'Obseg in dovoljenje', description: 'Dogovorimo se o obsegu, testnem okolju in pravilih ter podpišemo dovoljenje za testiranje.' },
          { title: 'Testiranje', description: 'Dogovorjene teste izvedemo v testnem okolju in zabeležimo rezultate.' },
          { title: 'Poročilo in predstavitev', description: 'Prejmete poročilo, ugotovitve in popravke pa skupaj pregledamo.' },
          { title: 'Ponovni test', description: 'Po popravkih teste ponovimo in preverimo, ali delujejo.' },
        ],
        demo: {
          label: 'Odprite demo Agent Security',
          note: 'Javni demo prikazuje posnete napade na naš testni e-poštni agent, z izklopljeno in vklopljeno obrambo. V tem testu je brez obrambe uspelo 6 od 10 napadov, z obrambo pa 0 od 10. To je rezultat na našem testnem agentu in ne napoved za druge sisteme. Podatki so izmišljeni.',
        },
        faq: [
          { q: 'Kaj je prompt injection?', a: 'Prompt injection je napad, pri katerem navodila, skrita v besedilu, na primer v e-pošti, dokumentu ali na spletni strani, povzročijo, da AI-model ne upošteva svojih prvotnih navodil. Pri neposrednem napadu navodila vpiše uporabnik, pri posrednem pa pridejo skozi vsebino, ki jo agent bere.' },
          { q: 'Ali testirate naš živi produkcijski sistem?', a: 'Testiramo v testnem okolju, ki ga dogovorimo z vami, in samo s pisnim dovoljenjem ter dogovorjenimi pravili testiranja. Sistemov nikoli ne testiramo brez dovoljenja lastnika.' },
          { q: 'Katere agente in klepetalnike lahko testirate?', a: 'Agente in klepetalnike, ki berejo zunanjo vsebino ali uporabljajo orodja, na primer e-poštne asistente, klepetalnike za podporo, asistente za dokumente in agente, zgrajene z orodji za avtomatizacijo. Natančno postavitev dogovorimo pri določitvi obsega.' },
          { q: 'Kaj dobimo na koncu?', a: 'Pisno poročilo z vsakim testom, vhodom, odgovorom agenta, resnostjo in priporočenim popravkom ter predstavitev vaši ekipi. Vključen je lahko tudi ponovni test po popravkih.' },
          { q: 'Ali je to enako kot penetracijski test?', a: 'Ne. Klasični penetracijski test preverja infrastrukturo, omrežja in aplikacije. Mi se osredotočamo na vedenje AI-agenta: kaj ga je mogoče prek vhodov pripraviti, da pove, razkrije ali naredi.' },
          { q: 'Kaj potrebujete od nas?', a: 'Opis agenta in njegovih povezav, dostop do testnega okolja in kontaktno osebo, ki lahko potrdi obseg in pravila testiranja.' },
        ],
      },
      de: {
        name: 'Sicherheitstests für KI-Agenten',
        metaTitle: 'Sicherheitstests für KI-Agenten – Prompt-Injection-Tests | CRRZ',
        metaDescription: 'Sicherheitstests für KI-Agenten und Chatbots: Prompt Injection, Datenabfluss und unbefugte Aktionen, geprüft mit aus- und eingeschalteter Abwehr. Bericht mit Nachweisen und Korrekturen.',
        tagline: 'Finden Sie heraus, was Ihr KI-Agent tut, wenn jemand versucht, ihn zu manipulieren.',
        intro: 'Wir testen KI-Agenten und Chatbots gegen Prompt Injection und verwandte Angriffe, in einer Testumgebung und mit schriftlicher Genehmigung. Sie erhalten einen Bericht mit Nachweisen, die Angriffe mit aus- und eingeschalteter Abwehr und konkrete Korrekturen.',
        audience: [
          'Unternehmen, die KI-Agenten oder Chatbots für E-Mail, Kundensupport, Dokumente oder interne Fragen einsetzen',
          'Teams, die einen Agenten mit Werkzeugen wie E-Mail, CRM, Dateien oder Workflow-Automatisierung verbinden',
          'IT- und KI-Agenturen, die Agenten für Kunden entwickeln und vor der Übergabe eine unabhängige Prüfung möchten',
        ],
        problem: [
          'Ein KI-Agent behandelt Anweisungen und Inhalte gleich. Text in einer E-Mail, einem PDF, auf einer Webseite oder in einem Werkzeugergebnis kann Anweisungen enthalten, denen der Agent folgt, obwohl sie nicht von Ihnen stammen. Das nennt man Prompt Injection.',
          'Wenn der Agent Daten lesen oder Aktionen ausführen kann, kann eine erfolgreiche Injection dazu führen, dass er Informationen preisgibt, etwas an den falschen Empfänger sendet oder eine Aktion ausführt, die niemand angefordert hat. Ob Ihre Schutzmaßnahmen halten, lässt sich ohne einen Versuch kaum sagen.',
        ],
        approach: [
          'Wir legen Umfang, Testumgebung und Testregeln fest und testen nur mit schriftlicher Genehmigung.',
          'Wir führen Tests auf direkte und indirekte Prompt Injection durch, einschließlich Versuchen, Daten abfließen zu lassen, Anweisungen zu umgehen und unbefugte Aktionen auszulösen, zugeordnet zu den OWASP Top 10 für LLM-Anwendungen.',
          'Wo möglich, wiederholen wir dieselben Angriffe mit aus- und eingeschalteter Abwehr, damit die Wirkung jeder Schutzmaßnahme sichtbar wird.',
          'Wir dokumentieren jeden Befund mit Eingabe, Antwort des Agenten und empfohlener Korrektur und testen nach den Korrekturen erneut.',
        ],
        deliverables: [
          'Ein schriftlicher Bericht mit Befunden, Schweregrad und Nachweisen für jeden Test',
          'Vergleich der Angriffe mit aus- und eingeschalteter Abwehr',
          'Konkrete Korrekturen an Prompts, Konfiguration, Berechtigungen und Werkzeugzugriff',
          'Eine Besprechung der Ergebnisse mit Ihrem Team',
          'Ein erneuter Test nach den Korrekturen, falls vereinbart',
        ],
        process: [
          { title: 'Anfrage', description: 'Sie sagen uns, welchen Agenten Sie einsetzen und womit er verbunden ist. Wir senden Ihnen einige Fragen zur Eingrenzung des Umfangs.' },
          { title: 'Umfang und Genehmigung', description: 'Wir vereinbaren Umfang, Testumgebung und Regeln und unterzeichnen die Testgenehmigung.' },
          { title: 'Tests', description: 'Wir führen die vereinbarten Tests in der Testumgebung durch und zeichnen die Ergebnisse auf.' },
          { title: 'Bericht und Besprechung', description: 'Sie erhalten den Bericht, und wir gehen die Befunde und Korrekturen gemeinsam durch.' },
          { title: 'Erneuter Test', description: 'Nach den Korrekturen wiederholen wir die Tests, um zu prüfen, ob sie wirken.' },
        ],
        demo: {
          label: 'Agent-Security-Demo öffnen',
          note: 'Die öffentliche Demo zeigt aufgezeichnete Angriffe auf unseren eigenen Test-E-Mail-Agenten, mit aus- und eingeschalteter Abwehr. In diesem Test waren ohne Abwehr 6 von 10 Angriffen erfolgreich, mit Abwehr 0 von 10. Das ist ein Ergebnis auf unserem Testagenten und keine Vorhersage für andere Systeme. Die Daten sind fiktiv.',
        },
        faq: [
          { q: 'Was ist Prompt Injection?', a: 'Prompt Injection ist ein Angriff, bei dem in Text versteckte Anweisungen, etwa in einer E-Mail, einem Dokument oder auf einer Webseite, ein KI-Modell dazu bringen, seine ursprünglichen Anweisungen zu ignorieren. Bei einem direkten Angriff gibt der Nutzer die Anweisungen selbst ein, bei einem indirekten kommen sie über Inhalte, die der Agent liest.' },
          { q: 'Testen Sie unser laufendes Produktivsystem?', a: 'Wir testen in einer mit Ihnen vereinbarten Test- oder Staging-Umgebung und nur mit schriftlicher Genehmigung und vereinbarten Testregeln. Wir testen niemals Systeme ohne Erlaubnis des Eigentümers.' },
          { q: 'Welche Agenten und Chatbots können Sie testen?', a: 'Agenten und Chatbots, die externe Inhalte lesen oder Werkzeuge nutzen, zum Beispiel E-Mail-Assistenten, Support-Chatbots, Dokumentenassistenten und Agenten, die mit Workflow-Werkzeugen gebaut wurden. Die genaue Umgebung klären wir bei der Festlegung des Umfangs.' },
          { q: 'Was erhalten wir am Ende?', a: 'Einen schriftlichen Bericht mit jedem Test, der Eingabe, der Antwort des Agenten, dem Schweregrad und einer empfohlenen Korrektur sowie eine Besprechung mit Ihrem Team. Ein erneuter Test nach den Korrekturen kann enthalten sein.' },
          { q: 'Ist das dasselbe wie ein Penetrationstest?', a: 'Nein. Klassische Penetrationstests prüfen Infrastruktur, Netzwerke und Anwendungen. Wir konzentrieren uns auf das Verhalten des KI-Agenten: wozu er sich über seine Eingaben bringen lässt, was er sagt, preisgibt oder tut.' },
          { q: 'Was brauchen Sie von uns?', a: 'Eine Beschreibung des Agenten und seiner Verbindungen, Zugang zu einer Testumgebung und eine Ansprechperson, die Umfang und Testregeln freigeben kann.' },
        ],
      },
    },
  },
  {
    slug: 'order-automation',
    demoUrl: 'https://orders.crrz.org',
    projectId: 'order-capture',
    text: {
      en: {
        name: 'Automated Order Capture',
        metaTitle: 'Automated Order Capture from Email, PDF and Excel | CRRZ',
        metaDescription: 'Extract order lines from customer emails, PDFs and spreadsheets automatically and prepare them for import, instead of retyping article numbers, quantities and prices.',
        tagline: 'Turn incoming orders in emails, PDFs and spreadsheets into structured data.',
        intro: 'Customers send orders in many formats. We build systems that read the email, PDF or spreadsheet, extract the order lines and prepare them for import into your system, so nobody has to retype them.',
        audience: [
          'Distributors, wholesalers and manufacturers that receive customer orders by email',
          'Sales and purchasing teams where orders arrive as free text, PDF attachments or Excel files',
          'Companies whose ERP or order system needs structured input',
        ],
        problem: [
          'A customer sends an order in an email, a PDF or a spreadsheet. Someone then copies the article numbers, quantities and prices into the order system by hand. This takes time, and typing errors end up in orders and invoices.',
          'The formats differ from customer to customer, so simple templates rarely cover everything.',
        ],
        approach: [
          'We look at real sample orders and the formats your customers use.',
          'We adapt the extraction to those formats: who ordered, article, quantity, price, comments and references.',
          'We test on your samples, keep a person in the loop for uncertain lines, and prepare the output for import.',
          'We connect the export to your system where needed and hand over documentation.',
        ],
        deliverables: [
          'Extraction of order lines from email text, PDF and spreadsheet files',
          'Structured output, for example CSV, ready for import',
          'A review step for lines the system is not sure about',
          'Deployment, for example on Google Cloud Run, and documentation',
        ],
        process: [
          { title: 'Sample orders', description: 'You share anonymised or sample orders in the formats you receive.' },
          { title: 'Format review', description: 'We review the formats and agree what should be extracted and where it should go.' },
          { title: 'Adaptation and testing', description: 'We adapt the extraction and test it on your samples.' },
          { title: 'Integration', description: 'We prepare the export for your order system or ERP.' },
          { title: 'Handover', description: 'You receive the system with documentation.' },
        ],
        demo: {
          label: 'Open the Order Capture demo',
          note: 'In the public demo you can paste an email or upload an .eml, PDF or Excel file and see the extracted order lines. Processing can take more than 30 seconds. Please use only test data.',
        },
        faq: [
          { q: 'Which order formats can be processed?', a: 'Email text, email files (.eml), PDF documents and Excel spreadsheets. Other formats can be discussed based on your samples.' },
          { q: 'What data is extracted from an order?', a: 'Typically who ordered, the article, quantity, price, comments and references. The exact fields are agreed based on what your system needs.' },
          { q: 'What happens if the system is not sure about a line?', a: 'Uncertain lines can be marked for a person to review before import, so mistakes are caught before they reach your order system.' },
          { q: 'Can the result be imported into our ERP?', a: 'The output is structured, for example as CSV, and can be prepared for import into your order system or ERP. We agree the target format during scoping.' },
          { q: 'How do we know it works with our orders?', a: 'We test on your sample orders before any rollout and review the results with you.' },
          { q: 'Where does the system run?', a: 'It can run in the cloud, for example on Google Cloud Run, as our demo does. The hosting is agreed with you.' },
        ],
      },
      sl: {
        name: 'Avtomatizirano zajemanje naročil',
        metaTitle: 'Avtomatizirano zajemanje naročil iz e-pošte, PDF in Excela | CRRZ',
        metaDescription: 'Samodejno izluščite postavke naročil iz e-pošte strank, PDF-jev in preglednic ter jih pripravite za uvoz, namesto da številke artiklov, količine in cene prepisujete ročno.',
        tagline: 'Prejeta naročila v e-pošti, PDF-jih in preglednicah spremenite v strukturirane podatke.',
        intro: 'Stranke pošiljajo naročila v različnih oblikah. Gradimo sisteme, ki preberejo e-pošto, PDF ali preglednico, izluščijo postavke naročila in jih pripravijo za uvoz v vaš sistem, da jih nikomur ni treba prepisovati.',
        audience: [
          'Distributerji, veletrgovci in proizvodna podjetja, ki naročila strank prejemajo po e-pošti',
          'Prodajne in nabavne ekipe, pri katerih naročila prihajajo kot prosto besedilo, PDF-priponke ali Excelove datoteke',
          'Podjetja, katerih ERP ali sistem za naročila potrebuje strukturiran vhod',
        ],
        problem: [
          'Stranka pošlje naročilo v e-pošti, PDF-ju ali preglednici. Nato nekdo številke artiklov, količine in cene ročno prepiše v sistem za naročila. To vzame čas, napake pri tipkanju pa končajo v naročilih in računih.',
          'Oblike se razlikujejo od stranke do stranke, zato preproste predloge redko pokrijejo vse.',
        ],
        approach: [
          'Pregledamo resnične vzorce naročil in oblike, ki jih uporabljajo vaše stranke.',
          'Izluščanje prilagodimo tem oblikam: kdo je naročil, artikel, količina, cena, komentarji in sklici.',
          'Testiramo na vaših vzorcih, pri negotovih postavkah vključimo človeški pregled in izpis pripravimo za uvoz.',
          'Kjer je potrebno, izvoz povežemo z vašim sistemom in predamo dokumentacijo.',
        ],
        deliverables: [
          'Izluščanje postavk naročila iz besedila e-pošte, PDF-jev in preglednic',
          'Strukturiran izpis, na primer CSV, pripravljen za uvoz',
          'Korak pregleda za postavke, pri katerih sistem ni gotov',
          'Postavitev, na primer na Google Cloud Run, in dokumentacija',
        ],
        process: [
          { title: 'Vzorčna naročila', description: 'Delite anonimizirana ali vzorčna naročila v oblikah, kot jih prejemate.' },
          { title: 'Pregled oblik', description: 'Pregledamo oblike in se dogovorimo, kaj naj se izlušči in kam naj gre.' },
          { title: 'Prilagoditev in testiranje', description: 'Izluščanje prilagodimo in ga testiramo na vaših vzorcih.' },
          { title: 'Integracija', description: 'Izvoz pripravimo za vaš sistem za naročila ali ERP.' },
          { title: 'Predaja', description: 'Prejmete sistem z dokumentacijo.' },
        ],
        demo: {
          label: 'Odprite demo za zajem naročil',
          note: 'V javnem demu lahko prilepite e-pošto ali naložite datoteko .eml, PDF ali Excel in si ogledate izluščene postavke naročila. Obdelava lahko traja več kot 30 sekund. Uporabljajte samo testne podatke.',
        },
        faq: [
          { q: 'Katere oblike naročil je mogoče obdelati?', a: 'Besedilo e-pošte, datoteke e-pošte (.eml), PDF-dokumente in Excelove preglednice. O drugih oblikah se lahko pogovorimo na podlagi vaših vzorcev.' },
          { q: 'Kateri podatki se izluščijo iz naročila?', a: 'Običajno kdo je naročil, artikel, količina, cena, komentarji in sklici. Natančna polja dogovorimo glede na to, kaj potrebuje vaš sistem.' },
          { q: 'Kaj se zgodi, če sistem pri postavki ni gotov?', a: 'Negotove postavke so lahko označene za človeški pregled pred uvozom, tako da so napake ujete, preden pridejo v vaš sistem za naročila.' },
          { q: 'Ali je rezultat mogoče uvoziti v naš ERP?', a: 'Izpis je strukturiran, na primer kot CSV, in ga je mogoče pripraviti za uvoz v vaš sistem za naročila ali ERP. Ciljno obliko dogovorimo pri določitvi obsega.' },
          { q: 'Kako vemo, da deluje z našimi naročili?', a: 'Pred uvedbo testiramo na vaših vzorčnih naročilih in rezultate pregledamo skupaj z vami.' },
          { q: 'Kje sistem teče?', a: 'Lahko teče v oblaku, na primer na Google Cloud Run, kot naš demo. Gostovanje dogovorimo z vami.' },
        ],
      },
      de: {
        name: 'Automatisierte Auftragserfassung',
        metaTitle: 'Automatisierte Auftragserfassung aus E-Mail, PDF und Excel | CRRZ',
        metaDescription: 'Auftragspositionen automatisch aus Kunden-E-Mails, PDFs und Tabellen auslesen und für den Import vorbereiten, statt Artikelnummern, Mengen und Preise abzutippen.',
        tagline: 'Eingehende Aufträge aus E-Mails, PDFs und Tabellen in strukturierte Daten verwandeln.',
        intro: 'Kunden senden Aufträge in vielen Formaten. Wir bauen Systeme, die die E-Mail, das PDF oder die Tabelle lesen, die Auftragspositionen auslesen und für den Import in Ihr System vorbereiten, sodass niemand sie abtippen muss.',
        audience: [
          'Distributoren, Großhändler und Hersteller, die Kundenaufträge per E-Mail erhalten',
          'Vertriebs- und Einkaufsteams, bei denen Aufträge als Freitext, PDF-Anhang oder Excel-Datei eingehen',
          'Unternehmen, deren ERP- oder Auftragssystem strukturierte Eingaben benötigt',
        ],
        problem: [
          'Ein Kunde sendet einen Auftrag per E-Mail, als PDF oder als Tabelle. Danach überträgt jemand Artikelnummern, Mengen und Preise von Hand in das Auftragssystem. Das kostet Zeit, und Tippfehler landen in Aufträgen und Rechnungen.',
          'Die Formate unterscheiden sich von Kunde zu Kunde, deshalb decken einfache Vorlagen selten alles ab.',
        ],
        approach: [
          'Wir sehen uns echte Beispielaufträge und die Formate Ihrer Kunden an.',
          'Wir passen die Auslesung an diese Formate an: wer bestellt hat, Artikel, Menge, Preis, Kommentare und Referenzen.',
          'Wir testen mit Ihren Beispielen, lassen unsichere Positionen von einem Menschen prüfen und bereiten die Ausgabe für den Import vor.',
          'Wo nötig, verbinden wir den Export mit Ihrem System und übergeben die Dokumentation.',
        ],
        deliverables: [
          'Auslesen von Auftragspositionen aus E-Mail-Text, PDF- und Tabellendateien',
          'Strukturierte Ausgabe, zum Beispiel CSV, bereit für den Import',
          'Ein Prüfschritt für Positionen, bei denen sich das System nicht sicher ist',
          'Bereitstellung, zum Beispiel auf Google Cloud Run, und Dokumentation',
        ],
        process: [
          { title: 'Beispielaufträge', description: 'Sie stellen anonymisierte oder beispielhafte Aufträge in den Formaten bereit, die Sie erhalten.' },
          { title: 'Formatprüfung', description: 'Wir prüfen die Formate und vereinbaren, was ausgelesen werden soll und wohin es gehen soll.' },
          { title: 'Anpassung und Tests', description: 'Wir passen die Auslesung an und testen sie mit Ihren Beispielen.' },
          { title: 'Integration', description: 'Wir bereiten den Export für Ihr Auftrags- oder ERP-System vor.' },
          { title: 'Übergabe', description: 'Sie erhalten das System mit Dokumentation.' },
        ],
        demo: {
          label: 'Demo zur Auftragserfassung öffnen',
          note: 'In der öffentlichen Demo können Sie eine E-Mail einfügen oder eine .eml-, PDF- oder Excel-Datei hochladen und die ausgelesenen Auftragspositionen sehen. Die Verarbeitung kann länger als 30 Sekunden dauern. Bitte verwenden Sie nur Testdaten.',
        },
        faq: [
          { q: 'Welche Auftragsformate können verarbeitet werden?', a: 'E-Mail-Text, E-Mail-Dateien (.eml), PDF-Dokumente und Excel-Tabellen. Über weitere Formate können wir anhand Ihrer Beispiele sprechen.' },
          { q: 'Welche Daten werden aus einem Auftrag ausgelesen?', a: 'In der Regel, wer bestellt hat, Artikel, Menge, Preis, Kommentare und Referenzen. Die genauen Felder vereinbaren wir danach, was Ihr System benötigt.' },
          { q: 'Was passiert, wenn sich das System bei einer Position nicht sicher ist?', a: 'Unsichere Positionen können vor dem Import zur Prüfung durch einen Menschen markiert werden, sodass Fehler auffallen, bevor sie Ihr Auftragssystem erreichen.' },
          { q: 'Kann das Ergebnis in unser ERP importiert werden?', a: 'Die Ausgabe ist strukturiert, zum Beispiel als CSV, und kann für den Import in Ihr Auftrags- oder ERP-System vorbereitet werden. Das Zielformat vereinbaren wir bei der Festlegung des Umfangs.' },
          { q: 'Woher wissen wir, dass es mit unseren Aufträgen funktioniert?', a: 'Vor einer Einführung testen wir mit Ihren Beispielaufträgen und sehen die Ergebnisse gemeinsam mit Ihnen durch.' },
          { q: 'Wo läuft das System?', a: 'Es kann in der Cloud laufen, zum Beispiel auf Google Cloud Run, wie unsere Demo. Das Hosting stimmen wir mit Ihnen ab.' },
        ],
      },
    },
  },
  {
    slug: 'codebase-audit',
    text: {
      en: {
        name: 'AI-Era Codebase Risk & Security Audit',
        metaTitle: 'AI-Era Codebase Risk & Security Audit | CRRZ',
        metaDescription: 'A review of your repository for teams that write code with AI tools: where AI-assisted changes land, test gaps, risky code paths, vulnerable dependencies and secrets in code.',
        tagline: 'See where AI-assisted changes meet security and delivery risks in your codebase.',
        intro: 'Teams write more and more code with AI tools. We review a repository to show where AI-assisted changes appear and where they meet risks such as missing tests, vulnerable dependencies or secrets in the code.',
        audience: [
          'Engineering leads and CTOs in teams that use AI coding assistants',
          'Teams preparing for a security review, due diligence or a customer audit',
          'Companies that want a clear picture of code quality and security before scaling AI-assisted development',
        ],
        problem: [
          'When code is generated or changed with AI tools, it can be hard to answer where those changes land and whether they were reviewed and tested like the rest of the code.',
          'Risks often sit in ordinary places: changes without tests, sensitive parts of the code, vulnerable dependencies, or secrets committed to the repository or its history.',
        ],
        approach: [
          'We agree on the repository, access and how the code and results are handled, under an NDA if needed.',
          'We analyse the repository and its history, including pull requests, dependencies and secrets.',
          'We look at where AI-assisted changes appear and report this only together with the coverage of that attribution, so the share is not overstated.',
          'We summarise the findings with priorities and walk through them with your team.',
        ],
        deliverables: [
          'An overview of where AI-assisted changes appear, shown with coverage',
          'Pull request review: test gaps, risky code paths and hints of secrets',
          'Dependency check against known vulnerabilities and a search for secrets in code and history',
          'A written summary with prioritised recommendations',
          'A walkthrough with your team',
        ],
        process: [
          { title: 'Inquiry', description: 'You describe the repository, the tools in use and what you want to know.' },
          { title: 'Access and agreement', description: 'We agree on access, confidentiality and how long data is kept.' },
          { title: 'Analysis', description: 'We analyse the repository, its history, dependencies and pull requests.' },
          { title: 'Report', description: 'You receive a written summary with prioritised findings.' },
          { title: 'Walkthrough', description: 'We go through the findings and next steps with your team.' },
        ],
        faq: [
          { q: 'What is an AI-era codebase audit?', a: 'It is a review of a repository that looks at where AI-assisted changes appear and at security and delivery risks such as missing tests, vulnerable dependencies and secrets in the code.' },
          { q: 'Can you tell how much of our code was written by AI?', a: 'Only partly. Attribution of AI-written code is incomplete, so we show it together with its coverage and do not present a share when the coverage is too low.' },
          { q: 'Do you need access to our source code?', a: 'Yes, read access to the repository and its history. We agree on confidentiality, storage and deletion of the data beforehand, under an NDA if needed.' },
          { q: 'What do we receive?', a: 'A written summary of the findings with priorities and recommended next steps, and a walkthrough with your team.' },
          { q: 'Does this replace a penetration test?', a: 'No. The audit reviews the code, dependencies and history of a repository. It does not test running systems from the outside.' },
          { q: 'Who is this for?', a: 'Engineering leads and CTOs in teams that develop with AI tools and want to know where changes land and where the risks are.' },
        ],
      },
      sl: {
        name: 'Revizija tveganj in varnosti kode v dobi AI',
        metaTitle: 'Revizija tveganj in varnosti kode v dobi AI | CRRZ',
        metaDescription: 'Pregled vašega repozitorija za ekipe, ki kodo pišejo z AI-orodji: kje pristanejo spremembe s pomočjo AI, vrzeli v testih, tvegane poti v kodi, ranljive odvisnosti in skrivnosti v kodi.',
        tagline: 'Poglejte, kje se spremembe s pomočjo AI v vaši kodi srečajo z varnostnimi in dostavnimi tveganji.',
        intro: 'Ekipe vse več kode pišejo z AI-orodji. Pregledamo repozitorij in pokažemo, kje se pojavljajo spremembe s pomočjo AI in kje se srečajo s tveganji, kot so manjkajoči testi, ranljive odvisnosti ali skrivnosti v kodi.',
        audience: [
          'Vodje razvoja in CTO-ji v ekipah, ki uporabljajo AI-pomočnike za pisanje kode',
          'Ekipe, ki se pripravljajo na varnostni pregled, skrbni pregled ali revizijo s strani stranke',
          'Podjetja, ki želijo jasno sliko kakovosti in varnosti kode, preden razširijo razvoj s pomočjo AI',
        ],
        problem: [
          'Ko je koda ustvarjena ali spremenjena z AI-orodji, je težko odgovoriti, kje te spremembe pristanejo in ali so bile pregledane in testirane kot preostala koda.',
          'Tveganja so pogosto na povsem običajnih mestih: spremembe brez testov, občutljivi deli kode, ranljive odvisnosti ali skrivnosti, shranjene v repozitoriju ali njegovi zgodovini.',
        ],
        approach: [
          'Dogovorimo se o repozitoriju, dostopu in ravnanju s kodo in rezultati, po potrebi s pogodbo o zaupnosti (NDA).',
          'Analiziramo repozitorij in njegovo zgodovino, vključno s pull requesti, odvisnostmi in skrivnostmi.',
          'Pogledamo, kje se pojavljajo spremembe s pomočjo AI, in to prikažemo samo skupaj s pokritostjo tega pripisa, da delež ni precenjen.',
          'Ugotovitve povzamemo s prednostnimi nalogami in jih pregledamo z vašo ekipo.',
        ],
        deliverables: [
          'Pregled, kje se pojavljajo spremembe s pomočjo AI, prikazan s pokritostjo',
          'Pregled pull requestov: vrzeli v testih, tvegane poti v kodi in namigi na skrivnosti',
          'Preverjanje odvisnosti glede znanih ranljivosti in iskanje skrivnosti v kodi in zgodovini',
          'Pisni povzetek s prednostnimi priporočili',
          'Predstavitev vaši ekipi',
        ],
        process: [
          { title: 'Povpraševanje', description: 'Opišete repozitorij, uporabljena orodja in kaj želite izvedeti.' },
          { title: 'Dostop in dogovor', description: 'Dogovorimo se o dostopu, zaupnosti in tem, kako dolgo se podatki hranijo.' },
          { title: 'Analiza', description: 'Analiziramo repozitorij, njegovo zgodovino, odvisnosti in pull requeste.' },
          { title: 'Poročilo', description: 'Prejmete pisni povzetek s prednostnimi ugotovitvami.' },
          { title: 'Predstavitev', description: 'Z vašo ekipo pregledamo ugotovitve in naslednje korake.' },
        ],
        faq: [
          { q: 'Kaj je revizija kode v dobi AI?', a: 'To je pregled repozitorija, ki pogleda, kje se pojavljajo spremembe s pomočjo AI, ter varnostna in dostavna tveganja, kot so manjkajoči testi, ranljive odvisnosti in skrivnosti v kodi.' },
          { q: 'Ali lahko ugotovite, koliko naše kode je napisal AI?', a: 'Samo delno. Pripis kode, ki jo je napisal AI, je nepopoln, zato ga prikažemo skupaj s pokritostjo in deleža ne navedemo, kadar je pokritost prenizka.' },
          { q: 'Ali potrebujete dostop do naše izvorne kode?', a: 'Da, dostop za branje repozitorija in njegove zgodovine. O zaupnosti, hrambi in izbrisu podatkov se dogovorimo vnaprej, po potrebi s pogodbo o zaupnosti (NDA).' },
          { q: 'Kaj dobimo?', a: 'Pisni povzetek ugotovitev s prednostnimi nalogami in priporočenimi naslednjimi koraki ter predstavitev vaši ekipi.' },
          { q: 'Ali to nadomesti penetracijski test?', a: 'Ne. Revizija pregleda kodo, odvisnosti in zgodovino repozitorija. Delujočih sistemov od zunaj ne testira.' },
          { q: 'Komu je to namenjeno?', a: 'Vodjem razvoja in CTO-jem v ekipah, ki razvijajo z AI-orodji in želijo vedeti, kje spremembe pristanejo in kje so tveganja.' },
        ],
      },
      de: {
        name: 'Risiko- und Sicherheitsaudit für Code im KI-Zeitalter',
        metaTitle: 'Risiko- und Sicherheitsaudit für Code im KI-Zeitalter | CRRZ',
        metaDescription: 'Prüfung Ihres Repositorys für Teams, die Code mit KI-Werkzeugen schreiben: wo KI-gestützte Änderungen landen, Testlücken, riskante Codepfade, verwundbare Abhängigkeiten und Secrets im Code.',
        tagline: 'Sehen Sie, wo KI-gestützte Änderungen in Ihrer Codebasis auf Sicherheits- und Lieferrisiken treffen.',
        intro: 'Teams schreiben immer mehr Code mit KI-Werkzeugen. Wir prüfen ein Repository und zeigen, wo KI-gestützte Änderungen auftreten und wo sie auf Risiken wie fehlende Tests, verwundbare Abhängigkeiten oder Secrets im Code treffen.',
        audience: [
          'Entwicklungsleiter und CTOs in Teams, die KI-Assistenten zum Schreiben von Code nutzen',
          'Teams, die sich auf eine Sicherheitsprüfung, eine Due Diligence oder ein Kundenaudit vorbereiten',
          'Unternehmen, die ein klares Bild von Codequalität und Sicherheit wollen, bevor sie die KI-gestützte Entwicklung ausweiten',
        ],
        problem: [
          'Wenn Code mit KI-Werkzeugen erzeugt oder geändert wird, lässt sich oft schwer beantworten, wo diese Änderungen landen und ob sie wie der übrige Code geprüft und getestet wurden.',
          'Risiken liegen oft an ganz gewöhnlichen Stellen: Änderungen ohne Tests, sensible Teile des Codes, verwundbare Abhängigkeiten oder Secrets, die im Repository oder seiner Historie gespeichert sind.',
        ],
        approach: [
          'Wir vereinbaren Repository, Zugang und den Umgang mit Code und Ergebnissen, bei Bedarf unter einer Geheimhaltungsvereinbarung (NDA).',
          'Wir analysieren das Repository und seine Historie, einschließlich Pull Requests, Abhängigkeiten und Secrets.',
          'Wir sehen uns an, wo KI-gestützte Änderungen auftreten, und zeigen das nur zusammen mit der Abdeckung dieser Zuordnung, damit der Anteil nicht überschätzt wird.',
          'Wir fassen die Befunde mit Prioritäten zusammen und gehen sie mit Ihrem Team durch.',
        ],
        deliverables: [
          'Ein Überblick, wo KI-gestützte Änderungen auftreten, dargestellt mit Abdeckung',
          'Prüfung von Pull Requests: Testlücken, riskante Codepfade und Hinweise auf Secrets',
          'Abgleich der Abhängigkeiten mit bekannten Schwachstellen und Suche nach Secrets in Code und Historie',
          'Eine schriftliche Zusammenfassung mit priorisierten Empfehlungen',
          'Eine Besprechung mit Ihrem Team',
        ],
        process: [
          { title: 'Anfrage', description: 'Sie beschreiben das Repository, die eingesetzten Werkzeuge und was Sie wissen möchten.' },
          { title: 'Zugang und Vereinbarung', description: 'Wir vereinbaren Zugang, Vertraulichkeit und wie lange Daten aufbewahrt werden.' },
          { title: 'Analyse', description: 'Wir analysieren das Repository, seine Historie, Abhängigkeiten und Pull Requests.' },
          { title: 'Bericht', description: 'Sie erhalten eine schriftliche Zusammenfassung mit priorisierten Befunden.' },
          { title: 'Besprechung', description: 'Wir gehen die Befunde und nächsten Schritte mit Ihrem Team durch.' },
        ],
        faq: [
          { q: 'Was ist ein Code-Audit im KI-Zeitalter?', a: 'Es ist eine Prüfung eines Repositorys, die betrachtet, wo KI-gestützte Änderungen auftreten, sowie Sicherheits- und Lieferrisiken wie fehlende Tests, verwundbare Abhängigkeiten und Secrets im Code.' },
          { q: 'Können Sie feststellen, wie viel unseres Codes von KI geschrieben wurde?', a: 'Nur teilweise. Die Zuordnung von KI-geschriebenem Code ist unvollständig, deshalb zeigen wir sie zusammen mit ihrer Abdeckung und nennen keinen Anteil, wenn die Abdeckung zu gering ist.' },
          { q: 'Brauchen Sie Zugang zu unserem Quellcode?', a: 'Ja, Lesezugriff auf das Repository und seine Historie. Vertraulichkeit, Speicherung und Löschung der Daten vereinbaren wir vorab, bei Bedarf unter einer Geheimhaltungsvereinbarung (NDA).' },
          { q: 'Was erhalten wir?', a: 'Eine schriftliche Zusammenfassung der Befunde mit Prioritäten und empfohlenen nächsten Schritten sowie eine Besprechung mit Ihrem Team.' },
          { q: 'Ersetzt das einen Penetrationstest?', a: 'Nein. Das Audit prüft Code, Abhängigkeiten und Historie eines Repositorys. Laufende Systeme werden dabei nicht von außen getestet.' },
          { q: 'Für wen ist das gedacht?', a: 'Für Entwicklungsleiter und CTOs in Teams, die mit KI-Werkzeugen entwickeln und wissen möchten, wo Änderungen landen und wo die Risiken liegen.' },
        ],
      },
    },
  },
];

export interface UiText {
  services: string;
  home: string;
  forWhom: string;
  problem: string;
  approach: string;
  deliverables: string;
  process: string;
  demo: string;
  faq: string;
  otherServices: string;
  contactTitle: string;
  contactText: string;
  contactCta: string;
  learnMore: string;
  indexTitle: string;
  indexMetaTitle: string;
  indexDescription: string;
  indexIntro: string;
  markdown: string;
  skip: string;
  switchTo: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  solutionsTitle: string;
  solutionsSubtitle: string;
  homeLabel: string;
  menuToggle: string;
  mainNav: string;
  breadcrumb: string;
}

export const ui: Record<Lang, UiText> = {
  en: {
    services: 'Services', home: 'Home', forWhom: 'Who it is for', problem: 'The problem', approach: 'What we do',
    deliverables: 'What you get', process: 'How it works', demo: 'Demo', faq: 'Frequently asked questions',
    otherServices: 'Other services', contactTitle: 'Talk to us',
    contactText: 'Describe your situation in a few sentences and we will reply with the questions that matter for scoping.',
    contactCta: 'Email info@crrz.org', learnMore: 'Learn more',
    indexTitle: 'Services', indexMetaTitle: 'Services – AI Agent Security, Order Automation, Codebase Audit | CRRZ',
    indexDescription: 'CRRZ services: security testing of AI agents and chatbots, automated order capture from emails and documents, and codebase risk and security audits.',
    indexIntro: 'Three focused services, each with a clear scope and a written result. For machine learning, data pipelines and automation in general, see the overview on the home page.',
    markdown: 'This page as Markdown', skip: 'Skip to main content', switchTo: 'Switch to',
    notFoundTitle: 'Page not found', notFoundText: 'The page you are looking for does not exist or has moved.', backHome: 'Back to the home page',
    solutionsTitle: 'Focused services', solutionsSubtitle: 'Detailed pages for the services we currently offer with a public demo or a defined review.',
    homeLabel: 'CRRZ home', menuToggle: 'Toggle navigation menu', mainNav: 'Main navigation', breadcrumb: 'Breadcrumb',
  },
  sl: {
    services: 'Storitve', home: 'Domov', forWhom: 'Komu je namenjeno', problem: 'Problem', approach: 'Kaj naredimo',
    deliverables: 'Kaj dobite', process: 'Kako poteka', demo: 'Demo', faq: 'Pogosta vprašanja',
    otherServices: 'Druge storitve', contactTitle: 'Pišite nam',
    contactText: 'V nekaj stavkih opišite svojo situacijo in odgovorili vam bomo z vprašanji, ki so pomembna za določitev obsega.',
    contactCta: 'Pišite na info@crrz.org', learnMore: 'Več o storitvi',
    indexTitle: 'Storitve', indexMetaTitle: 'Storitve – varnost AI-agentov, avtomatizacija naročil, revizija kode | CRRZ',
    indexDescription: 'Storitve CRRZ: varnostno testiranje AI-agentov in klepetalnikov, avtomatizirano zajemanje naročil iz e-pošte in dokumentov ter revizija tveganj in varnosti kode.',
    indexIntro: 'Tri osredotočene storitve, vsaka z jasnim obsegom in pisnim rezultatom. Za strojno učenje, podatkovne cevovode in avtomatizacijo na splošno si oglejte pregled na domači strani.',
    markdown: 'Ta stran v obliki Markdown', skip: 'Preskoči na glavno vsebino', switchTo: 'Preklopi na',
    notFoundTitle: 'Strani ni mogoče najti', notFoundText: 'Stran, ki jo iščete, ne obstaja ali je bila premaknjena.', backHome: 'Nazaj na domačo stran',
    solutionsTitle: 'Osredotočene storitve', solutionsSubtitle: 'Podrobne strani za storitve, ki jih trenutno ponujamo z javnim demom ali opredeljenim pregledom.',
    homeLabel: 'CRRZ – domov', menuToggle: 'Odpri ali zapri navigacijski meni', mainNav: 'Glavna navigacija', breadcrumb: 'Drobtinice',
  },
  de: {
    services: 'Leistungen', home: 'Startseite', forWhom: 'Für wen es gedacht ist', problem: 'Das Problem', approach: 'Was wir tun',
    deliverables: 'Was Sie erhalten', process: 'So läuft es ab', demo: 'Demo', faq: 'Häufige Fragen',
    otherServices: 'Weitere Leistungen', contactTitle: 'Schreiben Sie uns',
    contactText: 'Beschreiben Sie Ihre Situation in ein paar Sätzen, und wir antworten mit den Fragen, die für die Eingrenzung des Umfangs wichtig sind.',
    contactCta: 'E-Mail an info@crrz.org', learnMore: 'Mehr erfahren',
    indexTitle: 'Leistungen', indexMetaTitle: 'Leistungen – KI-Agenten-Sicherheit, Auftragsautomatisierung, Code-Audit | CRRZ',
    indexDescription: 'Leistungen von CRRZ: Sicherheitstests für KI-Agenten und Chatbots, automatisierte Auftragserfassung aus E-Mails und Dokumenten sowie Risiko- und Sicherheitsaudits für Code.',
    indexIntro: 'Drei fokussierte Leistungen, jede mit klarem Umfang und schriftlichem Ergebnis. Für Machine Learning, Datenpipelines und Automatisierung im Allgemeinen finden Sie die Übersicht auf der Startseite.',
    markdown: 'Diese Seite als Markdown', skip: 'Zum Hauptinhalt springen', switchTo: 'Wechseln zu',
    notFoundTitle: 'Seite nicht gefunden', notFoundText: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', backHome: 'Zurück zur Startseite',
    solutionsTitle: 'Fokussierte Leistungen', solutionsSubtitle: 'Ausführliche Seiten zu den Leistungen, die wir derzeit mit einer öffentlichen Demo oder einer definierten Prüfung anbieten.',
    homeLabel: 'CRRZ – Startseite', menuToggle: 'Navigationsmenü öffnen oder schließen', mainNav: 'Hauptnavigation', breadcrumb: 'Brotkrümelnavigation',
  },
};

export function offeringBySlug(slug: string): Offering | undefined {
  return offerings.find((o) => o.slug === slug);
}

export function offeringMarkdown(o: Offering, lang: Lang): string {
  const t = o.text[lang];
  const u = ui[lang];
  const lines: string[] = [];
  lines.push(`# ${t.name}`, '', `> ${t.tagline}`, '', t.intro, '');
  lines.push(`URL: ${SITE}${servicePath(lang, o.slug)}`, '');
  lines.push(`## ${u.forWhom}`, '', ...t.audience.map((x) => `- ${x}`), '');
  lines.push(`## ${u.problem}`, '', ...t.problem.flatMap((x) => [x, '']));
  lines.push(`## ${u.approach}`, '', ...t.approach.map((x) => `- ${x}`), '');
  lines.push(`## ${u.deliverables}`, '', ...t.deliverables.map((x) => `- ${x}`), '');
  lines.push(`## ${u.process}`, '', ...t.process.map((s, i) => `${i + 1}. **${s.title}**: ${s.description}`), '');
  if (o.demoUrl && t.demo) {
    lines.push(`## ${u.demo}`, '', `${o.demoUrl}`, '', t.demo.note, '');
  }
  const relatedTools: ToolId[] = o.slug === 'ai-agent-security' ? ['shadow-ai', 'agent-config-scan'] : o.slug === 'codebase-audit' ? ['agent-config-scan'] : [];
  if (relatedTools.length) {
    lines.push('## ' + { en: 'Free tools', sl: 'Brezplačna orodja', de: 'Kostenlose Tools' }[lang], '');
    for (const id of relatedTools) lines.push('- [' + toolContent[id][lang].name + '](' + SITE + toolPath(lang, id) + ')');
    lines.push('');
  }
  lines.push(`## ${u.faq}`, '');
  for (const f of t.faq) lines.push(`### ${f.q}`, '', f.a, '');
  lines.push(`## ${u.contactTitle}`, '', `${u.contactText}`, '', `- Email: ${EMAIL}`, `- LinkedIn: ${LINKEDIN}`, '');
  lines.push('---', '', ...LANGS.map((l) => `- ${langNames[l]}: ${SITE}${servicePath(l, o.slug)}`), '');
  return lines.join('\n');
}
