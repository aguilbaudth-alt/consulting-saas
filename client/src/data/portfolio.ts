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
      en: "Independent on-site HSSE audits of Asian suppliers for a French luxury goods brand, conducted through PUR’s sustainability audit programme. The assignment provided a consistent view of supplier risks and practical corrective actions across a diverse manufacturing network. The client’s identity remains confidential under NDA.",
      fr: "Audits HSSE indépendants sur site auprès de fournisseurs asiatiques d’une marque française de luxe, dans le cadre du programme d’audit de durabilité de PUR. La mission visait à établir une vision homogène des risques et des actions correctives dans un réseau de fabrication diversifié. L’identité du client demeure confidentielle conformément à l’accord de confidentialité.",
      de: "Unabhängige HSSE-Vor-Ort-Audits bei asiatischen Lieferanten einer französischen Luxusmarke im Rahmen des Nachhaltigkeitsauditprogramms von PUR. Ziel war eine einheitliche Bewertung der Lieferantenrisiken und praktikable Korrekturmaßnahmen in einem vielfältigen Fertigungsnetzwerk. Die Identität des Kunden bleibt aufgrund der Vertraulichkeitsvereinbarung geschützt.",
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
      en: "The client needed comparable, evidence-based assessments of suppliers with very different technologies and working environments. The challenge was to identify health and safety, social, environmental and governance risks that might not be visible from headquarters, while applying a consistent methodology and working effectively with local management and employees.",
      fr: "Le client avait besoin d’évaluations comparables et étayées de fournisseurs utilisant des procédés et évoluant dans des environnements de travail très différents. L’enjeu était d’identifier les risques de santé et sécurité, sociaux, environnementaux et de gouvernance parfois difficiles à apprécier à distance, tout en appliquant une méthodologie homogène et en travaillant efficacement avec les directions et les salariés locaux.",
      de: "Der Kunde benötigte vergleichbare, evidenzbasierte Bewertungen von Lieferanten mit sehr unterschiedlichen Technologien und Arbeitsumgebungen. Die Herausforderung bestand darin, Gesundheits-, Sicherheits-, Sozial-, Umwelt- und Governance-Risiken zu erkennen, die aus der Ferne schwer einzuschätzen waren, dabei eine einheitliche Methodik anzuwenden und mit lokalen Führungskräften und Beschäftigten zusammenzuarbeiten.",
    },
    approach: {
      en: "Conducted full-day factory audits combining direct observation of production, safety measures, chemical handling and environmental practices with employee interviews and documentary checks (including employment contracts, payslips, licences and risk assessments). Observations were cross-checked against records and scored using PUR’s governance, health and safety, social and environmental criteria. Findings were translated into actionable corrective plans and reported to PUR for follow-up.",
      fr: "Réalisation d’audits d’une journée complète combinant l’observation des ateliers, des mesures de sécurité, de la gestion des produits chimiques et des pratiques environnementales, des entretiens avec les salariés et une revue documentaire (contrats de travail, fiches de paie, autorisations et évaluations des risques). Les observations étaient recoupées avec les documents et évaluées selon les critères de gouvernance, santé et sécurité, social et environnement de PUR. Les constats étaient traduits en plans d’actions correctives exploitables et transmis à PUR pour suivi.",
      de: "Durchführung ganztägiger Werksaudits mit direkter Beobachtung der Produktion, der Sicherheitsmaßnahmen, des Chemikalienhandlings und der Umweltpraktiken sowie Mitarbeiterinterviews und Dokumentenprüfung (Arbeitsverträge, Lohnabrechnungen, Genehmigungen und Risikobewertungen). Die Beobachtungen wurden mit Unterlagen abgeglichen und anhand der PUR-Kriterien Governance, Gesundheit und Sicherheit, Soziales und Umwelt bewertet. Die Feststellungen wurden in umsetzbare Korrekturmaßnahmenpläne überführt und PUR zur Nachverfolgung übermittelt.",
    },
    results: {
      en: [
        "Consistent HSSE assessments across suppliers using PUR’s established audit methodology",
        "Evidence-based identification of supplier risks and areas requiring corrective action",
        "Structured reports and corrective action plans supporting supplier accountability and follow-up",
      ],
      fr: [
        "Évaluations HSSE homogènes des fournisseurs selon la méthodologie d’audit de PUR",
        "Identification factuelle des risques fournisseurs et des écarts nécessitant une action corrective",
        "Rapports structurés et plans d’actions correctives facilitant le suivi et la responsabilisation des fournisseurs",
      ],
      de: [
        "Einheitliche HSSE-Bewertungen der Lieferanten nach der etablierten PUR-Auditmethodik",
        "Evidenzbasierte Identifikation von Lieferantenrisiken und Abweichungen mit Korrekturbedarf",
        "Strukturierte Berichte und Korrekturmaßnahmenpläne zur Unterstützung der Lieferantenverantwortung und Nachverfolgung",
      ],
    },
  },
  {
    slug: "ba-sh",
    name: "ba&sh",
    logo: "/logos/ba-sh.png",
    sector: { en: "Fashion & accessories", fr: "Mode et accessoires", de: "Mode & Accessoires" },
    summary: {
      en: "Independent Sustainable Supply Chain Audits (SSCA) for ba&sh, focused on the ethical, social and environmental practices of jewellery and metal-accessory manufacturers in Asia.",
      fr: "Audits indépendants de durabilité de la chaîne d’approvisionnement (SSCA) pour ba&sh, axés sur les pratiques éthiques, sociales et environnementales des fabricants de bijoux et d’accessoires métalliques en Asie.",
      de: "Unabhängige Sustainable Supply Chain Audits (SSCA) für ba&sh mit Schwerpunkt auf ethischen, sozialen und ökologischen Praktiken von Schmuck- und Metallaccessoire-Herstellern in Asien.",
    },
    supplierCategories: {
      en: ["Jewellery", "Metal accessories"],
      fr: ["Bijoux", "Accessoires métalliques"],
      de: ["Schmuck", "Metallaccessoires"],
    },
    challenge: {
      en: "For a fashion brand sourcing jewellery and metal accessories in Asia, responsible sourcing requires more than a declaration of compliance. ba&sh needed independent, comparable assessments of suppliers’ real working practices, governance and environmental management, with a clear understanding of where improvements were needed.",
      fr: "Pour une marque de mode qui s’approvisionne en bijoux et accessoires métalliques en Asie, les engagements en matière d’approvisionnement responsable doivent se traduire dans les pratiques de fabrication. ba&sh avait besoin d’évaluations indépendantes et comparables des conditions de travail, de la gouvernance et de la gestion environnementale des fournisseurs, afin de déterminer les axes d’amélioration.",
      de: "Für eine Modemarke, die Schmuck und Metallaccessoires in Asien beschafft, müssen Verpflichtungen zur verantwortungsvollen Beschaffung in der Fertigungspraxis sichtbar sein. ba&sh benötigte unabhängige, vergleichbare Bewertungen der Arbeitsbedingungen, Governance und Umweltpraktiken der Lieferanten, um den Verbesserungsbedarf zu erkennen.",
    },
    approach: {
      en: "Applied PUR’s Sustainable Supply Chain Audit (SSCA) methodology directly at the suppliers’ facilities. Factory walkthroughs, structured interviews with management and employees and document checks provided the evidence for evaluation across three pillars: Governance & Ethics, People, and Ecosystems. Findings were assessed with reference to international frameworks such as ILO conventions and SA8000, and translated into prioritized corrective actions.",
      fr: "Application de la méthodologie Sustainable Supply Chain Audit (SSCA) de PUR directement sur les sites fournisseurs. Les visites d’usine, entretiens structurés avec la direction et les salariés et revues documentaires fournissaient les éléments d’évaluation selon trois piliers : Gouvernance et Éthique, Social et Écosystèmes. Les constats étaient examinés au regard de référentiels internationaux tels que les conventions de l’OIT et SA8000, puis traduits en actions correctives prioritaires.",
      de: "Anwendung der Sustainable Supply Chain Audit (SSCA)-Methodik von PUR direkt in den Lieferantenwerken. Werksbegehungen, strukturierte Interviews mit Führungskräften und Beschäftigten sowie Dokumentenprüfungen bildeten die Grundlage für die Bewertung anhand der drei Säulen Governance und Ethik, Menschen sowie Ökosysteme. Die Feststellungen wurden unter Bezug auf internationale Rahmenwerke wie ILO-Konventionen und SA8000 bewertet und in priorisierte Korrekturmaßnahmen überführt.",
    },
    results: {
      en: [
        "Comparable, evidence-based assessments of supplier governance, working practices and environmental management",
        "Concrete, prioritized corrective actions tailored to the identified gaps",
        "A structured basis for ba&sh to track supplier improvement and inform responsible-sourcing decisions",
      ],
      fr: [
        "Évaluations comparables et factuelles de la gouvernance, des pratiques de travail et de la gestion environnementale des fournisseurs",
        "Actions correctives concrètes et prioritaires adaptées aux écarts constatés",
        "Base structurée pour suivre les progrès fournisseurs et éclairer les décisions d’approvisionnement responsable de ba&sh",
      ],
      de: [
        "Vergleichbare, evidenzbasierte Bewertungen der Governance, Arbeitspraktiken und des Umweltmanagements von Lieferanten",
        "Konkrete, priorisierte Korrekturmaßnahmen abgestimmt auf die festgestellten Abweichungen",
        "Strukturierte Grundlage für ba&sh zur Nachverfolgung der Lieferantenverbesserungen und Unterstützung verantwortungsvoller Beschaffungsentscheidungen",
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
    supplierCategories: {
      en: ["Carbon-fibre components", "Premium automotive and motorcycle parts", "Painting and surface finishing"],
      fr: ["Composants en fibre de carbone", "Pièces automobiles et motos haut de gamme", "Peinture et finition de surface"],
      de: ["Carbonfaserbauteile", "Premium-Automobil- und Motorradteile", "Lackierung und Oberflächenfinish"],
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
      en: "Lean transformation of Driessen’s Front End Engineering (FEE) department, which managed more than 200 concurrent projects. The engagement combined a Value Stream Mapping audit, redesigned engineering processes and visual management of project flow through a physical Kanban board.",
      fr: "Transformation Lean du département Front End Engineering (FEE) de Driessen, qui gérait plus de 200 projets en parallèle. La mission associait un audit par Value Stream Mapping, la refonte des processus d’ingénierie et le pilotage visuel des flux de projets au moyen d’un tableau Kanban physique.",
      de: "Lean-Transformation des Front-End-Engineering-Bereichs (FEE) von Driessen, der mehr als 200 parallele Projekte betreute. Das Projekt verband ein Value-Stream-Mapping-Audit, neu gestaltete Engineering-Prozesse und die visuelle Steuerung des Projektflusses mit einem physischen Kanban-Board.",
    },
    supplierCategories: {
      en: ["Aerospace components", "New product industrialization", "FAI and PPAP"],
      fr: ["Composants aéronautiques", "Industrialisation de nouvelles pièces", "FAI et PPAP"],
      de: ["Luftfahrtkomponenten", "Industrialisierung neuer Bauteile", "FAI und PPAP"],
    },
    challenge: {
      en: "An FEE department of approximately 80 engineers, technicians and project leaders handled everything from quotation and prototyping to validation and transfer to serial production. With more than 200 projects in progress, the challenge was to make priorities, ownership, workload and bottlenecks visible across functions, reduce delays at handovers and establish a repeatable process that teams could sustain independently.",
      fr: "Le département FEE réunissait environ 80 ingénieurs, techniciens et chefs de projet, intervenant du chiffrage et du prototypage jusqu’à la validation et au transfert vers la production de série. Avec plus de 200 projets en cours, l’enjeu était de rendre visibles les priorités, les responsabilités, la charge et les blocages entre fonctions, de réduire les délais liés aux passages de relais et d’établir un processus répétable que les équipes puissent faire vivre de façon autonome.",
      de: "Der FEE-Bereich umfasste rund 80 Ingenieure, Techniker und Projektleiter und betreute den gesamten Ablauf von der Kalkulation und dem Prototypenbau über die Validierung bis zur Überführung in die Serienproduktion. Bei mehr als 200 laufenden Projekten galt es, Prioritäten, Verantwortlichkeiten, Auslastung und Engpässe funktionsübergreifend sichtbar zu machen, Übergabeverzögerungen zu reduzieren und einen wiederholbaren, eigenständig tragfähigen Prozess zu etablieren.",
    },
    approach: {
      en: "Used Value Stream Mapping (VSM) to assess the existing workflow and redesign the engineering process and its documentation. A physical Kanban board then translated the new process into daily visual management, following project stages from request for quotation (RFQ) through first article inspection (FAI) preparation and production to reporting and approval. Each stage was linked to its expected duration, person in charge (PIC), factory area and reference to the corresponding procedure step. The board made progress, workload, delays and responsibilities visible to the whole team and supported structured problem-solving. Manufacturing and quality requirements, PPAP coordination and SPC/quality records were standardized to improve the handover to production.",
      fr: "Utilisation du Value Stream Mapping (VSM) pour analyser les flux existants, revoir le processus d’ingénierie et simplifier son système documentaire. Un tableau Kanban physique a ensuite traduit ce nouveau processus en outil de management visuel quotidien, du chiffrage (RFQ) à la préparation et à la production du premier article (FAI), puis au rapport et à l’approbation. Chaque étape était associée à une durée prévue, un responsable (PIC), la zone concernée de l’usine et une référence à l’étape de procédure correspondante. L’avancement, la charge, les retards et les responsabilités devenaient visibles pour l’ensemble de l’équipe, facilitant une résolution structurée des problèmes. Les exigences de fabrication et de qualité, la coordination PPAP et les enregistrements SPC/qualité ont été standardisés pour améliorer le transfert en production.",
      de: "Einsatz von Value Stream Mapping (VSM) zur Analyse bestehender Abläufe und Neugestaltung des Engineering-Prozesses sowie seiner Dokumentation. Ein physisches Kanban-Board überführte den neuen Prozess in das tägliche visuelle Management: von der Angebotsanfrage (RFQ) über Vorbereitung und Fertigung der Erstbemusterung (FAI) bis hin zu Bericht und Freigabe. Jeder Schritt war mit Soll-Dauer, verantwortlicher Person (PIC), betroffenem Werksbereich und Verweis auf den entsprechenden Verfahrensschritt verknüpft. Fortschritt, Arbeitslast, Verzögerungen und Verantwortlichkeiten wurden für das gesamte Team sichtbar und unterstützten die strukturierte Problemlösung. Fertigungs- und Qualitätsanforderungen, PPAP-Koordination sowie SPC- und Qualitätsaufzeichnungen wurden für eine bessere Übergabe an die Produktion standardisiert.",
    },
    results: {
      en: [
        "Shared, visual control of project status, ownership and workload in a department managing more than 200 concurrent projects",
        "Shorter project lead times, better workload balancing and faster structured problem-solving",
        "Standardized manufacturing and quality requirements carried through to serial production",
        "Improved alignment of PPAP with internal processes and more consistent SPC and QA records on the shop floor",
        "Higher production yield, shorter changeovers and more proactive operator involvement",
      ],
      fr: [
        "Pilotage visuel partagé de l’état des projets, des responsabilités et de la charge dans un département gérant plus de 200 projets en parallèle",
        "Réduction des délais projets, meilleur équilibrage de la charge et résolution plus rapide et structurée des problèmes",
        "Exigences de fabrication et de qualité standardisées et transmises à la production de série",
        "Meilleure coordination du PPAP avec les processus internes et enregistrements SPC et qualité plus homogènes en atelier",
        "Rendement de production en hausse, changements de série plus courts et implication plus proactive des opérateurs",
      ],
      de: [
        "Gemeinsame visuelle Steuerung von Projektstatus, Verantwortlichkeiten und Arbeitslast in einem Bereich mit mehr als 200 parallelen Projekten",
        "Kürzere Projektdurchlaufzeiten, bessere Arbeitslastverteilung und schnellere strukturierte Problemlösung",
        "Standardisierte Fertigungs- und Qualitätsanforderungen bei der Überführung in die Serienproduktion",
        "Bessere Abstimmung von PPAP auf interne Prozesse und einheitlicher geführte SPC- und Qualitätsaufzeichnungen in der Fertigung",
        "Höhere Produktionsausbeute, kürzere Umrüstzeiten und proaktivere Einbindung der Bediener",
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
    supplierCategories: {
      en: ["Smart metering and IoT devices", "Printed circuits and PCBA", "Injection-moulded plastics", "Electrical wiring harnesses"],
      fr: ["Comptage intelligent et objets connectés", "Circuits imprimés et PCBA", "Pièces plastiques injectées", "Faisceaux électriques"],
      de: ["Intelligente Messtechnik und IoT-Geräte", "Leiterplatten und PCBA", "Kunststoffspritzgussteile", "Kabelbäume"],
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
    supplierCategories: {
      en: ["RFID transponders", "Glass microcapsules", "Precision automation"],
      fr: ["Transpondeurs RFID", "Microcapsules de verre", "Automatisation de précision"],
      de: ["RFID-Transponder", "Glas-Mikrokapseln", "Präzisionsautomatisierung"],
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
    supplierCategories: {
      en: ["Surgical suture needles", "Needle-tip sharpening", "Cleaning and surface cleanliness"],
      fr: ["Aiguilles de suture chirurgicales", "Affûtage des pointes", "Lavage et propreté de surface"],
      de: ["Chirurgische Nahtnadeln", "Schleifen der Nadelspitzen", "Reinigung und Oberflächensauberkeit"],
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
    supplierCategories: {
      en: ["Chassis and axle assemblies", "Assembly equipment", "Line-side component supply"],
      fr: ["Trains roulants automobiles", "Équipements d’assemblage", "Approvisionnement des postes"],
      de: ["Fahrwerks- und Achsbaugruppen", "Montageanlagen", "Materialbereitstellung an der Linie"],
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
