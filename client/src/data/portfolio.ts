export interface LocalizedText {
  en: string;
  fr: string;
  de: string;
}

export interface LocalizedList {
  en: string[];
  fr: string[];
  de: string[];
}

export interface PortfolioProject {
  slug: string;
  name: string;
  logo: string;
  photo?: string;
  sector?: LocalizedText;
  summary?: LocalizedText;
  supplierCategories?: LocalizedList;
  challenge?: LocalizedText;
  approach?: LocalizedText;
  results?: LocalizedList;
  description?: LocalizedText;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "pur",
    name: "PUR",
    logo: "/logos/pur.svg",
    sector: {
      en: "Environmental & social impact consulting",
      fr: "Conseil en impact environnemental et social",
      de: "Beratung zu Umwelt- und Sozialauswirkungen",
    },
    summary: {
      en: "Independent HSSE auditor assessing supplier risk across Asia for a French luxury goods client (name confidential under NDA), through PUR's sustainability audit program.",
      fr: "Auditeur HSSE indépendant, évaluant le risque fournisseur en Asie pour un client français du secteur du luxe (nom confidentiel sous accord de confidentialité), dans le cadre du programme d'audit de durabilité de PUR.",
      de: "Unabhängiger HSSE-Auditor zur Bewertung von Lieferantenrisiken in Asien für einen französischen Luxuskunden (Name aufgrund einer Vertraulichkeitsvereinbarung nicht genannt) im Rahmen des Nachhaltigkeitsauditprogramms von PUR.",
    },
    supplierCategories: {
      en: [
        "Gemstone & diamond cutting",
        "Watch components",
        "Packaging",
        "Metal components",
        "Acrylic & plastics",
        "Glass",
        "Retail display & lighting equipment",
        "Material dyeing & coloring",
      ],
      fr: [
        "Taille de pierres précieuses et diamants",
        "Composants horlogers",
        "Emballages",
        "Composants métalliques",
        "Acrylique et plastiques",
        "Verre",
        "Éclairage et équipement de présentation retail",
        "Teinture et coloration de matériaux",
      ],
      de: [
        "Schleifen von Edelsteinen und Diamanten",
        "Uhrenkomponenten",
        "Verpackungen",
        "Metallkomponenten",
        "Acryl und Kunststoffe",
        "Glas",
        "Ladendisplays und Beleuchtungstechnik",
        "Färben und Kolorieren von Materialien",
      ],
    },
    challenge: {
      en: "A French luxury goods brand, working through PUR's sustainability audit program, needed independent, on-the-ground auditors able to assess Health & Safety, Social, and Environmental (HSSE) risk at its supplier factories across Asia, combining a rigorous, standardized methodology with the cultural and operational fluency to work directly with local factory management.",
      fr: "Une marque de luxe française, opérant via le programme d'audit de durabilité de PUR, avait besoin d'auditeurs indépendants de terrain, capables d'évaluer les risques Santé & Sécurité, Sociaux et Environnementaux (HSSE) dans les usines de ses fournisseurs à travers l'Asie, en combinant une méthodologie rigoureuse et standardisée avec la maîtrise culturelle et opérationnelle nécessaire pour travailler directement avec les directions d'usine locales.",
      de: "Eine französische Luxusmarke benötigte im Rahmen des Nachhaltigkeitsauditprogramms von PUR unabhängige Auditoren vor Ort. Diese sollten Gesundheits-, Sicherheits-, Sozial- und Umweltrisiken (HSSE) in Lieferantenwerken in ganz Asien bewerten und dabei eine rigorose, standardisierte Methodik mit dem kulturellen und operativen Verständnis für die direkte Zusammenarbeit mit lokalen Werksleitungen verbinden.",
    },
    approach: {
      en: "Acted as an independent HSSE auditor within PUR's program, running full-day, on-site audits of the client's suppliers: comprehensive factory walkthroughs covering safety, chemical handling and environmental processes, cross-checked against employee interviews and documentation review (contracts, payslips, licenses, risk assessments). Each audit was scored across Governance, Health & Safety, Social, and Environmental criteria, with findings and corrective action plans reported back to PUR and tracked through follow-up.",
      fr: "Intervention en tant qu'auditeur HSSE indépendant dans le cadre du programme de PUR, réalisant des audits sur site d'une journée complète auprès des fournisseurs du client : visites approfondies des usines couvrant la sécurité, la gestion des produits chimiques et les processus environnementaux, recoupées avec des entretiens salariés et une revue documentaire (contrats, fiches de paie, licences, évaluations des risques). Chaque audit était noté selon les critères Gouvernance, Santé & Sécurité, Social et Environnement, avec des constats et plans d'action correctifs transmis à PUR et suivis dans le temps.",
      de: "Als unabhängiger HSSE-Auditor im PUR-Programm wurden ganztägige Audits bei den Lieferanten des Kunden durchgeführt. Umfassende Werksbegehungen zu Sicherheit, Chemikalienhandhabung und Umweltprozessen wurden mit Mitarbeiterinterviews und Dokumentenprüfungen (Verträge, Lohnabrechnungen, Genehmigungen, Risikobewertungen) abgeglichen. Jedes Audit wurde nach den Kriterien Governance, Gesundheit & Sicherheit, Soziales und Umwelt bewertet. Feststellungen und Korrekturmaßnahmenpläne wurden an PUR berichtet und nachverfolgt.",
    },
    results: {
      en: [
        "Delivered consistent, audit-grade HSSE assessments aligned with PUR's methodology",
        "Surfaced supplier risks early, before they reached shipments or the wider supply chain",
        "Supported PUR's supplier accountability process with clear, actionable reporting",
      ],
      fr: [
        "Livraison d'évaluations HSSE rigoureuses et cohérentes, alignées avec la méthodologie de PUR",
        "Détection précoce des risques fournisseurs, avant qu'ils n'affectent les expéditions ou l'ensemble de la chaîne d'approvisionnement",
        "Accompagnement du processus de responsabilisation des fournisseurs de PUR grâce à des rapports clairs et exploitables",
      ],
      de: [
        "Konsistente, auditfähige HSSE-Bewertungen gemäß der PUR-Methodik",
        "Frühzeitige Erkennung von Lieferantenrisiken, bevor sie Lieferungen oder die weitere Lieferkette beeinträchtigten",
        "Unterstützung des PUR-Prozesses zur Lieferantenverantwortung durch klare, umsetzbare Berichte",
      ],
    },
  },
  {
    slug: "ba-sh",
    name: "ba&sh",
    logo: "/logos/ba-sh.png",
    sector: { en: "Fashion & accessories", fr: "Mode et accessoires", de: "Mode & Accessoires" },
    summary: {
      en: "Independent SSCA auditor for ba&sh's supply chain, assessing supplier sustainability and social compliance in Asia.",
      fr: "Auditeur SSCA indépendant pour la chaîne d'approvisionnement de ba&sh, évaluant la durabilité et la conformité sociale des fournisseurs en Asie.",
      de: "Unabhängiger SSCA-Auditor für die Lieferkette von ba&sh zur Bewertung der Nachhaltigkeit und Sozialkonformität von Lieferanten in Asien.",
    },
    supplierCategories: {
      en: ["Jewelry & metal accessories manufacturing"],
      fr: ["Fabrication de bijoux et accessoires métalliques"],
      de: ["Herstellung von Schmuck und Metallaccessoires"],
    },
    challenge: {
      en: "ba&sh needed an independent, standardized assessment of its suppliers' ethical, social, and environmental practices, going beyond a simple checklist to understand where real risk sat and how much room for improvement each supplier had.",
      fr: "ba&sh avait besoin d'une évaluation indépendante et standardisée des pratiques éthiques, sociales et environnementales de ses fournisseurs, allant au-delà d'une simple check-list pour comprendre où se situait le risque réel et la marge de progrès de chaque fournisseur.",
      de: "ba&sh benötigte eine unabhängige, standardisierte Bewertung der ethischen, sozialen und ökologischen Praktiken seiner Lieferanten. Die Prüfung sollte über eine einfache Checkliste hinausgehen, tatsächliche Risiken sichtbar machen und das Verbesserungspotenzial jedes Lieferanten bestimmen.",
    },
    approach: {
      en: "Conducted on-site audits using Pur Projet's Sustainable Supply Chain Audit (SSCA)® methodology, combining factory walkthroughs, structured interviews with management and employees, and documentation review. Each supplier was scored across three pillars (Governance & Ethics, People, and Ecosystems), benchmarked against international standards including ILO conventions and SA8000.",
      fr: "Réalisation d'audits sur site selon la méthodologie Sustainable Supply Chain Audit (SSCA)® de Pur Projet, combinant visites d'usine, entretiens structurés avec la direction et les employés, et revue documentaire. Chaque fournisseur était noté selon trois piliers (Gouvernance & Éthique, Social, Écosystèmes), en référence aux standards internationaux dont les conventions de l'OIT et la norme SA8000.",
      de: "Durchführung von Vor-Ort-Audits nach der Sustainable Supply Chain Audit (SSCA)®-Methodik von Pur Projet. Kombiniert wurden Werksbegehungen, strukturierte Interviews mit Management und Mitarbeitern sowie Dokumentenprüfungen. Jeder Lieferant wurde anhand der drei Säulen Governance & Ethik, Menschen und Ökosysteme bewertet und mit internationalen Standards wie den ILO-Konventionen und SA8000 verglichen.",
    },
    results: {
      en: [
        "Delivered clear, benchmarked visibility into supplier practices across governance, labor, and environmental dimensions",
        "Identified concrete, prioritized corrective actions for each supplier",
        "Gave ba&sh a structured basis for tracking supplier improvement over time",
      ],
      fr: [
        "Apport d'une visibilité claire et objectivée sur les pratiques fournisseurs en matière de gouvernance, social et environnement",
        "Identification d'actions correctives concrètes et priorisées pour chaque fournisseur",
        "Mise en place d'une base structurée permettant à ba&sh de suivre l'amélioration des fournisseurs dans le temps",
      ],
      de: [
        "Klare, vergleichbare Transparenz über Lieferantenpraktiken in Governance, Arbeitsbedingungen und Umwelt",
        "Konkrete und priorisierte Korrekturmaßnahmen für jeden Lieferanten",
        "Strukturierte Grundlage für ba&sh zur langfristigen Nachverfolgung von Lieferantenverbesserungen",
      ],
    },
  },
  {
    slug: "cobra-advanced-composites",
    name: "Cobra Advanced Composites",
    logo: "/logos/cobra-advanced-composites.png",
    sector: {
      en: "Premium automotive & motorcycle composites — paint process improvement study",
      fr: "Composites automobiles et motos haut de gamme – étude d’amélioration du processus de peinture",
      de: "Premium-Automobil- und Motorradverbundwerkstoffe – Studie zur Verbesserung des Lackierprozesses",
    },
    summary: {
      en: "A process improvement study for Cobra Advanced Composites in Thailand, focusing on the painting of premium composite components for the automotive and motorcycle industries.",
      fr: "Étude d’amélioration du processus de peinture de pièces composites haut de gamme pour les secteurs automobile et moto, réalisée pour Cobra Advanced Composites en Thaïlande.",
      de: "Studie zur Verbesserung des Lackierprozesses hochwertiger Verbundbauteile für die Automobil- und Motorradindustrie bei Cobra Advanced Composites in Thailand.",
    },
    challenge: {
      en: "Cobra Advanced Composites manufactures lightweight carbon-fibre components for premium cars and motorcycles, including exterior and interior parts with demanding surface-finish requirements. The challenge was to assess opportunities to improve the painting process while preserving the visual quality and repeatability expected in this market.",
      fr: "Cobra Advanced Composites fabrique des composants légers en fibre de carbone pour les voitures et motos haut de gamme, notamment des pièces intérieures et extérieures soumises à des exigences élevées de finition. L’enjeu était d’étudier les possibilités d’amélioration du processus de peinture tout en préservant la qualité visuelle et la répétabilité attendues sur ce marché.",
      de: "Cobra Advanced Composites fertigt leichte Carbonfaserbauteile für hochwertige Automobile und Motorräder, darunter Innen- und Außenbauteile mit hohen Anforderungen an die Oberflächenqualität. Ziel war es, Verbesserungspotenziale im Lackierprozess zu untersuchen, ohne die erwartete optische Qualität und Wiederholbarkeit zu beeinträchtigen.",
    },
    approach: {
      en: "The assignment consisted of studying the existing paint process and assessing potential improvements. In this type of production, surface preparation, process consistency and finish quality are closely linked to rework and manufacturing efficiency. The study was intended to provide a technical basis for evaluating improvement options and planning subsequent implementation.",
      fr: "La mission consistait à étudier le processus de peinture existant et à examiner les pistes d’amélioration. Dans ce type de production, la préparation des surfaces, la régularité du procédé et la qualité de finition sont étroitement liées aux retouches et à l’efficacité industrielle. L’étude visait à fournir une base technique pour évaluer les options d’amélioration et préparer leur éventuelle mise en œuvre.",
      de: "Der Auftrag bestand darin, den bestehenden Lackierprozess zu untersuchen und mögliche Verbesserungen zu bewerten. Bei dieser Art der Fertigung stehen Oberflächenvorbereitung, Prozesskonstanz und Finishqualität in engem Zusammenhang mit Nacharbeit und Fertigungseffizienz. Die Studie sollte eine technische Grundlage zur Bewertung der Verbesserungsmöglichkeiten und zur Planung einer möglichen späteren Umsetzung liefern.",
    },
    results: {
      en: ["Completion of the paint process improvement study", "Technical basis for evaluating opportunities to improve process repeatability, surface quality and manufacturing efficiency", "Implementation was not part of the assignment; subsequent operational results were not verified"],
      fr: ["Réalisation de l’étude d’amélioration du processus de peinture", "Base technique pour évaluer les pistes d’amélioration de la répétabilité du procédé, de la qualité de finition et de l’efficacité industrielle", "La mise en œuvre ne faisait pas partie de la mission ; les résultats opérationnels ultérieurs n’ont pas été vérifiés"],
      de: ["Abschluss der Studie zur Verbesserung des Lackierprozesses", "Technische Grundlage zur Bewertung von Verbesserungsmöglichkeiten bei Prozesswiederholbarkeit, Oberflächenqualität und Fertigungseffizienz", "Die Umsetzung war nicht Bestandteil des Auftrags; spätere operative Ergebnisse wurden nicht überprüft"],
    },
  },
  {
    slug: "driessen",
    name: "Driessen",
    logo: "/logos/driessen.png",
    photo: "/images/kanban-fai-reconstruction.webp",
    sector: {
      en: "Aerospace manufacturing — Lean & continuous improvement",
      fr: "Industrie aéronautique — Lean et amélioration continue",
      de: "Luftfahrtfertigung - Lean & kontinuierliche Verbesserung",
    },
    summary: {
      en: "Lean transformation of Driessen's Front End Engineering section, moving from a full process audit to a visual Kanban system that keeps 200+ simultaneous projects on track.",
      fr: "Transformation Lean de la section Front End Engineering de Driessen, passant d'un audit de processus complet à un système Kanban visuel permettant de piloter plus de 200 projets simultanés.",
      de: "Lean-Transformation des Front-End-Engineering-Bereichs von Driessen - vom vollständigen Prozessaudit bis zu einem visuellen Kanban-System zur Steuerung von mehr als 200 parallelen Projekten.",
    },
    challenge: {
      en: "Driessen's Front End Engineering (FEE) section — around 80 engineers, technicians, and project leaders handling pricing, prototyping, validation, and the transfer of new parts to mass production — was running more than 200 projects at once. The team needed a clearer workflow, and a way to keep the new way of working alive day-to-day rather than have it fade once the consultant left.",
      fr: "La section Front End Engineering (FEE) de Driessen, environ 80 ingénieurs, techniciens et chefs de projet en charge du chiffrage, du prototypage, de la validation et du transfert des nouvelles pièces vers la production de série, gérait plus de 200 projets en simultané. L'équipe avait besoin d'un flux de travail plus clair, et d'un moyen de faire vivre la nouvelle organisation au quotidien plutôt que de la voir s'estomper une fois le consultant parti.",
      de: "Der Front-End-Engineering-Bereich (FEE) von Driessen mit rund 80 Ingenieuren, Technikern und Projektleitern für Kalkulation, Prototypenbau, Validierung und die Überführung neuer Teile in die Serienproduktion betreute gleichzeitig mehr als 200 Projekte. Das Team benötigte einen klareren Arbeitsablauf und eine Lösung, mit der die neue Arbeitsweise im Alltag dauerhaft bestehen konnte.",
    },
    approach: {
      en: "Audited the FEE section using Value Stream Mapping (VSM), which led to a redesigned workflow and a simpler, more user-friendly documentation system. Because a new system only sticks if people can see it working, a visual management tool was added on top: a physical Kanban board giving the whole team a clear, shared view of project status, workload, and bottlenecks at a glance.",
      fr: "Audit de la section FEE à l'aide d'un VSM (Value Stream Mapping), débouchant sur un nouveau flux de travail et un système documentaire plus simple et plus ergonomique. Un nouveau système ne tient dans la durée que si les équipes en voient concrètement les effets : un outil de management visuel a donc été ajouté, sous la forme d'un tableau Kanban physique donnant à toute l'équipe une vision claire et partagée de l'état des projets, de la charge de travail et des points de blocage.",
      de: "Der FEE-Bereich wurde mithilfe von Value Stream Mapping (VSM) auditiert. Daraus entstanden ein neu gestalteter Arbeitsablauf und ein einfacheres, benutzerfreundlicheres Dokumentationssystem. Damit die neue Arbeitsweise dauerhaft sichtbar und wirksam blieb, wurde zusätzlich ein visuelles Managementinstrument eingeführt: ein physisches Kanban-Board, das dem gesamten Team auf einen Blick einen gemeinsamen Überblick über Projektstatus, Auslastung und Engpässe bot.",
    },
    results: {
      en: [
        "Shorter project lead times and better-balanced workload across engineers and technicians",
        "Faster, more structured problem-solving",
        "Manufacturing and quality requirements standardized and systematically carried through to production",
        "Better PPAP coordination with internal processes",
        "SPC and QA records standardized and consistently completed on the production floor",
        "Higher production yield, shorter changeover times, and a more proactive mindset among operators",
      ],
      fr: [
        "Réduction des délais projets et meilleur équilibrage de la charge entre ingénieurs et techniciens",
        "Résolution de problèmes plus rapide et plus structurée",
        "Exigences qualité et production standardisées et systématiquement transmises à la production",
        "Meilleure coordination PPAP avec les processus internes",
        "Enregistrements SPC et QA standardisés et systématiquement complétés en production",
        "Rendement de production en hausse, temps de changement de série réduits, et posture plus proactive des opérateurs",
      ],
      de: [
        "Kürzere Projektdurchlaufzeiten und ausgewogenere Arbeitslast für Ingenieure und Techniker",
        "Schnellere und strukturiertere Problemlösung",
        "Standardisierte Fertigungs- und Qualitätsanforderungen mit konsequenter Überführung in die Produktion",
        "Bessere PPAP-Koordination mit internen Prozessen",
        "Standardisierte und vollständig geführte SPC- und QA-Aufzeichnungen in der Fertigung",
        "Höhere Produktionsausbeute, kürzere Umrüstzeiten und proaktiveres Handeln der Bediener",
      ],
    },
  },
  {
    "slug": "ista",
    "name": "ISTA",
    "logo": "/logos/ista.png",
    "sector": {
      "en": "Smart metering & connected devices — regional engineering and supplier quality",
      "fr": "Comptage intelligent et objets connectés – ingénierie régionale et qualité fournisseurs",
      "de": "Intelligente Messtechnik und vernetzte Geräte – regionales Engineering und Lieferantenqualität"
    },
    "summary": {
      "en": "Eight years leading ista’s Engineering & Quality organisation in Asia (2018–2026), based in Bangkok. Regional technical and quality support for smart metering, smart-home and IoT products within a group serving over 13 million homes worldwide during this period.",
      "fr": "Huit années à la direction de l’ingénierie et de la qualité d’ista en Asie (2018–2026), depuis Bangkok. Accompagnement technique et qualité régional pour les produits de comptage intelligent, de smart home et d’IoT, au sein d’un groupe desservant plus de 13 millions de logements dans le monde pendant cette période.",
      "de": "Acht Jahre Leitung der Engineering- und Qualitätsorganisation von ista in Asien (2018–2026), mit Sitz in Bangkok. Regionale technische und qualitätsbezogene Unterstützung für intelligente Messtechnik, Smart-Home- und IoT-Produkte innerhalb einer Unternehmensgruppe, die in diesem Zeitraum weltweit mehr als 13 Millionen Wohnungen versorgte."
    },
    "challenge": {
      "en": "As a European metering business working with manufacturing partners in Asia, ista needed close coordination between European engineering stakeholders and local suppliers. The challenge was to support new products and manufacturing processes while maintaining quality and delivery performance across multiple suppliers, technologies and cultures.",
      "fr": "Entreprise européenne de comptage travaillant avec des partenaires industriels en Asie, ista avait besoin d’une coordination étroite entre les équipes d’ingénierie européennes et les fournisseurs locaux. Le défi consistait à accompagner les nouveaux produits et procédés tout en maîtrisant la qualité et les performances de livraison, à travers plusieurs fournisseurs, technologies et cultures.",
      "de": "Als europäisches Unternehmen für Messtechnik mit Fertigungspartnern in Asien benötigte ista eine enge Koordination zwischen europäischen Engineering-Teams und lokalen Lieferanten. Die Herausforderung bestand darin, neue Produkte und Fertigungsprozesse zu begleiten und gleichzeitig Qualität und Lieferleistung über verschiedene Lieferanten, Technologien und Kulturen hinweg zu sichern."
    },
    "approach": {
      "en": "As Director of Engineering & Quality Asia, led the regional team and Bangkok branch, combining local operational management with engineering and quality oversight. Coordinated a network of industrial partners in Thailand, Malaysia and China, including printed circuit board (PCB) manufacturers, electronics manufacturing services (EMS) providers for PCB assembly (PCBA), plastic injection moulding suppliers and electrical wiring harness manufacturers. Oversaw new product and process introduction, production transfers, process validation and supplier performance. Supported cross-cultural team development. Local branch responsibilities also included HR, administration, IT and accounting coordination.",
      "fr": "En tant que Director of Engineering & Quality Asia, direction de l’équipe régionale et du bureau de Bangkok, en associant management opérationnel local et pilotage technique. Coordination d’un réseau de partenaires industriels en Thaïlande, Malaisie et Chine : fabricants de circuits imprimés (PCB), prestataires de fabrication électronique (EMS) pour l’assemblage de cartes (PCBA), fournisseurs de pièces plastiques injectées et fabricants de faisceaux électriques. Pilotage de l’introduction de nouveaux produits et procédés, des transferts industriels, de la validation des processus et de la performance des fournisseurs. Développement des équipes multiculturelles. Les responsabilités de direction locale comprenaient également les RH, l’administration, l’IT et la coordination comptable.",
      "de": "Als Director of Engineering & Quality Asia Leitung des regionalen Teams und der Niederlassung Bangkok, mit Verbindung von lokalem operativem Management und technischer Qualitätsverantwortung. Koordination eines Netzwerks von Industriepartnern in Thailand, Malaysia und China: Leiterplattenhersteller (PCB), Elektronikfertigungsdienstleister (EMS) für die Leiterplattenbestückung (PCBA), Lieferanten für Kunststoffspritzgussteile und Hersteller von Kabelbäumen. Steuerung der Einführung neuer Produkte und Prozesse, Fertigungsverlagerungen, Prozessvalidierung und Lieferantenleistung. Förderung interkultureller Teamentwicklung. Die lokale Niederlassungsleitung umfasste außerdem Personalwesen, Verwaltung, IT und Koordination der Buchhaltung."
    },
    "results": {
      "en": [
        "Reduced annual quality and production incidents from 200 to fewer than 80 (more than 60% reduction over eight years)",
        "Approximately tripled supplier autonomy over eight years",
        "Reduced delivery delays to about one-third of their initial level",
        "Reduced average incident resolution time from 21 days to around 15 days (approximately 29%)",
        "Provided a local engineering and quality interface between European teams and Asian manufacturing partners",
        "Supported industrialization and introduction of new connected-device products and manufacturing processes",
        "Coordinated regional supplier quality, delivery performance and technical development",
        "Led a cross-cultural regional organisation combining technical, people and operational responsibilities"
      ],
      "fr": [
        "Réduction des incidents qualité et production de 200 à moins de 80 par an (plus de 60 % en huit ans)",
        "Autonomie des fournisseurs multipliée par environ trois en huit ans",
        "Nombre de retards de livraison divisé par trois environ",
        "Réduction du délai moyen de résolution des incidents de 21 jours à environ 15 jours (près de 29 %)",
        "Relais technique et qualité local entre les équipes européennes et les partenaires de fabrication asiatiques",
        "Accompagnement de l’industrialisation et de l’introduction de nouveaux produits connectés et procédés de fabrication",
        "Coordination régionale de la qualité fournisseurs, des performances de livraison et du développement technique",
        "Direction d’une organisation régionale multiculturelle intégrant responsabilités techniques, humaines et opérationnelles"
      ],
      "de": [
        "Senkung der jährlichen Qualitäts- und Produktionsvorfälle von 200 auf unter 80 (mehr als 60 % in acht Jahren)",
        "Lieferantenautonomie innerhalb von acht Jahren etwa verdreifacht",
        "Anzahl der Lieferverzögerungen auf etwa ein Drittel reduziert",
        "Durchschnittliche Dauer der Vorfallbehebung von 21 auf rund 15 Tage verkürzt (etwa 29 %)",
        "Lokale Schnittstelle für Engineering und Qualität zwischen europäischen Teams und asiatischen Fertigungspartnern",
        "Begleitung der Industrialisierung und Einführung neuer vernetzter Produkte und Fertigungsprozesse",
        "Regionale Koordination von Lieferantenqualität, Lieferleistung und technischer Entwicklung",
        "Leitung einer interkulturellen regionalen Organisation mit technischen, personellen und operativen Verantwortlichkeiten"
      ]
    }
  },
  {
    slug: "datamars",
    name: "Datamars",
    logo: "/logos/datamars.png",
    sector: {
      en: "RFID electronics manufacturing — industrial scale-up, automation and process control",
      fr: "Fabrication électronique RFID – montée en capacité, automatisation et maîtrise des procédés",
      de: "RFID-Elektronikfertigung – Kapazitätsausbau, Automatisierung und Prozessbeherrschung",
    },
    summary: {
      en: "Industrial transformation of Datamars’ RFID manufacturing operation in Thailand during 2010–2014, with engineering leadership across a growing site of approximately 600 people. The programme combined precision automation, digital process monitoring, quality systems and the development of engineering and production skills.",
      fr: "Transformation industrielle de l’activité de fabrication RFID de Datamars en Thaïlande entre 2010 et 2014, avec le pilotage de l’ingénierie d’un site en croissance d’environ 600 personnes. Le programme associait automatisation de précision, suivi numérique des procédés, systèmes qualité et développement des compétences techniques et de production.",
      de: "Industrielle Transformation der RFID-Fertigung von Datamars in Thailand zwischen 2010 und 2014, mit Verantwortung für das Engineering eines wachsenden Standorts mit rund 600 Beschäftigten. Das Programm verband Präzisionsautomatisierung, digitale Prozessüberwachung, Qualitätssysteme und die Weiterentwicklung technischer und produktionsbezogener Kompetenzen.",
    },
    challenge: {
      en: "The factory was expanding rapidly from a relatively small operation with limited automation and process monitoring. Scaling production while maintaining and improving quality required more repeatable processes, stronger control of manufacturing parameters and greater technical capability. A particularly demanding product was a rice-grain-sized RFID transponder, with miniature electronics sealed inside a glass capsule. Operations such as dispensing minute quantities of silicone into glass microtubes required a level of precision and consistency that manual work could not reliably achieve.",
      fr: "L’usine se développait rapidement à partir d’une structure encore relativement petite, peu automatisée et disposant d’un suivi limité des procédés. La montée en capacité, tout en améliorant la qualité, nécessitait des procédés plus répétables, une maîtrise renforcée des paramètres de fabrication et une montée en compétences. Un produit particulièrement exigeant était le transpondeur RFID de la taille d’un grain de riz, dont l’électronique miniature était encapsulée dans une capsule de verre. Des opérations comme le microdosage de silicone dans les microtubes en verre nécessitaient une précision et une régularité difficiles à atteindre manuellement.",
      de: "Das Werk wuchs schnell aus einem vergleichsweise kleinen Betrieb mit begrenzter Automatisierung und Prozessüberwachung heraus. Der Kapazitätsausbau bei gleichzeitiger Verbesserung der Qualität erforderte wiederholbare Prozesse, eine bessere Beherrschung der Fertigungsparameter und den Ausbau technischer Kompetenzen. Besonders anspruchsvoll war ein reiskorngroßer RFID-Transponder mit miniaturisierter Elektronik in einer Glaskapsel. Arbeitsgänge wie die Mikrodosierung von Silikon in Glasröhrchen erforderten eine Präzision und Konstanz, die manuell nicht zuverlässig erreichbar war.",
    },
    approach: {
      en: "Led the engineering department of approximately 25 engineers, responsible for manufacturing and process engineering, automation, industrial performance, maintenance and new product introduction. Developed and industrialized automated processes for precision operations, including silicone micro-dispensing. The wider transformation integrated approximately 120 production workstations into real-time statistical process control (SPC) and overall equipment effectiveness (OEE) monitoring, making process and performance data available for improvement. Reinforced industrial KPIs, PPAP, continuous improvement practices and technical skills development to support sustainable scale-up.",
      fr: "Pilotage d’un département d’ingénierie d’environ 25 ingénieurs, couvrant l’ingénierie des procédés et de production, l’automatisation, la performance industrielle, la maintenance et l’introduction de nouveaux produits. Développement et industrialisation de procédés automatisés pour les opérations de précision, dont le microdosage de silicone. Dans le cadre de la transformation, environ 120 postes de production ont été intégrés à un suivi en temps réel de la maîtrise statistique des procédés (SPC) et du taux de rendement synthétique (TRS/OEE), afin d’exploiter les données de fabrication et de performance. Renforcement des indicateurs industriels, du PPAP, des pratiques d’amélioration continue et des compétences techniques pour accompagner durablement la croissance.",
      de: "Leitung eines Engineering-Bereichs mit rund 25 Ingenieuren, verantwortlich für Fertigungs- und Verfahrenstechnik, Automatisierung, industrielle Leistung, Instandhaltung und die Einführung neuer Produkte. Entwicklung und Industrialisierung automatisierter Präzisionsprozesse, darunter die Silikon-Mikrodosierung. Im Rahmen der Transformation wurden rund 120 Fertigungsarbeitsplätze in eine Echtzeitüberwachung der statistischen Prozessregelung (SPC) und der Gesamtanlageneffektivität (OEE) integriert. Industrielle Kennzahlen, PPAP, kontinuierliche Verbesserung und technische Kompetenzen wurden ausgebaut, um nachhaltiges Wachstum zu unterstützen.",
    },
    results: {
      en: [
        "Supported the expansion of the Thai manufacturing site as its workforce approximately doubled to around 600 people",
        "Built and led an engineering department of approximately 25 engineers covering process development, automation and industrial performance",
        "Integrated approximately 120 production workstations into real-time SPC and OEE monitoring",
        "Automated precision manufacturing operations that were difficult to perform consistently by hand, including silicone micro-dispensing for glass-encapsulated RFID transponders",
        "Strengthened process control, quality systems, PPAP and continuous improvement capabilities",
      ],
      fr: [
        "Accompagnement de la montée en capacité du site thaïlandais, dont les effectifs ont approximativement doublé pour atteindre environ 600 personnes",
        "Structuration et pilotage d’un département d’ingénierie d’environ 25 ingénieurs couvrant les procédés, l’automatisation et la performance industrielle",
        "Intégration d’environ 120 postes de production dans un suivi SPC et TRS/OEE en temps réel",
        "Automatisation d’opérations de précision difficiles à réaliser de façon répétable manuellement, dont le microdosage de silicone pour les transpondeurs RFID encapsulés dans du verre",
        "Renforcement de la maîtrise des procédés, des systèmes qualité, du PPAP et des capacités d’amélioration continue",
      ],
      de: [
        "Unterstützung des Kapazitätsausbaus am thailändischen Fertigungsstandort, dessen Belegschaft sich auf rund 600 Personen etwa verdoppelte",
        "Aufbau und Leitung eines Engineering-Bereichs mit rund 25 Ingenieuren für Prozessentwicklung, Automatisierung und industrielle Leistung",
        "Integration von rund 120 Fertigungsarbeitsplätzen in die Echtzeitüberwachung von SPC und OEE",
        "Automatisierung von Präzisionsarbeitsgängen, die manuell schwer reproduzierbar waren, darunter die Silikon-Mikrodosierung für RFID-Transponder in Glaskapseln",
        "Stärkung der Prozessbeherrschung, Qualitätssysteme, PPAP und Kompetenzen zur kontinuierlichen Verbesserung",
      ],
    },
  },
  {
    slug: "b-braun",
    name: "B.Braun",
    logo: "/logos/b-braun.png",
    sector: {
      en: "Medical devices — industrial transfer & quality management",
      fr: "Dispositifs médicaux – transfert industriel et management de la qualité",
      de: "Medizintechnik – Industrieverlagerung und Qualitätsmanagement"
    },
    summary: {
      en: "Greenfield production start-up for Suturex & Renodex in Thailand (2008–2010), now part of the B. Braun Group. Industrial transfer of surgical needle manufacturing from France, with quality preservation as the central objective.",
      fr: "Démarrage d'un site de production de Suturex & Renodex en Thaïlande (2008–2010), aujourd'hui intégré au groupe B. Braun. Transfert industriel de la fabrication d'aiguilles chirurgicales depuis la France, avec comme objectif central le maintien de la qualité.",
      de: "Aufbau eines neuen Produktionsstandorts für Suturex & Renodex in Thailand (2008–2010), heute Teil der B. Braun-Gruppe. Verlagerung der Fertigung chirurgischer Nahtnadeln aus Frankreich mit dem zentralen Ziel, die Qualität zu erhalten."
    },
    challenge: {
      en: "The Thai production site started with an empty factory and three technicians. As Quality & Technical Manager, the primary responsibility was to ensure that the transfer of manufacturing know-how and the subsequent production ramp-up did not compromise the quality achieved at the French plant in Sarlat. Needle tip sharpening and cleaning were the most demanding quality challenges.",
      fr: "Le site thaïlandais partait d'une usine vide et d'une équipe de trois techniciens. En tant que Quality & Technical Manager, la mission principale était de garantir que le transfert du savoir-faire industriel et la montée en cadence ne dégradent pas la qualité obtenue dans l'usine française de Sarlat. L'affûtage des pointes d'aiguilles et leur lavage constituaient les principaux défis qualité.",
      de: "Der thailändische Standort begann mit einer leeren Fabrik und drei Technikern. Als Quality & Technical Manager bestand die Hauptaufgabe darin, beim Transfer des Fertigungs-Know-hows und beim anschließenden Produktionshochlauf das Qualitätsniveau des französischen Werks in Sarlat zu sichern. Das Schleifen der Nadelspitzen und die Reinigung stellten die größten Qualitätsherausforderungen dar."
    },
    approach: {
      en: "Supported equipment procurement, the transfer and installation of machinery from France, recruitment of the first production operators, and hands-on training of local teams. Particular attention was paid to quality-critical processes. A new 13-stage cleaning system was developed with a Chinese equipment supplier, integrating water purification, deionized water, sensors and regular process measurements.",
      fr: "Accompagnement de l'achat des équipements, du transfert et de l'installation de machines depuis la France, du recrutement des premiers opérateurs de production et de la formation pratique des équipes locales. Une attention particulière a été portée aux procédés critiques pour la qualité. Un nouveau système de lavage en 13 étapes a été développé avec un fournisseur d'équipements chinois, intégrant purification de l'eau, eau déionisée, capteurs et mesures régulières du procédé.",
      de: "Unterstützung bei der Beschaffung der Ausrüstung, Verlagerung und Installation von Maschinen aus Frankreich, Einstellung der ersten Produktionsmitarbeiter und praxisnahen Schulung der lokalen Teams. Besonderes Augenmerk lag auf qualitätskritischen Prozessen. Gemeinsam mit einem chinesischen Anlagenlieferanten wurde ein neues 13-stufiges Reinigungssystem mit Wasseraufbereitung, deionisiertem Wasser, Sensoren und regelmäßigen Prozessmessungen entwickelt."
    },
    results: {
      en: [
        "Manufacturing equipment and process know-how transferred from France to Thailand",
        "Local production team established and trained to support the ramp-up",
        "Quality-critical needle sharpening and cleaning addressed during the industrial transfer",
        "New cleaning system achieved better cleaning quality than the Swiss equipment used at the French plant"
      ],
      fr: [
        "Transfert d'équipements de fabrication et de savoir-faire industriel de la France vers la Thaïlande",
        "Constitution et formation de l'équipe locale de production pour accompagner la montée en cadence",
        "Prise en compte des procédés critiques d'affûtage et de lavage dès le transfert industriel",
        "Nouveau système de lavage offrant une qualité de nettoyage supérieure à celle des équipements suisses utilisés dans l'usine française"
      ],
      de: [
        "Transfer von Fertigungsanlagen und Prozess-Know-how von Frankreich nach Thailand",
        "Aufbau und Schulung des lokalen Produktionsteams für den Produktionshochlauf",
        "Berücksichtigung der qualitätskritischen Schleif- und Reinigungsprozesse während des Transfers",
        "Neues Reinigungssystem mit höherer Reinigungsqualität als die im französischen Werk eingesetzten Schweizer Anlagen"
      ]
    }
  },
  {
    slug: "renault-nissan",
    name: "Renault Nissan",
    logo: "/logos/renault-nissan.png",
    sector: {
      en: "Automotive manufacturing — chassis assembly line engineering",
      fr: "Industrie automobile – conception de ligne d’assemblage de trains roulants",
      de: "Automobilfertigung – Engineering einer Fahrwerksmontagelinie",
    },
    summary: {
      en: "Engineering development of a chassis and axle assembly line for Renault’s affordable vehicle programme in India (2007–2008), drawing on the manufacturing experience of an existing Romanian plant.",
      fr: "Conception industrielle d’une ligne d’assemblage de trains roulants pour le programme de véhicules abordables Renault en Inde (2007–2008), en s’appuyant sur l’expérience de production d’un site existant en Roumanie.",
      de: "Industrielle Entwicklung einer Fahrwerks- und Achsmontagelinie für das preisgünstige Fahrzeugprogramm von Renault in Indien (2007–2008), aufbauend auf der Fertigungserfahrung eines bestehenden Werks in Rumänien.",
    },
    challenge: {
      en: "The challenge was to translate the know-how of an established automotive assembly operation into a new production line adapted to the Indian site. The line had to meet the cost objectives of an affordable vehicle programme while supporting consistent assembly quality, operator safety, efficient material flow and the required production rate.",
      fr: "L’enjeu consistait à transposer le savoir-faire d’une production automobile existante vers une nouvelle ligne adaptée au site indien. La ligne devait répondre aux objectifs de coûts du programme de véhicules abordables tout en assurant une qualité d’assemblage constante, la sécurité des opérateurs, la fluidité des approvisionnements et la cadence de production requise.",
      de: "Die Herausforderung bestand darin, das Know-how einer bestehenden Automobilmontage auf eine neue, an den indischen Standort angepasste Fertigungslinie zu übertragen. Die Linie musste die Kostenziele des preisgünstigen Fahrzeugprogramms erfüllen und zugleich eine konstante Montagequalität, Bedienersicherheit, effiziente Materialflüsse und die erforderliche Produktionsrate unterstützen.",
    },
    approach: {
      en: "Developed the assembly process and equipment requirements using the Romanian production line as a reference. The engineering scope covered line layout, factory material flows, point-of-use component supply, operator pick-and-place zones, equipment technical specifications and mistake-proofing (poka-yoke). Quality, safety and production rate requirements were embedded in the specifications. Cost studies and requests for quotation (RFQs) were prepared for the production equipment to support supplier consultation and purchasing decisions.",
      fr: "Développement du processus d’assemblage et du cahier des charges des équipements à partir de la ligne roumaine de référence. Le périmètre d’ingénierie couvrait l’implantation de la ligne, les flux de matières dans l’usine, l’approvisionnement des composants au poste de travail, les zones de prise et de dépose des opérateurs, les spécifications techniques des équipements et les dispositifs anti-erreur (poka-yoke). Les exigences de qualité, de sécurité et de cadence étaient intégrées aux spécifications. Des études de coûts et des demandes de devis (RFQ) ont été préparées pour les équipements de production afin d’appuyer la consultation des fournisseurs et les décisions d’achat.",
      de: "Entwicklung des Montageprozesses und der Anlagenanforderungen anhand der rumänischen Referenzlinie. Der Engineering-Umfang umfasste das Linienlayout, Materialflüsse im Werk, die Bereitstellung von Komponenten am Arbeitsplatz, Greif- und Ablagebereiche für die Bediener, technische Anlagenspezifikationen und Fehlervermeidung (Poka-Yoke). Anforderungen an Qualität, Sicherheit und Produktionsrate wurden in die Spezifikationen integriert. Kostenstudien und Angebotsanfragen (RFQs) für die Fertigungsanlagen wurden zur Unterstützung der Lieferantenauswahl und Beschaffungsentscheidungen erstellt.",
    },
    results: {
      en: [
        "Assembly line concept adapted from Romanian production experience to the Indian manufacturing site",
        "Production equipment specifications incorporating quality, safety and cycle-time requirements",
        "Defined material flows and operator handling zones to support efficient line-side supply",
        "Poka-yoke solutions incorporated into the equipment requirements to prevent assembly errors",
        "Equipment cost studies and RFQ packages prepared for supplier consultation",
      ],
      fr: [
        "Conception de ligne d’assemblage adaptée au site indien à partir de l’expérience de production roumaine",
        "Cahiers des charges des équipements intégrant les exigences de qualité, de sécurité et de temps de cycle",
        "Définition des flux de matières et des zones de manipulation des opérateurs pour faciliter l’approvisionnement de la ligne",
        "Intégration de dispositifs poka-yoke dans les exigences équipements afin de prévenir les erreurs d’assemblage",
        "Réalisation des études de coûts et préparation des dossiers de consultation fournisseurs pour les équipements",
      ],
      de: [
        "Montagelinienkonzept auf Basis der rumänischen Fertigungserfahrung an den indischen Standort angepasst",
        "Anlagenspezifikationen unter Berücksichtigung von Qualitäts-, Sicherheits- und Taktzeitanforderungen",
        "Definition der Materialflüsse und Bediener-Handhabungsbereiche zur effizienten Bereitstellung an der Linie",
        "Integration von Poka-Yoke-Lösungen in die Anlagenanforderungen zur Vermeidung von Montagefehlern",
        "Kostenstudien und Angebotsanfragen für die Lieferantenkonsultation vorbereitet",
      ],
    },
  },
];
