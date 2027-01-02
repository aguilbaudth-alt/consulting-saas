import type { LocalizedText } from "./portfolio";

export interface Testimonial {
  name: string | LocalizedText;
  title: string | LocalizedText;
  company: string;
  photo: string;
  quote: LocalizedText;
  projectSlug?: string;
  companyLogo?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Tristan Lecomte",
    title: { en: "Founder", fr: "Fondateur", de: "Gründer" },
    company: "PUR",
    photo: "/testimonials/pur.jpg",
    quote: {
      en: "LEANOVEX shows the highest degree of professionalism, dedication, and result-oriented work. With a strong focus on key priorities and great team spirit, we loved collaborating with them on several missions for our key clients, where LEANOVEX always delivered best-in-class results.",
      fr: "LEANOVEX fait preuve du plus haut niveau de professionnalisme, d'engagement et d'un travail orienté résultats. Avec une forte capacité à prioriser et un véritable esprit d'équipe, nous avons adoré collaborer avec eux sur plusieurs missions pour nos clients clés, où LEANOVEX a toujours livré des résultats de tout premier ordre.",
      de: "LEANOVEX zeichnet sich durch höchste Professionalität, großes Engagement und eine konsequente Ergebnisorientierung aus. Mit klarem Fokus auf die wichtigsten Prioritäten und ausgeprägtem Teamgeist haben wir bei mehreren Projekten für unsere Schlüsselkunden sehr gern zusammengearbeitet. LEANOVEX lieferte dabei stets erstklassige Ergebnisse.",
    },
  },
  {
    name: "Steve Polaski",
    title: { en: "Business Executive", fr: "Dirigeant", de: "Geschäftsführer" },
    company: "Driessen",
    photo: "/testimonials/driessen-steve.jpg",
    quote: {
      en: "LEANOVEX helped us achieve an important breakthrough within our CNC Engineering Operation. They played a key role in creating lasting improvements and engaging people across the organization. I would highly recommend LEANOVEX for any consulting work in this area.",
      fr: "LEANOVEX nous a aidés à réaliser une avancée importante dans notre activité d'ingénierie CNC. Ils ont joué un rôle clé dans la création d'améliorations durables et l'implication de toute l'organisation. Je recommande vivement LEANOVEX pour tout besoin de conseil dans ce domaine.",
      de: "LEANOVEX hat uns dabei unterstützt, einen wichtigen Durchbruch in unserem CNC-Engineering zu erzielen. Das Team spielte eine entscheidende Rolle bei der Umsetzung nachhaltiger Verbesserungen und der Einbindung der gesamten Organisation. Für Beratungsprojekte in diesem Bereich kann ich LEANOVEX uneingeschränkt empfehlen.",
    },
  },
  {
    name: "Greg Carmer",
    title: "",
    company: "Driessen",
    photo: "/testimonials/driessen-greg.jpg",
    quote: {
      en: "LEANOVEX provides a great service. Their ability to understand our specific needs and bring the team to a good resolution really stands out. Overall, a pleasant experience.",
      fr: "LEANOVEX offre un excellent service. Leur capacité à comprendre nos besoins spécifiques et à mener l'équipe vers une bonne résolution se démarque vraiment. Une expérience globalement très positive.",
      de: "LEANOVEX bietet einen hervorragenden Service. Besonders beeindruckend ist die Fähigkeit, unsere spezifischen Anforderungen zu verstehen und das Team zu einer tragfähigen Lösung zu führen. Insgesamt eine sehr positive Erfahrung.",
    },
  },
  {
    name: "Sylvain Blin",
    title: {
      en: "Industrial Site / Project Direction",
      fr: "Direction de site industriel / projet",
      de: "Leitung Industriestandort / Projekte",
    },
    company: "Renault Nissan",
    photo: "/testimonials/renault-nissan.jpg",
    quote: {
      en: "Our LEANOVEX engineer was a very effective partner, showing great skill and professional rigor on every topic he managed. Trust and professionalism are two qualities I valued highly working with him.",
      fr: "L'ingénieur LEANOVEX s'est révélé un partenaire très efficace, faisant preuve de grandes compétences et d'une rigueur professionnelle sur chaque sujet traité. La confiance et le professionnalisme sont deux qualités que j'ai particulièrement appréciées chez lui.",
      de: "Der Ingenieur von LEANOVEX war ein äußerst effektiver Partner und überzeugte bei jedem betreuten Thema durch hohe Kompetenz und professionelle Sorgfalt. Vertrauen und Professionalität waren zwei Eigenschaften, die ich in der Zusammenarbeit besonders geschätzt habe.",
    },
  },
  {
    name: "Xavier Sustersic",
    title: { en: "Managing Director at the time", fr: "Directeur général à l’époque", de: "Damals Geschäftsführer" },
    company: "Suturex & Renodex",
    photo: "/testimonials/xavier-sustersic.jpg",
    projectSlug: "b-braun",
    companyLogo: "/testimonials/suturex-original-logo.jpg",
    quote: {
      en: "After working closely with Antoine for 18 months, Xavier praised his technical expertise and leadership in developing a new surgical-needle washing line in Thailand, delivered with attention to quality and schedule. He also highlighted Antoine’s collaboration with the Thai production team to establish quality instructions throughout manufacturing and recommended him without reservation.",
      fr: "Après 18 mois de collaboration directe, Xavier souligne l’expertise technique et le pilotage d’Antoine dans le développement d’une nouvelle ligne de lavage d’aiguilles chirurgicales en Thaïlande, avec une attention particulière à la qualité et aux délais. Il met également en avant sa collaboration avec l’équipe thaïlandaise pour définir les instructions qualité à chaque étape de fabrication et le recommande sans réserve.",
      de: "Nach 18 Monaten enger Zusammenarbeit würdigt Xavier Antoines technische Kompetenz und Projektleitung bei der Entwicklung einer neuen Reinigungslinie für chirurgische Nadeln in Thailand, mit besonderem Augenmerk auf Qualität und Termine. Er hebt auch die Zusammenarbeit mit dem thailändischen Produktionsteam bei der Einführung von Qualitätsanweisungen für sämtliche Fertigungsschritte hervor und empfiehlt Antoine ohne Vorbehalt.",
    },
  },
  {
    name: "Christian Narváez",
    title: { en: "General Manager at the time", fr: "Directeur général à l’époque", de: "Damals Geschäftsführer" },
    company: "Datamars Thailand",
    photo: "/testimonials/christian-narvaez.jpg",
    projectSlug: "datamars",
    quote: {
      en: "Christian described Antoine as highly motivated, proactive and dependable. He highlighted his leadership of the engineering team responsible for new product implementation, process control and maintenance, as well as his role as a trusted point of contact for internal and external stakeholders. He recommended Antoine for engineering leadership roles.",
      fr: "Christian souligne la motivation, la proactivité et la fiabilité d’Antoine. Il met en avant sa direction de l’équipe d’ingénierie chargée de l’industrialisation des nouveaux produits, de la maîtrise des procédés et de la maintenance, ainsi que son rôle de référent auprès des interlocuteurs internes et externes. Il le recommande pour des fonctions de responsabilité en ingénierie.",
      de: "Christian hebt Antoines hohe Motivation, Eigeninitiative und Zuverlässigkeit hervor. Er würdigt seine Leitung des Engineering-Teams für die Einführung neuer Produkte, Prozesskontrolle und Instandhaltung sowie seine Rolle als zentraler Ansprechpartner für interne und externe Beteiligte. Er empfiehlt Antoine für verantwortungsvolle Führungsaufgaben im Engineering.",
    },
  },
];
