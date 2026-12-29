export type ToolLang = 'en' | 'sl' | 'de';
export type ToolId = 'shadow-ai' | 'agent-config-scan';

export const API_URL = 'https://crrz-api-523265570025.europe-west1.run.app';

type Section = { title: string; body?: string[]; items?: string[]; link?: { href: string; label: string } };
export interface ToolContent {
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  primary: string;
  sections: Section[];
  faq: { q: string; a: string }[];
}

export const toolPath = (lang: ToolLang, id: ToolId) => (lang === 'en' ? '' : '/' + lang) + '/' + id + '/';
export const toolIds: ToolId[] = ['shadow-ai', 'agent-config-scan'];

export const toolContent: Record<ToolId, Record<ToolLang, ToolContent>> = {
  'shadow-ai': {
    en: {
      name: 'Shadow AI Check',
      title: 'Shadow AI Check – Anonymous AI Usage Survey for Teams | CRRZ',
      description: 'Find out which AI tools your employees use at work with an anonymous survey. See aggregated results only, hosted in the EU, with no monitoring of individual employees.',
      h1: 'Which AI tools does your team actually use?',
      lead: 'Run a short anonymous survey and get an overview of the tools, accounts and data involved. You see the overall picture, never individual answers.',
      primary: 'Open the survey',
      sections: [
        { title: 'How a team survey works', items: [
          'Create a survey and send the participant link to your team. You keep a separate private link for managing the survey.',
          'Employees answer ten multiple-choice questions in English, Slovenian or German. Any question can be skipped.',
          'Close the survey to see the aggregated report. Results are shown only if at least ten people responded.',
        ] },
        { title: 'Privacy by design', body: [
          'We store only aggregate counters for each survey. Individual responses, names, email addresses, departments and free-text answers are not stored. There are no tracking cookies in the survey.',
          'Data is stored in Google Cloud in Belgium (europe-west1). The survey and its results are scheduled for automatic deletion 30 days after creation, and you can delete them at any time with your private link. Network providers technically process connection data; CRRZ does not add it to survey records.',
          'Participation should be voluntary. Tell employees why you are running the survey, and do not use it to monitor or evaluate individuals. Because the link is shared, repeated submissions cannot be completely prevented.',
        ] },
        { title: 'Why look at this now', body: [
          'In a September 2026 survey report, the German Economic Institute (IW) found that 29.1% of employees who use AI at work use tools their employer did not provide. A survey shows not only which tools people use, but also why they need them.',
        ], link: { href: 'https://www.iwkoeln.de/studien/barbara-engels-andrea-hammermann-schatten-ki-beschaeftigte-sind-schneller-als-ihre-betriebe.html', label: 'Source: IW Köln, 19 September 2026' } },
        { title: 'From results to workable rules', body: [
          'If you want help acting on the results, CRRZ can review the AI tools available in your company, assess the risks and prepare short rules, a list of approved tools and training for your team. If the survey reveals AI agents connected to email or documents, we can also test those agents for security.',
          'This is a technical and organisational service, not legal advice.',
        ] },
      ],
      faq: [
        { q: 'Can I find out who gave a particular answer?', a: 'No. The service stores aggregate counters only and releases results once, after the survey is closed and only with at least ten responses. Small values are hidden. Do not run the survey in a group smaller than ten people.' },
        { q: 'Is the demo stored?', a: 'No. The demo runs only in your browser. Answers are sent to CRRZ only when someone submits a real team survey.' },
        { q: 'What happens if I lose the private management link?', a: 'We cannot recover it, because only a hash of its access key is stored. Save the link when you create the survey.' },
        { q: 'Does a survey show everything employees use?', a: 'No. It relies on voluntary self-reporting. It complements technical inventories by capturing private accounts and devices and the reasons people choose particular tools.' },
      ],
    },
    sl: {
      name: 'Shadow AI Rentgen',
      title: 'Shadow AI Rentgen – anonimna anketa o uporabi AI v podjetju | CRRZ',
      description: 'Z anonimno anketo ugotovite, katera AI orodja zaposleni uporabljajo pri delu. Vidite samo zbirne rezultate, podatki so gostovani v EU, brez nadzora posameznih zaposlenih.',
      h1: 'Katera AI orodja v resnici uporablja vaša ekipa?',
      lead: 'Zaženite kratko anonimno anketo in dobite pregled orodij, računov in podatkov. Vidite celotno sliko, nikoli posameznih odgovorov.',
      primary: 'Odpri anketo',
      sections: [
        { title: 'Kako poteka anketa za ekipo', items: [
          'Ustvarite anketo in ekipi pošljite povezavo za sodelovanje. Zasebno povezavo za upravljanje ankete obdržite zase.',
          'Zaposleni odgovorijo na deset vprašanj z izbirnimi odgovori v slovenščini, angleščini ali nemščini. Vsako vprašanje lahko preskočijo.',
          'Anketo zaprite in prikaže se zbirno poročilo. Rezultati so prikazani samo, če je odgovorilo vsaj deset oseb.',
        ] },
        { title: 'Zasebnost je del zasnove', body: [
          'Za vsako anketo shranimo samo zbirne števce. Ne shranjujemo posameznih odgovorov, imen, e-poštnih naslovov, oddelkov ali prostega besedila. Anketa ne uporablja sledilnih piškotkov.',
          'Podatki so shranjeni v Google Cloud v Belgiji (europe-west1). Anketa in rezultati so predvideni za samodejni izbris 30 dni po ustvarjanju, z zasebno povezavo pa jih lahko kadar koli izbrišete sami. Omrežni ponudniki tehnično obdelajo podatke o povezavi; CRRZ jih ne dodaja k zapisom ankete.',
          'Sodelovanje mora biti prostovoljno. Zaposlenim pojasnite namen ankete in je ne uporabljajte za nadzor ali ocenjevanje posameznikov. Ker je povezava skupna, ponovljenih oddaj ni mogoče popolnoma preprečiti.',
        ] },
        { title: 'Zakaj je to aktualno', body: [
          'Nemški gospodarski inštitut (IW) je septembra 2026 objavil, da 29,1 % zaposlenih, ki pri delu uporabljajo AI, uporablja orodja, ki jih delodajalec ni zagotovil. Anketa pokaže, katera orodja ljudje uporabljajo in zakaj jih potrebujejo.',
        ], link: { href: 'https://www.iwkoeln.de/studien/barbara-engels-andrea-hammermann-schatten-ki-beschaeftigte-sind-schneller-als-ihre-betriebe.html', label: 'Vir: IW Köln, 19. 9. 2026' } },
        { title: 'Od rezultatov do uporabnih pravil', body: [
          'Če potrebujete pomoč pri nadaljnjih korakih, lahko CRRZ pregleda AI orodja v vašem podjetju, oceni tveganja ter pripravi kratka pravila, seznam odobrenih orodij in usposabljanje za ekipo. Če anketa odkrije AI agente, povezane z e-pošto ali dokumenti, lahko preverimo tudi varnost teh agentov.',
          'Gre za tehnično in organizacijsko storitev, ne za pravno svetovanje.',
        ] },
      ],
      faq: [
        { q: 'Ali lahko ugotovim, kdo je podal določen odgovor?', a: 'Ne. Storitev shrani samo zbirne števce, rezultate pa prikaže enkrat, po zaključku ankete in le pri vsaj desetih odgovorih. Majhne vrednosti so skrite. Ankete ne izvajajte v skupini, manjši od desetih oseb.' },
        { q: 'Ali se demo shrani?', a: 'Ne. Demo deluje samo v vašem brskalniku. Odgovori se pošljejo CRRZ samo, ko nekdo odda odgovor v pravi anketi za ekipo.' },
        { q: 'Kaj se zgodi, če izgubim zasebno povezavo za upravljanje?', a: 'Obnoviti je ne moremo, ker shranimo samo zgoščeno vrednost dostopnega ključa. Povezavo shranite ob ustvarjanju ankete.' },
        { q: 'Ali anketa pokaže vse, kar zaposleni uporabljajo?', a: 'Ne. Temelji na prostovoljnih odgovorih. Dopolnjuje tehnične popise, ker zajame tudi zasebne račune in naprave ter razloge za izbiro orodij.' },
      ],
    },
    de: {
      name: 'Schatten-KI-Check',
      title: 'Schatten-KI-Check – anonyme Umfrage zur KI-Nutzung im Unternehmen | CRRZ',
      description: 'Erfahren Sie mit einer anonymen Umfrage, welche KI-Tools Ihre Mitarbeitenden bei der Arbeit nutzen. Nur zusammengefasste Ergebnisse, Hosting in der EU, keine Überwachung einzelner Personen.',
      h1: 'Welche KI-Tools nutzt Ihr Team tatsächlich?',
      lead: 'Starten Sie eine kurze anonyme Umfrage und erhalten Sie einen Überblick über Tools, Konten und Daten. Sie sehen das Gesamtbild, niemals einzelne Antworten.',
      primary: 'Umfrage öffnen',
      sections: [
        { title: 'So funktioniert eine Teamumfrage', items: [
          'Erstellen Sie eine Umfrage und senden Sie Ihrem Team den Teilnahmelink. Den privaten Link zur Verwaltung der Umfrage behalten Sie.',
          'Die Mitarbeitenden beantworten zehn Multiple-Choice-Fragen auf Deutsch, Englisch oder Slowenisch. Jede Frage kann übersprungen werden.',
          'Schließen Sie die Umfrage, um den zusammengefassten Bericht zu sehen. Ergebnisse werden nur angezeigt, wenn mindestens zehn Personen geantwortet haben.',
        ] },
        { title: 'Datenschutz von Anfang an', body: [
          'Wir speichern für jede Umfrage nur zusammengefasste Zählerstände. Einzelne Antworten, Namen, E-Mail-Adressen, Abteilungen und Freitextantworten werden nicht gespeichert. Die Umfrage verwendet keine Tracking-Cookies.',
          'Die Daten werden in der Google Cloud in Belgien (europe-west1) gespeichert. Die Umfrage und ihre Ergebnisse sind 30 Tage nach Erstellung zur automatischen Löschung vorgesehen; mit Ihrem privaten Link können Sie sie jederzeit löschen. Netzbetreiber verarbeiten technisch notwendige Verbindungsdaten; CRRZ fügt diese den Umfragedaten nicht hinzu.',
          'Die Teilnahme sollte freiwillig sein. Informieren Sie die Mitarbeitenden über den Zweck und nutzen Sie die Umfrage nicht zur Überwachung oder Bewertung einzelner Personen. Da der Link geteilt wird, lassen sich Mehrfachantworten nicht vollständig verhindern.',
        ] },
        { title: 'Warum das Thema aktuell ist', body: [
          'Laut einem Bericht des Instituts der deutschen Wirtschaft (IW) vom September 2026 nutzen 29,1 % der Beschäftigten, die bei der Arbeit KI verwenden, Tools, die ihr Arbeitgeber nicht bereitgestellt hat. Eine Umfrage zeigt, welche Tools genutzt werden und warum die Menschen sie brauchen.',
        ], link: { href: 'https://www.iwkoeln.de/studien/barbara-engels-andrea-hammermann-schatten-ki-beschaeftigte-sind-schneller-als-ihre-betriebe.html', label: 'Quelle: IW Köln, 19. September 2026' } },
        { title: 'Von den Ergebnissen zu praktikablen Regeln', body: [
          'Wenn Sie Unterstützung bei den nächsten Schritten wünschen, prüft CRRZ die KI-Tools in Ihrem Unternehmen, bewertet die Risiken und erstellt kurze Regeln, eine Liste freigegebener Tools und eine Schulung für Ihr Team. Zeigt die Umfrage KI-Agenten mit Zugriff auf E-Mails oder Dokumente, können wir auch diese Agenten auf Sicherheit testen.',
          'Dies ist eine technische und organisatorische Dienstleistung und keine Rechtsberatung.',
        ] },
      ],
      faq: [
        { q: 'Kann ich herausfinden, wer eine bestimmte Antwort gegeben hat?', a: 'Nein. Der Dienst speichert nur zusammengefasste Zählerstände und zeigt die Ergebnisse einmalig nach Abschluss der Umfrage an, nur bei mindestens zehn Antworten. Kleine Werte werden ausgeblendet. Führen Sie die Umfrage nicht in Gruppen mit weniger als zehn Personen durch.' },
        { q: 'Wird die Demo gespeichert?', a: 'Nein. Die Demo läuft nur in Ihrem Browser. Antworten werden nur an CRRZ gesendet, wenn jemand an einer echten Teamumfrage teilnimmt.' },
        { q: 'Was passiert, wenn ich den privaten Verwaltungslink verliere?', a: 'Wir können ihn nicht wiederherstellen, da nur ein Hash des Zugangsschlüssels gespeichert wird. Speichern Sie den Link beim Erstellen der Umfrage.' },
        { q: 'Zeigt die Umfrage alles, was Mitarbeitende nutzen?', a: 'Nein. Sie beruht auf freiwilligen Selbstauskünften. Sie ergänzt technische Bestandsaufnahmen, weil sie auch private Konten und Geräte sowie die Gründe für die Wahl bestimmter Tools erfasst.' },
      ],
    },
  },

  'agent-config-scan': {
    en: {
      name: 'Agent Config Scan',
      title: 'Agent Config Scan – Check AI Coding Agent Configuration in Your Browser | CRRZ',
      description: 'Free static check of configuration files for Claude Code, Cursor, VS Code and other coding agents. Files stay in your browser. Find autorun commands, unknown MCP servers and broad permissions.',
      h1: 'See what your coding agent will run before you open the project.',
      lead: 'Drop in your project’s agent and editor configuration files. The check runs in your browser and your files never leave your device.',
      primary: 'Check files',
      sections: [
        { title: 'Why check configuration files', body: [
          'Coding agents and editors read configuration from a project when it opens. On 7 December 2026, the AI Hulud campaign used stolen GitHub tokens to add agent configuration files to other people’s repositories, causing a credential stealer to run when the project was opened.',
        ], link: { href: 'https://www.air.security/blog-posts/ai-hulud', label: 'Source: AIR Security, 10 December 2026' } },
        { title: 'What the check looks for', items: [
          'Commands that run automatically: editor tasks, agent hooks, package install scripts and dev container commands.',
          'Commands that download content and immediately execute it.',
          'Encoded or obfuscated strings and hidden Unicode characters.',
          'Unknown MCP servers, unencrypted connections and unpinned package versions.',
          'Broad permissions and secrets written directly into configuration.',
        ] },
        { title: 'Supported files', body: [
          '.vscode/tasks.json, .claude/settings.json, .cursor/*, .gemini/*, .codex/*, .mcp.json, package.json, .devcontainer/*, CLAUDE.md, AGENTS.md, GEMINI.md and GitHub Copilot instructions. You can drop in individual files or a whole project folder; only supported configuration files are read.',
        ] },
        { title: 'Limits and permitted use', body: [
          'Use this tool only for projects you own or are authorised to review. The check is read-only and static: it does not execute files or connect to MCP servers.',
          'A finding does not necessarily mean a file is malicious, and no findings do not prove that a project is safe. Review flagged entries before trusting the project.',
        ] },
        { title: 'Review across your team', body: [
          'CRRZ can review agent configuration across your repositories, verify the findings, prepare rules for using coding agents and set up checks for pull requests. We also test AI agents for prompt injection, data leakage and unauthorised actions.',
        ] },
      ],
      faq: [
        { q: 'Are my files uploaded anywhere?', a: 'No. The files are read and analysed locally in your browser. They are not uploaded, saved or sent to an AI model.' },
        { q: 'What should I do if I find something suspicious?', a: 'Do not open the project in a coding agent or run the flagged commands. If you suspect a compromise, isolate the affected device and follow an incident response procedure before changing or deleting files.' },
        { q: 'Why is a legitimate command flagged?', a: 'Many teams use hooks and install scripts for legitimate setup. The tool lists what runs automatically so you can confirm that each entry is expected.' },
        { q: 'Does this replace antivirus or a full code audit?', a: 'No. It is a quick check focused on agent and editor configuration.' },
      ],
    },
    sl: {
      name: 'Agent Config Scan',
      title: 'Agent Config Scan – pregled nastavitev kodirnih AI agentov v brskalniku | CRRZ',
      description: 'Brezplačen statični pregled nastavitvenih datotek za Claude Code, Cursor, VS Code in druge kodirne agente. Datoteke ostanejo v brskalniku. Poiščite samodejne ukaze, neznane MCP strežnike in preširoke pravice.',
      h1: 'Preverite, kaj bo vaš kodirni agent zagnal, še preden odprete projekt.',
      lead: 'Dodajte nastavitvene datoteke agentov in urejevalnika iz svojega projekta. Pregled poteka v brskalniku, datoteke ne zapustijo vaše naprave.',
      primary: 'Preglej datoteke',
      sections: [
        { title: 'Zakaj preveriti nastavitvene datoteke', body: [
          'Kodirni agenti in urejevalniki ob odprtju projekta preberejo njegove nastavitve. Kampanja AI Hulud je 7. 12. 2026 z ukradenimi žetoni GitHub v tuje repozitorije dodala nastavitvene datoteke agentov, ki so ob odprtju projekta zagnale kradljivca poverilnic.',
        ], link: { href: 'https://www.air.security/blog-posts/ai-hulud', label: 'Vir: AIR Security, 10. 12. 2026' } },
        { title: 'Kaj preverja pregled', items: [
          'Ukaze, ki se zaženejo samodejno: naloge urejevalnika, hooks agentov, namestitvene skripte paketov in ukaze razvojnih vsebnikov.',
          'Ukaze, ki prenesejo vsebino in jo takoj izvedejo.',
          'Kodirane ali zakrite nize in skrite znake Unicode.',
          'Neznane MCP strežnike, nešifrirane povezave in različice paketov, ki niso določene.',
          'Preširoke pravice in skrivnosti, zapisane neposredno v nastavitvah.',
        ] },
        { title: 'Podprte datoteke', body: [
          '.vscode/tasks.json, .claude/settings.json, .cursor/*, .gemini/*, .codex/*, .mcp.json, package.json, .devcontainer/*, CLAUDE.md, AGENTS.md, GEMINI.md in navodila za GitHub Copilot. Dodate lahko posamezne datoteke ali celotno mapo projekta; preberejo se samo podprte nastavitvene datoteke.',
        ] },
        { title: 'Omejitve in dovoljena uporaba', body: [
          'Orodje uporabljajte samo za projekte, ki so vaši ali za katere imate dovoljenje. Pregled datoteke samo prebere: ne izvaja jih in se ne povezuje z MCP strežniki.',
          'Ugotovitev ne pomeni nujno, da je datoteka zlonamerna, odsotnost ugotovitev pa ne dokazuje, da je projekt varen. Preden projektu zaupate, preglejte označene vnose.',
        ] },
        { title: 'Pregled za celotno ekipo', body: [
          'CRRZ lahko pregleda nastavitve agentov v vseh vaših repozitorijih, preveri ugotovitve, pripravi pravila za uporabo kodirnih agentov in nastavi preverjanje ob pull requestih. AI agente testiramo tudi na prompt injection, uhajanje podatkov in nepooblaščena dejanja.',
        ] },
      ],
      faq: [
        { q: 'Ali se moje datoteke kam naložijo?', a: 'Ne. Datoteke se preberejo in analizirajo lokalno v vašem brskalniku. Ne naložijo se nikamor, ne shranijo se in se ne pošljejo AI modelu.' },
        { q: 'Kaj naj naredim, če najdem kaj sumljivega?', a: 'Projekta ne odpirajte v kodirnem agentu in ne zaganjajte označenih ukazov. Če sumite na vdor, prizadeto napravo izolirajte in pred spreminjanjem ali brisanjem datotek sledite postopku za odziv na incident.' },
        { q: 'Zakaj je označen tudi legitimen ukaz?', a: 'Številne ekipe hooks in namestitvene skripte uporabljajo za običajno pripravo okolja. Orodje izpiše, kaj se zažene samodejno, da lahko preverite, ali je vsak vnos pričakovan.' },
        { q: 'Ali to nadomesti antivirusni program ali celovito revizijo kode?', a: 'Ne. Gre za hiter pregled, osredotočen na nastavitve agentov in urejevalnikov.' },
      ],
    },
    de: {
      name: 'Agent Config Scan',
      title: 'Agent Config Scan – Konfiguration von KI-Coding-Agenten im Browser prüfen | CRRZ',
      description: 'Kostenlose statische Prüfung von Konfigurationsdateien für Claude Code, Cursor, VS Code und andere Coding-Agenten. Dateien bleiben im Browser. Finden Sie automatische Befehle, unbekannte MCP-Server und zu weitreichende Berechtigungen.',
      h1: 'Sehen Sie, was Ihr Coding-Agent ausführt, bevor Sie das Projekt öffnen.',
      lead: 'Fügen Sie die Konfigurationsdateien Ihrer Agenten und Editoren hinzu. Die Prüfung läuft im Browser, Ihre Dateien verlassen Ihr Gerät nicht.',
      primary: 'Dateien prüfen',
      sections: [
        { title: 'Warum Konfigurationsdateien prüfen', body: [
          'Coding-Agenten und Editoren lesen beim Öffnen eines Projekts dessen Konfiguration. Am 7. Dezember 2026 fügte die Kampagne AI Hulud mit gestohlenen GitHub-Tokens Agentenkonfigurationen in fremde Repositories ein. Beim Öffnen des Projekts wurde dadurch Schadsoftware zum Diebstahl von Zugangsdaten ausgeführt.',
        ], link: { href: 'https://www.air.security/blog-posts/ai-hulud', label: 'Quelle: AIR Security, 10. Dezember 2026' } },
        { title: 'Was geprüft wird', items: [
          'Befehle, die automatisch ausgeführt werden: Editor-Aufgaben, Agenten-Hooks, Installationsskripte von Paketen und Befehle in Dev Containern.',
          'Befehle, die Inhalte herunterladen und sofort ausführen.',
          'Kodierte oder verschleierte Zeichenfolgen und versteckte Unicode-Zeichen.',
          'Unbekannte MCP-Server, unverschlüsselte Verbindungen und nicht festgelegte Paketversionen.',
          'Zu weitreichende Berechtigungen und direkt in der Konfiguration gespeicherte Geheimnisse.',
        ] },
        { title: 'Unterstützte Dateien', body: [
          '.vscode/tasks.json, .claude/settings.json, .cursor/*, .gemini/*, .codex/*, .mcp.json, package.json, .devcontainer/*, CLAUDE.md, AGENTS.md, GEMINI.md und Anweisungen für GitHub Copilot. Sie können einzelne Dateien oder einen ganzen Projektordner hinzufügen; gelesen werden nur unterstützte Konfigurationsdateien.',
        ] },
        { title: 'Grenzen und zulässige Nutzung', body: [
          'Verwenden Sie dieses Tool nur für Projekte, die Ihnen gehören oder für die Sie eine Berechtigung haben. Die Prüfung ist statisch und liest die Dateien nur: Sie führt keine Dateien aus und verbindet sich nicht mit MCP-Servern.',
          'Ein Befund bedeutet nicht zwangsläufig, dass eine Datei schädlich ist, und das Fehlen von Befunden beweist nicht, dass ein Projekt sicher ist. Prüfen Sie markierte Einträge, bevor Sie dem Projekt vertrauen.',
        ] },
        { title: 'Prüfung für Ihr gesamtes Team', body: [
          'CRRZ kann die Agentenkonfiguration in Ihren Repositories prüfen, die Befunde verifizieren, Regeln für Coding-Agenten erstellen und Prüfungen für Pull Requests einrichten. Außerdem testen wir KI-Agenten auf Prompt Injection, Datenabfluss und unbefugte Aktionen.',
        ] },
      ],
      faq: [
        { q: 'Werden meine Dateien hochgeladen?', a: 'Nein. Die Dateien werden lokal in Ihrem Browser gelesen und analysiert. Sie werden weder hochgeladen noch gespeichert und nicht an ein KI-Modell gesendet.' },
        { q: 'Was soll ich tun, wenn ich etwas Verdächtiges finde?', a: 'Öffnen Sie das Projekt nicht in einem Coding-Agenten und führen Sie die markierten Befehle nicht aus. Wenn Sie einen Angriff vermuten, isolieren Sie das betroffene Gerät und befolgen Sie einen Incident-Response-Prozess, bevor Sie Dateien ändern oder löschen.' },
        { q: 'Warum wird ein legitimer Befehl markiert?', a: 'Viele Teams nutzen Hooks und Installationsskripte für die reguläre Einrichtung. Das Tool listet auf, was automatisch ausgeführt wird, damit Sie jeden Eintrag überprüfen können.' },
        { q: 'Ersetzt dies einen Virenschutz oder ein vollständiges Code-Audit?', a: 'Nein. Es ist eine schnelle Prüfung mit Schwerpunkt auf der Konfiguration von Agenten und Editoren.' },
      ],
    },
  },
};
