export type Language = "en" | "fr" | "de";

interface PillarText {
  title: string;
  tagline: string;
  items: string[];
}

export interface Translations {
  nav: {
    about: string;
    signIn: string;
    welcomeBack: string;
    signOut: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
  authPages: {
    signInTitle: string;
    signInBody: string;
    signInButton: string;
    registerTitle: string;
    registerBody: string;
    registerButton: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroSubtitle: string;
    scheduleConsultation: string;
    downloadGuide: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    years: string;
    yearsSub: string;
    factories: string;
    factoriesSub: string;
    trustedBy: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    ctaTitle: string;
  };
  wheel: {
    clickPillar: string;
  };
  pillars: {
    "supplier-selection": PillarText;
    "production-readiness": PillarText;
    "monitoring-improvement": PillarText;
    "crisis-recovery": PillarText;
  };
  auditGuide: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    years: string;
    yearsSub: string;
    factories: string;
    factoriesSub: string;
    getGuideCta: string;
    insideTitle: string;
    insideSubtitle: string;
    redFlags: string[];
    formTitle: string;
    formSubtitle: string;
    fieldName: string;
    fieldEmail: string;
    fieldCompany: string;
    fieldPhone: string;
    optional: string;
    submitting: string;
    submit: string;
    requiredError: string;
    genericError: string;
    successTitle: string;
    successBody: string;
    successBodyEnd: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    fieldName: string;
    fieldEmail: string;
    fieldCompany: string;
    fieldMessage: string;
    messagePlaceholder: string;
    submitting: string;
    submit: string;
    requiredError: string;
    genericError: string;
    successTitle: string;
    successBody: string;
    successBodyMid: string;
    successBodyEnd: string;
  };
  portfolio: {
    back: string;
    challenge: string;
    approach: string;
    results: string;
    ctaTitle: string;
    ctaButton: string;
    comingSoon: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    name: string;
    role: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    ctaTitle: string;
    ctaButton: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      about: "About",
      signIn: "Already a client? Sign in",
      welcomeBack: "Welcome back,",
      signOut: "Sign out",
    },
    footer: {
      tagline: "Supplier quality audits & sourcing risk consulting across Asia",
      rights: "All rights reserved.",
    },
    authPages: {
      signInTitle: "Sign in",
      signInBody: "Sign in securely through our authentication provider.",
      signInButton: "Continue to sign in",
      registerTitle: "Create your account",
      registerBody: "Create your account securely through our authentication provider.",
      registerButton: "Continue to sign up",
    },
    home: {
      metaTitle: "Independent Industrial Engineering & Supplier Quality Support in Asia",
      metaDescription:
        "Independent industrial engineering, manufacturing and supplier quality support for international companies producing and sourcing in Asia.",
      heroTitle: "Supplier Risk Control in Asia",
      heroSubtitle: "Local and independent partner in Asia to reduce your manufacturing risks",
      scheduleConsultation: "Schedule a Consultation",
      downloadGuide: "Download Free Guide",
      pillarsTitle: "Four Pillars of Supplier Risk Control",
      pillarsSubtitle:
        "A structured approach covering the full supplier lifecycle, from selection to recovery.",
      years: "20 years",
      yearsSub: "of industrial experience",
      factories: "Regional expertise",
      factoriesSub: "across Southeast Asia",
      trustedBy:
        "Trusted by corporate buyers, sourcing managers, e-commerce brands, importers & distributors",
      portfolioTitle: "Sample Projects Portfolio",
      portfolioSubtitle: "Trusted by leading brands and manufacturers",
      ctaTitle: "Ready to strengthen your supply chain?",
    },
    wheel: {
      clickPillar: "Click a pillar to see the details",
    },
    pillars: {
      "supplier-selection": {
        title: "Supplier Selection",
        tagline: "Avoid choosing the wrong supplier",
        items: ["Factory on-site verification", "RFQ support", "HSE/ESG compliance check"],
      },
      "production-readiness": {
        title: "Production Readiness",
        tagline: "Ensure successful ramp-up",
        items: [
          "NPI local support",
          "Pilot production supervision",
          "Run-at-rate validation",
        ],
      },
      "monitoring-improvement": {
        title: "Monitoring & Improvement",
        tagline: "Detect risks before they escalate",
        items: ["Periodic supplier audit", "KPI monitoring", "ESG checks"],
      },
      "crisis-recovery": {
        title: "Crisis & Recovery",
        tagline: "Resolve supplier issues quickly",
        items: [
          "Root cause investigation",
          "Supplier recovery support",
          "Corrective action verification",
        ],
      },
    },
    auditGuide: {
      metaTitle: "Free Supplier Audit Guide: 10 Red Flags Sourcing in Thailand",
      metaDescription: "Free supplier qualification guide: ten warning signs, evidence to request, on-site checks and a decision worksheet for sourcing in Thailand.",
      eyebrow: "Free Quality Audit Guide",
      title: "10 Red Flags When Sourcing Suppliers in Thailand",
      subtitle: "An eight-page field guide for manufacturing, sourcing and quality leaders: ten warning signs, concrete evidence to request, questions to ask, and a decision worksheet to use during supplier qualification.",
      years: "20 years",
      yearsSub: "of industrial experience",
      factories: "Regional expertise",
      factoriesSub: "across Southeast Asia",
      getGuideCta: "Get the Free Guide",
      insideTitle: "What's Inside the Guide",
      insideSubtitle: "At each stage, see what to check, how to test the supplier’s answers, when to pause, and how to record follow-up actions. Includes a printable qualification worksheet.",
      redFlags: [
        "Unrealistic lead-time promises",
        "Inconsistent production records",
        "Uncontrolled subcontracting",
        "Limited access to technical staff",
        "Quality controls not demonstrated",
        "Decisions concentrated in one person",
        "Weak material or lot traceability",
        "Immediate agreement without technical review",
        "Unstable operator skills and staffing",
        "Pressure to commit to large orders too soon",
      ],
      formTitle: "Get Your Free Guide",
      formSubtitle: "Enter your details and we'll send the guide straight to your inbox.",
      fieldName: "Name",
      fieldEmail: "Email",
      fieldCompany: "Company Name",
      fieldPhone: "Phone",
      optional: "(optional)",
      submitting: "Sending...",
      submit: "Get Free Guide",
      requiredError: "Please fill in your name, email, and company name.",
      genericError: "Something went wrong. Please try again in a moment.",
      successTitle: "You're all set!",
      successBody: "Check your inbox at",
      successBodyEnd: "your free guide is on its way.",
      ctaTitle: "Ready for a Professional Supplier Audit?",
      ctaBody:
        "Let me help you assess your current suppliers and identify risks before they become problems.",
      ctaButton: "Schedule a Consultation",
    },
    contact: {
      metaTitle: "Discuss Your Industrial Project",
      metaDescription:
        "Talk to our supplier quality and sourcing risk experts about factory audits, supplier selection, and production readiness across Asia.",
      title: "Schedule a Consultation",
      subtitle: "Tell us a bit about your supply chain and we'll follow up within one business day.",
      fieldName: "Name",
      fieldEmail: "Email",
      fieldCompany: "Company Name",
      fieldMessage: "Message",
      messagePlaceholder: "What supplier challenges are you facing?",
      submitting: "Sending...",
      submit: "Request Consultation",
      requiredError: "Please fill in all fields.",
      genericError: "Something went wrong. Please try again in a moment.",
      successTitle: "Message received",
      successBody: "Thanks,",
      successBodyMid: "We've sent a confirmation to",
      successBodyEnd: "and will be in touch shortly.",
    },
    portfolio: {
      back: "Back to portfolio",
      challenge: "The Challenge",
      approach: "Our Approach",
      results: "Results",
      ctaTitle: "Facing similar supplier risks?",
      ctaButton: "Schedule a Consultation",
      comingSoon: "Project description coming soon.",
    },
    testimonials: {
      title: "Testimonials and professional references",
      subtitle: "Feedback from clients and former managers.",
    },
    about: {
      metaTitle: "About the Founder",
      metaDescription:
        "Antoine Guilbaud, founder of LEANOVEX: 20 years of manufacturing and operations leadership across Europe and Southeast Asia.",
      name: "Antoine Guilbaud",
      role: "Founder & Consultant, LEANOVEX",
      paragraph1:
        "Antoine Guilbaud is a manufacturing and operations leader with 20 years of experience managing complex factory ecosystems across Europe and Southeast Asia. His work has spanned automotive, aerospace, electronics, medical devices, and consumer goods, always with the same focus: scaling production, stabilizing quality, and closing the gap between engineering requirements and manufacturing execution.",
      paragraph2:
        "Over two decades, he has designed assembly processes for a new automotive plant, led Lean Manufacturing improvements on a major aircraft program, directed engineering and quality systems for a large-scale electronics plant, transferred a medical device production line into a new factory, and led manufacturing quality and new product introduction for a global consumer electronics manufacturer across multiple factories in Southeast Asia.",
      paragraph3:
        "He founded LEANOVEX in 2014 to bring that same combination of rigorous, standardized methodology and hands-on factory experience to companies sourcing and manufacturing in Asia. He is a certified ISO 9001 internal auditor, and a strong advocate of Lean, Agile, and data-driven decision making.",
      ctaTitle: "Facing supplier or manufacturing risk in Asia?",
      ctaButton: "Schedule a Consultation",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      signIn: "Déjà client ? Se connecter",
      welcomeBack: "Bon retour,",
      signOut: "Se déconnecter",
    },
    footer: {
      tagline: "Audits qualité fournisseurs et conseil en risque d'approvisionnement en Asie",
      rights: "Tous droits réservés.",
    },
    authPages: {
      signInTitle: "Se connecter",
      signInBody: "Connectez-vous en toute sécurité via notre fournisseur d'authentification.",
      signInButton: "Continuer vers la connexion",
      registerTitle: "Créer votre compte",
      registerBody: "Créez votre compte en toute sécurité via notre fournisseur d'authentification.",
      registerButton: "Continuer vers l'inscription",
    },
    home: {
      metaTitle: "Ingénierie industrielle et qualité fournisseurs en Asie",
      metaDescription:
        "Accompagnement indépendant en ingénierie industrielle, production et qualité fournisseurs pour les entreprises internationales en Asie.",
      heroTitle: "Maîtrise du risque fournisseur en Asie",
      heroSubtitle:
        "Partenaire local et indépendant en Asie pour réduire vos risques de fabrication",
      scheduleConsultation: "Planifier une consultation",
      downloadGuide: "Télécharger le guide gratuit",
      pillarsTitle: "Quatre piliers de la maîtrise du risque fournisseur",
      pillarsSubtitle:
        "Une approche structurée couvrant tout le cycle de vie du fournisseur, de la sélection à la remédiation.",
      years: "20 ans",
      yearsSub: "d’expérience industrielle",
      factories: "Expertise régionale",
      factoriesSub: "en Asie du Sud-Est",
      trustedBy:
        "La confiance d'acheteurs, responsables sourcing, marques e-commerce, importateurs et distributeurs",
      portfolioTitle: "Exemples de projets",
      portfolioSubtitle: "La confiance des plus grandes marques et fabricants",
      ctaTitle: "Prêt à renforcer votre chaîne d'approvisionnement ?",
    },
    wheel: {
      clickPillar: "Cliquez sur un pilier pour voir le détail",
    },
    pillars: {
      "supplier-selection": {
        title: "Sélection du fournisseur",
        tagline: "Évitez de choisir le mauvais fournisseur",
        items: [
          "Vérification sur site de l'usine",
          "Accompagnement RFQ",
          "Contrôle de conformité HSE/ESG",
        ],
      },
      "production-readiness": {
        title: "Préparation à la production",
        tagline: "Assurez une montée en cadence réussie",
        items: [
          "Support local NPI",
          "Supervision de la production pilote",
          "Validation du run-at-rate",
        ],
      },
      "monitoring-improvement": {
        title: "Suivi et amélioration",
        tagline: "Détectez les risques avant qu'ils ne s'aggravent",
        items: ["Audit fournisseur périodique", "Suivi des KPI", "Contrôles ESG"],
      },
      "crisis-recovery": {
        title: "Gestion de crise et remédiation",
        tagline: "Résolvez rapidement les problèmes fournisseurs",
        items: [
          "Analyse des causes racines",
          "Accompagnement à la remédiation",
          "Vérification des actions correctives",
        ],
      },
    },
    auditGuide: {
      metaTitle: "Guide Gratuit : 10 Signaux d'Alerte Sourcing Fournisseurs en Thaïlande",
      metaDescription: "Guide gratuit de qualification fournisseur : dix signaux d’alerte, preuves à demander, vérifications sur site et grille de décision pour le sourcing en Thaïlande.",
      eyebrow: "Guide d'audit qualité gratuit",
      title: "10 signaux d'alerte lors du sourcing de fournisseurs en Thaïlande",
      subtitle: "Un guide terrain de huit pages pour les responsables production, achats et qualité : dix signaux d’alerte, des preuves concrètes à demander, des questions à poser et une grille de décision pour qualifier vos fournisseurs.",
      years: "20 ans",
      yearsSub: "d’expérience industrielle",
      factories: "Expertise régionale",
      factoriesSub: "en Asie du Sud-Est",
      getGuideCta: "Obtenir le guide gratuit",
      insideTitle: "Le contenu du guide",
      insideSubtitle: "Pour chaque signal, découvrez les points à vérifier, comment tester les réponses du fournisseur, quand suspendre la décision et comment formaliser les actions de suivi. Avec une grille de qualification imprimable.",
      redFlags: [
        "Délais de livraison irréalistes",
        "Données de production incohérentes",
        "Sous-traitance non maîtrisée",
        "Accès limité aux équipes techniques",
        "Maîtrise qualité non démontrée",
        "Décisions concentrées sur une personne",
        "Traçabilité matière ou lot insuffisante",
        "Accord immédiat sans revue technique",
        "Compétences et effectifs instables",
        "Pression pour engager trop vite des volumes",
      ],
      formTitle: "Obtenez votre guide gratuit",
      formSubtitle: "Entrez vos coordonnées et nous vous enverrons le guide par email.",
      fieldName: "Nom",
      fieldEmail: "Email",
      fieldCompany: "Nom de l'entreprise",
      fieldPhone: "Téléphone",
      optional: "(facultatif)",
      submitting: "Envoi en cours...",
      submit: "Obtenir le guide gratuit",
      requiredError: "Merci de renseigner votre nom, email et le nom de votre entreprise.",
      genericError: "Une erreur est survenue. Merci de réessayer dans un instant.",
      successTitle: "C'est fait !",
      successBody: "Vérifiez votre boîte mail à l'adresse",
      successBodyEnd: "votre guide gratuit arrive.",
      ctaTitle: "Prêt pour un audit fournisseur professionnel ?",
      ctaBody:
        "Je vous accompagne dans l’évaluation de vos fournisseurs actuels et l’identification des risques avant qu’ils ne deviennent des problèmes.",
      ctaButton: "Planifier une consultation",
    },
    contact: {
      metaTitle: "Planifier une Consultation d'Audit Fournisseur",
      metaDescription:
        "Échangez avec nos experts en audit qualité fournisseur et gestion du risque d'approvisionnement : audits d'usine, sélection fournisseur, préparation à la production en Asie.",
      title: "Planifier une consultation",
      subtitle:
        "Parlez-nous de votre chaîne d'approvisionnement, nous reviendrons vers vous sous un jour ouvré.",
      fieldName: "Nom",
      fieldEmail: "Email",
      fieldCompany: "Nom de l'entreprise",
      fieldMessage: "Message",
      messagePlaceholder: "Quels défis fournisseurs rencontrez-vous ?",
      submitting: "Envoi en cours...",
      submit: "Demander une consultation",
      requiredError: "Merci de remplir tous les champs.",
      genericError: "Une erreur est survenue. Merci de réessayer dans un instant.",
      successTitle: "Message reçu",
      successBody: "Merci,",
      successBodyMid: "Nous avons envoyé une confirmation à",
      successBodyEnd: "et reviendrons vers vous rapidement.",
    },
    portfolio: {
      back: "Retour au portfolio",
      challenge: "Le défi",
      approach: "Notre approche",
      results: "Résultats",
      ctaTitle: "Confronté à des risques fournisseurs similaires ?",
      ctaButton: "Planifier une consultation",
      comingSoon: "Description du projet à venir.",
    },
    testimonials: {
      title: "Témoignages et recommandations professionnelles",
      subtitle: "Les retours de clients et d’anciens responsables.",
    },
    about: {
      metaTitle: "À propos du fondateur",
      metaDescription:
        "Antoine Guilbaud, fondateur de LEANOVEX : 20 ans d'expérience en direction industrielle et opérations en Europe et en Asie du Sud-Est.",
      name: "Antoine Guilbaud",
      role: "Fondateur & Consultant, LEANOVEX",
      paragraph1:
        "Antoine Guilbaud est responsable industriel et opérations avec 20 ans d'expérience dans la gestion d'écosystèmes industriels complexes en Europe et en Asie du Sud-Est. Son parcours a couvert l'automobile, l'aéronautique, l'électronique, le dispositif médical et les biens de consommation, toujours avec le même objectif : monter en cadence la production, stabiliser la qualité, et faire le lien entre les exigences d'ingénierie et l'exécution industrielle.",
      paragraph2:
        "En vingt ans, il a conçu des processus d'assemblage pour une nouvelle usine automobile, mené des chantiers d'amélioration Lean sur un programme aéronautique majeur, dirigé l'ingénierie et les systèmes qualité d'une usine électronique de grande envergure, transféré une ligne de production de dispositifs médicaux vers une nouvelle usine, et piloté la qualité industrielle et l'introduction de nouveaux produits pour un fabricant mondial d'électronique grand public, à travers plusieurs usines en Asie du Sud-Est.",
      paragraph3:
        "Il a fondé LEANOVEX en 2014 pour apporter cette même combinaison de méthodologie rigoureuse et standardisée et d'expérience terrain aux entreprises qui sourcent et fabriquent en Asie. Il est auditeur interne certifié ISO 9001, et un fervent défenseur du Lean, de l'Agile et de la prise de décision fondée sur la donnée.",
      ctaTitle: "Face à un risque fournisseur ou industriel en Asie ?",
      ctaButton: "Planifier une consultation",
    },
  },
  de: {
    nav: {
      about: "Über uns",
      signIn: "Bereits Kunde? Anmelden",
      welcomeBack: "Willkommen zurück,",
      signOut: "Abmelden",
    },
    footer: {
      tagline: "Lieferantenqualitätsaudits und Beschaffungsrisikoberatung in Asien",
      rights: "Alle Rechte vorbehalten.",
    },
    authPages: {
      signInTitle: "Anmelden",
      signInBody: "Melden Sie sich sicher über unseren Authentifizierungsdienst an.",
      signInButton: "Weiter zur Anmeldung",
      registerTitle: "Konto erstellen",
      registerBody: "Erstellen Sie Ihr Konto sicher über unseren Authentifizierungsdienst.",
      registerButton: "Weiter zur Registrierung",
    },
    home: {
      metaTitle: "Industrielle Unterstützung in Engineering und Lieferantenqualität in Asien",
      metaDescription:
        "Unabhängige industrielle Unterstützung in Engineering, Fertigung und Lieferantenqualität für internationale Unternehmen in Asien.",
      heroTitle: "Lieferantenrisiken in Asien beherrschen",
      heroSubtitle:
        "Ihr lokaler und unabhängiger Partner in Asien zur Reduzierung Ihrer Fertigungsrisiken",
      scheduleConsultation: "Beratungsgespräch vereinbaren",
      downloadGuide: "Kostenlosen Leitfaden herunterladen",
      pillarsTitle: "Vier Säulen der Lieferantenrisikokontrolle",
      pillarsSubtitle:
        "Ein strukturierter Ansatz für den gesamten Lieferantenlebenszyklus - von der Auswahl bis zur Stabilisierung.",
      years: "20 Jahre",
      yearsSub: "Industrieerfahrung",
      factories: "Regionale Expertise",
      factoriesSub: "in Südostasien",
      trustedBy:
        "Vertraut von Unternehmenseinkäufern, Sourcing-Managern, E-Commerce-Marken, Importeuren und Distributoren",
      portfolioTitle: "Ausgewählte Projekte",
      portfolioSubtitle: "Vertraut von führenden Marken und Herstellern",
      ctaTitle: "Bereit, Ihre Lieferkette zu stärken?",
    },
    wheel: {
      clickPillar: "Klicken Sie auf eine Säule, um Details anzuzeigen",
    },
    pillars: {
      "supplier-selection": {
        title: "Lieferantenauswahl",
        tagline: "Vermeiden Sie die Wahl des falschen Lieferanten",
        items: ["Werksprüfung vor Ort", "Unterstützung bei RFQs", "HSE-/ESG-Konformitätsprüfung"],
      },
      "production-readiness": {
        title: "Produktionsbereitschaft",
        tagline: "Sichern Sie einen erfolgreichen Produktionsanlauf",
        items: [
          "Lokale NPI-Unterstützung",
          "Begleitung der Pilotproduktion",
          "Run-at-Rate-Validierung",
        ],
      },
      "monitoring-improvement": {
        title: "Überwachung & Verbesserung",
        tagline: "Erkennen Sie Risiken, bevor sie eskalieren",
        items: ["Regelmäßige Lieferantenaudits", "KPI-Überwachung", "ESG-Prüfungen"],
      },
      "crisis-recovery": {
        title: "Krise & Stabilisierung",
        tagline: "Lösen Sie Lieferantenprobleme schnell",
        items: [
          "Ursachenanalyse",
          "Unterstützung bei der Lieferantenstabilisierung",
          "Überprüfung von Korrekturmaßnahmen",
        ],
      },
    },
    auditGuide: {
      metaTitle: "Kostenloser Leitfaden: 10 Warnsignale beim Lieferantensourcing in Thailand",
      metaDescription: "Kostenloser Leitfaden zur Lieferantenqualifizierung: zehn Warnsignale, Nachweise, Vor-Ort-Prüfungen und Entscheidungshilfe für die Beschaffung in Thailand.",
      eyebrow: "Kostenloser Leitfaden für Qualitätsaudits",
      title: "10 Warnsignale beim Sourcing von Lieferanten in Thailand",
      subtitle: "Ein achtseitiger Praxisleitfaden für Verantwortliche in Fertigung, Einkauf und Qualität: zehn Warnsignale, konkrete Nachweise, Auditfragen und eine Entscheidungshilfe zur Lieferantenqualifizierung.",
      years: "20 Jahre",
      yearsSub: "Industrieerfahrung",
      factories: "Regionale Expertise",
      factoriesSub: "in Südostasien",
      getGuideCta: "Kostenlosen Leitfaden erhalten",
      insideTitle: "Das erwartet Sie im Leitfaden",
      insideSubtitle: "Für jedes Warnsignal erfahren Sie, welche Nachweise Sie prüfen, wie Sie Aussagen des Lieferanten testen, wann Sie innehalten und wie Sie Folgemaßnahmen festhalten. Mit druckbarem Qualifizierungsbogen.",
      redFlags: [
        "Unrealistische Lieferzeitversprechen",
        "Widersprüchliche Produktionsdaten",
        "Unkontrollierte Untervergabe",
        "Begrenzter Zugang zu technischen Teams",
        "Qualitätskontrollen nicht nachgewiesen",
        "Entscheidungen bei einer einzigen Person",
        "Schwache Material- oder Losrückverfolgbarkeit",
        "Sofortige Zustimmung ohne technische Prüfung",
        "Instabile Qualifikation und Personalbesetzung",
        "Druck zu zu frühen Großbestellungen",
      ],
      formTitle: "Kostenlosen Leitfaden anfordern",
      formSubtitle: "Geben Sie Ihre Daten ein und wir senden den Leitfaden direkt an Ihr Postfach.",
      fieldName: "Name",
      fieldEmail: "E-Mail",
      fieldCompany: "Unternehmen",
      fieldPhone: "Telefon",
      optional: "(optional)",
      submitting: "Wird gesendet...",
      submit: "Kostenlosen Leitfaden erhalten",
      requiredError: "Bitte geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihr Unternehmen an.",
      genericError: "Etwas ist schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.",
      successTitle: "Alles erledigt!",
      successBody: "Prüfen Sie Ihr Postfach unter",
      successBodyEnd: "Ihr kostenloser Leitfaden ist unterwegs.",
      ctaTitle: "Bereit für ein professionelles Lieferantenaudit?",
      ctaBody:
        "Ich unterstütze Sie bei der Bewertung Ihrer Lieferanten, um Risiken zu erkennen, bevor daraus Probleme entstehen.",
      ctaButton: "Beratungsgespräch vereinbaren",
    },
    contact: {
      metaTitle: "Beratungsgespräch für ein Lieferantenaudit vereinbaren",
      metaDescription:
        "Sprechen Sie mit unseren Experten für Lieferantenqualität und Beschaffungsrisiken über Werksaudits, Lieferantenauswahl und Produktionsbereitschaft in Asien.",
      title: "Beratungsgespräch vereinbaren",
      subtitle:
        "Erzählen Sie uns kurz von Ihrer Lieferkette. Wir melden uns innerhalb eines Werktags bei Ihnen.",
      fieldName: "Name",
      fieldEmail: "E-Mail",
      fieldCompany: "Unternehmen",
      fieldMessage: "Nachricht",
      messagePlaceholder: "Vor welchen Herausforderungen stehen Sie bei Ihren Lieferanten?",
      submitting: "Wird gesendet...",
      submit: "Beratung anfragen",
      requiredError: "Bitte füllen Sie alle Felder aus.",
      genericError: "Etwas ist schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.",
      successTitle: "Nachricht erhalten",
      successBody: "Vielen Dank,",
      successBodyMid: "Wir haben eine Bestätigung gesendet an",
      successBodyEnd: "und melden uns in Kürze bei Ihnen.",
    },
    portfolio: {
      back: "Zurück zum Portfolio",
      challenge: "Die Herausforderung",
      approach: "Unser Ansatz",
      results: "Ergebnisse",
      ctaTitle: "Stehen Sie vor ähnlichen Lieferantenrisiken?",
      ctaButton: "Beratungsgespräch vereinbaren",
      comingSoon: "Projektbeschreibung folgt in Kürze.",
    },
    testimonials: {
      title: "Kundenstimmen und berufliche Empfehlungen",
      subtitle: "Rückmeldungen von Kunden und früheren Vorgesetzten.",
    },
    about: {
      metaTitle: "Über den Gründer",
      metaDescription:
        "Antoine Guilbaud, Gründer von LEANOVEX: 20 Jahre Führungserfahrung in Fertigung und Betrieb in Europa und Südostasien.",
      name: "Antoine Guilbaud",
      role: "Gründer & Berater, LEANOVEX",
      paragraph1:
        "Antoine Guilbaud ist eine erfahrene Führungskraft in Fertigung und Betrieb mit 20 Jahren Erfahrung in der Steuerung komplexer Werkslandschaften in Europa und Südostasien. Seine Tätigkeit umfasst die Automobil-, Luftfahrt-, Elektronik-, Medizintechnik- und Konsumgüterindustrie - stets mit demselben Ziel: Produktionsanläufe skalieren, Qualität stabilisieren und die Lücke zwischen technischen Anforderungen und Fertigungsumsetzung schließen.",
      paragraph2:
        "In zwei Jahrzehnten entwickelte er Montageprozesse für ein neues Automobilwerk, leitete Lean-Manufacturing-Verbesserungen in einem großen Flugzeugprogramm, verantwortete Engineering- und Qualitätssysteme eines großen Elektronikwerks, verlagerte eine Medizintechnik-Produktionslinie in ein neues Werk und leitete Fertigungsqualität sowie Neuprodukteinführungen für einen globalen Hersteller von Unterhaltungselektronik in mehreren Werken Südostasiens.",
      paragraph3:
        "2014 gründete er LEANOVEX, um Unternehmen, die in Asien beschaffen und produzieren, dieselbe Verbindung aus rigoroser, standardisierter Methodik und praktischer Werkserfahrung anzubieten. Er ist zertifizierter interner Auditor nach ISO 9001 und ein überzeugter Verfechter von Lean, Agile und datenbasierten Entscheidungen.",
      ctaTitle: "Lieferanten- oder Fertigungsrisiken in Asien?",
      ctaButton: "Beratungsgespräch vereinbaren",
    },
  },
};
