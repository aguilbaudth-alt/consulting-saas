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
      en: "Antoine was a very effective partner, showing great skill and professional rigor on every topic he managed. Trust and professionalism are two qualities I valued highly working with him.",
      fr: "Antoine s'est révélé un partenaire très efficace, faisant preuve de grandes compétences et d'une rigueur professionnelle sur chaque sujet traité. La confiance et le professionnalisme sont deux qualités que j'ai particulièrement appréciées chez lui.",
      de: "Antoine war ein äußerst effektiver Partner und überzeugte bei jedem betreuten Thema durch hohe Kompetenz und professionelle Sorgfalt. Vertrauen und Professionalität waren zwei Eigenschaften, die ich in der Zusammenarbeit besonders geschätzt habe.",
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
      en: "As a Quality and Technical Manager, Antoine has especially managed the development of a new washing process line for surgical needles for our new company in Thailand. […] I am very grateful for his contributions to our company and very confident that he has the intelligence, work ethic and communication skills to add value wherever he works. I whole heartedly would, without any reservation, recommend Antoine to you.",
      fr: "En tant que responsable qualité et technique, Antoine a notamment piloté le développement d’une nouvelle ligne de lavage d’aiguilles chirurgicales pour notre nouvelle entreprise en Thaïlande. […] Je lui suis très reconnaissant pour sa contribution à notre entreprise et suis convaincu qu’il possède l’intelligence, l’éthique de travail et les qualités de communication nécessaires pour apporter de la valeur partout où il travaille. Je recommande Antoine de tout cœur, sans aucune réserve.",
      de: "Als Qualitäts- und Technikleiter hat Antoine insbesondere die Entwicklung einer neuen Reinigungslinie für chirurgische Nadeln für unser neues Unternehmen in Thailand geleitet. […] Ich bin ihm für seine Beiträge zu unserem Unternehmen sehr dankbar und bin überzeugt, dass er über die Intelligenz, Arbeitsethik und Kommunikationsfähigkeiten verfügt, um überall einen Mehrwert zu schaffen. Ich empfehle Antoine von ganzem Herzen und ohne jeden Vorbehalt.",
    },
  },
  {
    name: "Christian Narváez",
    title: { en: "General Manager at the time", fr: "Directeur général à l’époque", de: "Damals Geschäftsführer" },
    company: "Datamars Thailand",
    photo: "/testimonials/christian-narvaez.jpg",
    projectSlug: "datamars",
    quote: {
      en: "During his employment, Antoine led the entire Engineering team, which was responsible for New Product Implementations, Process Control and Maintenance. […] Antoine is highly motivated, proactive and very dependable. I recommend Antoine for responsibility engineering roles where I feel confident he would be a highly valuable asset to your organization.",
      fr: "Au cours de son emploi, Antoine a dirigé l’ensemble de l’équipe d’ingénierie, chargée de l’industrialisation des nouveaux produits, de la maîtrise des procédés et de la maintenance. […] Antoine est très motivé, proactif et particulièrement fiable. Je recommande Antoine pour des fonctions à responsabilité en ingénierie et je suis convaincu qu’il constituerait un atout de grande valeur pour votre organisation.",
      de: "Während seiner Tätigkeit leitete Antoine das gesamte Engineering-Team, das für die Einführung neuer Produkte, Prozesskontrolle und Instandhaltung verantwortlich war. […] Antoine ist hoch motiviert, proaktiv und sehr zuverlässig. Ich empfehle Antoine für verantwortungsvolle Positionen im Engineering und bin überzeugt, dass er eine wertvolle Bereicherung für Ihr Unternehmen wäre.",
    },
  },
];
