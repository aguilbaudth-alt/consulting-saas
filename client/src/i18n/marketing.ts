import type { Language } from "./translations";

interface Service {
  title: string;
  description: string;
  outputs: string[];
}

interface MarketingCopy {
  nav: { services: string; projects: string; resources: string; about: string; contact: string; menu: string };
  heroTitle: string;
  heroSubtitle: string;
  heroBody: string;
  heroImageAlt: string;
  heroImageCaption: string;
  heroImageDescription: string;
  discuss: string;
  explore: string;
  proof: [string, string, string];
  servicesTitle: string;
  servicesSubtitle: string;
  deliverables: string;
  services: Service[];
  whenTitle: string;
  scenarios: string[];
  projectsTitle: string;
  projectsSubtitle: string;
  guideTitle: string;
  guideBody: string;
  guideCTA: string;
  bottomTitle: string;
  bottomBody: string;
  aboutIntro: string;
  aboutParagraphs: string[];
  careerTitle: string;
  career: { company: string; period: string; description: string }[];
  founderNote: string;
  qualification: string;
  linkedIn: string;
  contactSubtitle: string;
  contactNextTitle: string;
  contactNext: string[];
  contactMessagePlaceholder: string;
  contactSend: string;
  footer: string;
}

export const marketing: Record<Language, MarketingCopy> = {
  en: {
    nav: { services: "Services", projects: "Projects", resources: "Resources", about: "About", contact: "Contact", menu: "Toggle menu" },
    heroTitle: "Your on-the-ground industrial partner in Asia",
    heroSubtitle: "Independent engineering, manufacturing and supplier quality support for international companies sourcing and producing in Asia.",
    heroBody: "From supplier qualification to production recovery, LEANOVEX helps you solve operational challenges locally, without the need to build a permanent regional team.",
    heroImageAlt: "Reconstructed Kanban board showing the first article inspection (FAI) workflow",
    heroImageCaption: "Kanban board — Driessen project, FAI process",
    heroImageDescription: "Visual tracking of project status, workload and bottlenecks to reduce lead times.",
    discuss: "Discuss your project",
    explore: "Explore our expertise",
    proof: ["20 years of industrial experience", "Former Director of Engineering & Quality Asia", "Based in Southeast Asia"],
    servicesTitle: "Practical support across the supplier lifecycle",
    servicesSubtitle: "Four complementary services, tailored to the challenges you face on the ground.",
    deliverables: "Typical deliverables",
    services: [
      { title: "Supplier Selection & Qualification", description: "Identify and assess the right manufacturing partners before committing.", outputs: ["Audit report", "Risk assessment", "Qualification plan"] },
      { title: "Industrialization & Production Readiness", description: "Turn engineering requirements into reliable, repeatable production.", outputs: ["Process review", "NPI readiness", "Action plan"] },
      { title: "Supplier Performance & Quality", description: "Improve capability, operational performance and delivery reliability.", outputs: ["Corrective action plan", "KPI review", "Follow-up"] },
      { title: "Crisis Management & Recovery", description: "Hands-on help when quality, delivery or production issues threaten your business.", outputs: ["Root cause analysis", "Recovery plan", "On-site coordination"] },
    ],
    whenTitle: "When to involve LEANOVEX",
    scenarios: ["You are selecting a new supplier.", "You are ramping up or transferring production.", "Recurring quality issues need a lasting solution.", "A delivery or production crisis requires local action.", "Your European or US team needs reliable local support in Asia."],
    projectsTitle: "Selected projects",
    projectsSubtitle: "Explore examples from my industrial work across sectors and manufacturing environments.",
    guideTitle: "Evaluating a supplier in Thailand?",
    guideBody: "Spot ten practical warning signs before committing to a manufacturing partner.",
    guideCTA: "Get the free supplier audit guide",
    bottomTitle: "Let's discuss your industrial challenge",
    bottomBody: "Tell me where you need support. Together we can define a practical next step.",
    aboutIntro: "I help international industrial companies bridge the gap between engineering requirements and factory execution in Asia.",
    aboutParagraphs: [
      "Over the past 20 years, I have held leadership positions in engineering, quality and manufacturing across Europe and Southeast Asia, working in automotive, aerospace, electronics, medical devices and consumer goods.",
      "Most recently, I led Engineering & Quality Asia at ista from 2018 to 2026, managing regional teams and supporting manufacturing partners throughout the supplier lifecycle.",
      "Through LEANOVEX, I bring that experience directly to companies facing supplier, industrialization or operational challenges in Asia. My approach combines practical on-site experience, structured problem-solving and cross-cultural collaboration.",
    ],
    careerTitle: "Selected career milestones",
    career: [
      { company: "Airbus", period: "2007", description: "Lean manufacturing on the A380 programme." },
      { company: "Renault-Nissan", period: "2007–2008", description: "Assembly process engineering for a new automotive plant." },
      { company: "Datamars", period: "2010–2014", description: "Engineering department leadership, automation and production improvement." },
      { company: "ista", period: "2018–2026", description: "Director of Engineering & Quality Asia." },
    ],
    founderNote: "I founded LEANOVEX in 2014. Today, I offer independent industrial support to international companies working in Asia.",
    qualification: "Certified ISO 9001 internal auditor · Lean, Agile and data-driven decision-making.",
    linkedIn: "View LinkedIn profile",
    contactSubtitle: "Tell me about your project, supplier or production challenge. I will get back to you to discuss the situation and how I can support you.",
    contactNextTitle: "What happens next",
    contactNext: ["We clarify your objectives, manufacturing context and priorities.", "We discuss the appropriate local support and scope.", "If there is a fit, we agree the next steps together."],
    contactMessagePlaceholder: "Describe your project, location, current challenge and expected timeline.",
    contactSend: "Send project enquiry",
    footer: "Independent industrial engineering, manufacturing and supplier quality support in Asia",
  },
  fr: {
    nav: { services: "Services", projects: "Projets", resources: "Ressources", about: "À propos", contact: "Contact", menu: "Ouvrir le menu" },
    heroTitle: "Votre partenaire industriel de terrain en Asie",
    heroSubtitle: "Accompagnement indépendant en ingénierie, production et qualité fournisseurs pour les entreprises internationales qui s’approvisionnent et fabriquent en Asie.",
    heroBody: "De la qualification des fournisseurs au redressement de la production, LEANOVEX vous aide à résoudre vos défis opérationnels localement, sans devoir constituer une équipe régionale permanente.",
    heroImageAlt: "Tableau Kanban reconstitué illustrant le processus de contrôle du premier article (FAI)",
    heroImageCaption: "Tableau Kanban — projet Driessen, processus FAI",
    heroImageDescription: "Suivi visuel des projets, de la charge et des blocages pour réduire les délais.",
    discuss: "Discutons de votre projet",
    explore: "Découvrir notre expertise",
    proof: ["20 ans d’expérience industrielle", "Ancien directeur Engineering & Quality Asia", "Basé en Asie du Sud-Est"],
    servicesTitle: "Un accompagnement concret à chaque étape du cycle fournisseur",
    servicesSubtitle: "Quatre services complémentaires, adaptés à vos enjeux sur le terrain.",
    deliverables: "Livrables types",
    services: [
      { title: "Sélection et qualification des fournisseurs", description: "Identifiez et évaluez les bons partenaires industriels avant de vous engager.", outputs: ["Rapport d’audit", "Analyse des risques", "Plan de qualification"] },
      { title: "Industrialisation et préparation de la production", description: "Transformez vos exigences techniques en une production fiable et reproductible.", outputs: ["Revue des processus", "Préparation NPI", "Plan d’action"] },
      { title: "Performance et qualité fournisseurs", description: "Améliorez la capabilité, la performance opérationnelle et la fiabilité des livraisons.", outputs: ["Plan d’actions correctives", "Revue des indicateurs", "Suivi"] },
      { title: "Gestion de crise et redressement", description: "Une intervention concrète lorsque des problèmes de qualité, livraison ou production menacent votre activité.", outputs: ["Analyse des causes racines", "Plan de redressement", "Coordination sur site"] },
    ],
    whenTitle: "Quand faire appel à LEANOVEX",
    scenarios: ["Vous sélectionnez un nouveau fournisseur.", "Vous lancez, augmentez ou transférez une production.", "Des problèmes qualité récurrents exigent une solution durable.", "Une crise de livraison ou de production nécessite une intervention locale.", "Votre équipe européenne ou américaine a besoin d’un relais local fiable en Asie."],
    projectsTitle: "Projets sélectionnés",
    projectsSubtitle: "Découvrez des exemples de mon expérience industrielle dans différents secteurs et environnements de production.",
    guideTitle: "Vous évaluez un fournisseur en Thaïlande ?",
    guideBody: "Identifiez dix signaux d’alerte concrets avant de vous engager auprès d’un partenaire industriel.",
    guideCTA: "Obtenir le guide d’audit fournisseur gratuit",
    bottomTitle: "Discutons de votre enjeu industriel",
    bottomBody: "Décrivez-moi votre besoin. Nous définirons ensemble une prochaine étape concrète.",
    aboutIntro: "J’aide les entreprises industrielles internationales à faire le lien entre les exigences d’ingénierie et leur mise en œuvre en usine en Asie.",
    aboutParagraphs: [
      "Depuis 20 ans, j’ai occupé des fonctions de direction en ingénierie, qualité et fabrication en Europe et en Asie du Sud-Est, dans l’automobile, l’aéronautique, l’électronique, les dispositifs médicaux et les biens de consommation.",
      "Plus récemment, j’ai dirigé Engineering & Quality Asia chez ista de 2018 à 2026, en encadrant des équipes régionales et en accompagnant les partenaires industriels tout au long du cycle fournisseur.",
      "À travers LEANOVEX, j’apporte directement cette expérience aux entreprises confrontées à des enjeux fournisseurs, d’industrialisation ou d’opérations en Asie. Mon approche allie expérience concrète sur site, résolution structurée des problèmes et collaboration interculturelle.",
    ],
    careerTitle: "Quelques étapes de mon parcours",
    career: [
      { company: "Airbus", period: "2007", description: "Lean Manufacturing sur le programme A380." },
      { company: "Renault-Nissan", period: "2007–2008", description: "Ingénierie des processus d’assemblage pour une nouvelle usine automobile." },
      { company: "Datamars", period: "2010–2014", description: "Direction de l’ingénierie, automatisation et amélioration de la production." },
      { company: "ista", period: "2018–2026", description: "Director of Engineering & Quality Asia." },
    ],
    founderNote: "J’ai fondé LEANOVEX en 2014. Aujourd’hui, je propose un accompagnement industriel indépendant aux entreprises internationales présentes en Asie.",
    qualification: "Auditeur interne certifié ISO 9001 · Lean, Agile et décisions fondées sur les données.",
    linkedIn: "Voir mon profil LinkedIn",
    contactSubtitle: "Décrivez-moi votre projet, votre fournisseur ou votre problématique de production. Je reviendrai vers vous pour discuter de la situation et de l’accompagnement possible.",
    contactNextTitle: "Et ensuite ?",
    contactNext: ["Nous clarifions vos objectifs, votre contexte industriel et vos priorités.", "Nous explorons le périmètre et le type de soutien local adapté.", "Si nos attentes correspondent, nous définissons ensemble les prochaines étapes."],
    contactMessagePlaceholder: "Décrivez votre projet, son emplacement, votre difficulté actuelle et le calendrier souhaité.",
    contactSend: "Envoyer ma demande",
    footer: "Accompagnement indépendant en ingénierie, production et qualité fournisseurs en Asie",
  },
  de: {
    nav: { services: "Leistungen", projects: "Projekte", resources: "Ressourcen", about: "Über mich", contact: "Kontakt", menu: "Menü öffnen" },
    heroTitle: "Ihr Industriepartner vor Ort in Asien",
    heroSubtitle: "Unabhängige Unterstützung in Engineering, Fertigung und Lieferantenqualität für internationale Unternehmen, die in Asien einkaufen und produzieren.",
    heroBody: "Von der Lieferantenqualifizierung bis zur Produktionsstabilisierung hilft Ihnen LEANOVEX, operative Herausforderungen vor Ort zu lösen, ohne ein dauerhaftes regionales Team aufbauen zu müssen.",
    heroImageAlt: "Rekonstruierte Kanban-Tafel zur Veranschaulichung der Erstbemusterung (FAI)",
    heroImageCaption: "Kanban-Tafel — Driessen-Projekt, FAI-Prozess",
    heroImageDescription: "Visueller Überblick über Projektstatus, Auslastung und Engpässe zur Verkürzung der Durchlaufzeiten.",
    discuss: "Ihr Projekt besprechen",
    explore: "Unsere Expertise entdecken",
    proof: ["20 Jahre Industrieerfahrung", "Ehemaliger Director of Engineering & Quality Asia", "Ansässig in Südostasien"],
    servicesTitle: "Praxisnahe Unterstützung über den gesamten Lieferantenlebenszyklus",
    servicesSubtitle: "Vier sich ergänzende Leistungen, abgestimmt auf Ihre Herausforderungen vor Ort.",
    deliverables: "Typische Ergebnisse",
    services: [
      { title: "Lieferantenauswahl und -qualifizierung", description: "Identifizieren und bewerten Sie geeignete Fertigungspartner vor einer verbindlichen Entscheidung.", outputs: ["Auditbericht", "Risikobewertung", "Qualifizierungsplan"] },
      { title: "Industrialisierung und Produktionsreife", description: "Überführen Sie technische Anforderungen in eine zuverlässige, wiederholbare Produktion.", outputs: ["Prozessbewertung", "NPI-Bereitschaft", "Maßnahmenplan"] },
      { title: "Lieferantenleistung und Qualität", description: "Verbessern Sie Prozessfähigkeit, operative Leistung und Lieferzuverlässigkeit.", outputs: ["Korrekturmaßnahmenplan", "KPI-Überprüfung", "Nachverfolgung"] },
      { title: "Krisenmanagement und Stabilisierung", description: "Praxisnahe Hilfe, wenn Qualitäts-, Liefer- oder Produktionsprobleme Ihr Geschäft gefährden.", outputs: ["Ursachenanalyse", "Stabilisierungsplan", "Koordination vor Ort"] },
    ],
    whenTitle: "Wann LEANOVEX sinnvoll ist",
    scenarios: ["Sie wählen einen neuen Lieferanten aus.", "Sie fahren eine Produktion hoch oder verlagern sie.", "Wiederkehrende Qualitätsprobleme erfordern eine nachhaltige Lösung.", "Eine Liefer- oder Produktionskrise verlangt Maßnahmen vor Ort.", "Ihr europäisches oder US-Team benötigt zuverlässige Unterstützung in Asien."],
    projectsTitle: "Ausgewählte Projekte",
    projectsSubtitle: "Entdecken Sie Beispiele meiner industriellen Arbeit in verschiedenen Branchen und Fertigungsumgebungen.",
    guideTitle: "Sie bewerten einen Lieferanten in Thailand?",
    guideBody: "Erkennen Sie zehn konkrete Warnsignale, bevor Sie sich für einen Fertigungspartner entscheiden.",
    guideCTA: "Kostenlosen Lieferantenaudit-Leitfaden erhalten",
    bottomTitle: "Lassen Sie uns Ihre industrielle Herausforderung besprechen",
    bottomBody: "Beschreiben Sie mir Ihren Bedarf. Gemeinsam definieren wir einen konkreten nächsten Schritt.",
    aboutIntro: "Ich unterstütze internationale Industrieunternehmen dabei, die Lücke zwischen technischen Anforderungen und deren Umsetzung in asiatischen Werken zu schließen.",
    aboutParagraphs: [
      "In den vergangenen 20 Jahren hatte ich Führungspositionen in Engineering, Qualität und Fertigung in Europa und Südostasien inne – in der Automobil-, Luftfahrt-, Elektronik-, Medizintechnik- und Konsumgüterindustrie.",
      "Zuletzt leitete ich Engineering & Quality Asia bei ista von 2018 bis 2026, führte regionale Teams und unterstützte Fertigungspartner über den gesamten Lieferantenlebenszyklus.",
      "Mit LEANOVEX bringe ich diese Erfahrung direkt in Unternehmen ein, die vor Herausforderungen bei Lieferanten, Industrialisierung oder operativen Abläufen in Asien stehen. Mein Ansatz verbindet praktische Erfahrung vor Ort, strukturierte Problemlösung und interkulturelle Zusammenarbeit.",
    ],
    careerTitle: "Ausgewählte Stationen meiner Laufbahn",
    career: [
      { company: "Airbus", period: "2007", description: "Lean Manufacturing im A380-Programm." },
      { company: "Renault-Nissan", period: "2007–2008", description: "Montageprozessentwicklung für ein neues Automobilwerk." },
      { company: "Datamars", period: "2010–2014", description: "Leitung des Engineerings, Automatisierung und Produktionsverbesserung." },
      { company: "ista", period: "2018–2026", description: "Director of Engineering & Quality Asia." },
    ],
    founderNote: "2014 habe ich LEANOVEX gegründet. Heute biete ich unabhängige industrielle Unterstützung für internationale Unternehmen in Asien.",
    qualification: "Zertifizierter interner Auditor nach ISO 9001 · Lean, Agile und datenbasierte Entscheidungen.",
    linkedIn: "LinkedIn-Profil ansehen",
    contactSubtitle: "Schildern Sie mir Ihr Projekt, Ihren Lieferanten oder Ihre Produktionsherausforderung. Ich melde mich, um Ihre Situation und mögliche Unterstützung zu besprechen.",
    contactNextTitle: "Wie geht es weiter?",
    contactNext: ["Wir klären Ihre Ziele, den Fertigungskontext und Ihre Prioritäten.", "Wir besprechen den passenden Umfang der Unterstützung vor Ort.", "Wenn es passt, vereinbaren wir gemeinsam die nächsten Schritte."],
    contactMessagePlaceholder: "Beschreiben Sie Ihr Projekt, den Standort, die aktuelle Herausforderung und den gewünschten Zeitrahmen.",
    contactSend: "Projektanfrage senden",
    footer: "Unabhängige Unterstützung in Engineering, Fertigung und Lieferantenqualität in Asien",
  },
};
