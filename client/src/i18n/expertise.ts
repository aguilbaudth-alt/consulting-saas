import type { Language } from "./translations";
import { additionalResources } from "./additionalResources";

export const serviceSlugs = ["supplier-selection", "production-readiness", "supplier-performance", "crisis-recovery"] as const;
export const resourceSlugs = ["supplier-qualification-checklist", "production-readiness-checklist", "manufacturing-transfer-quality", "supplier-capacity-bottleneck", "recurring-supplier-defects", "remote-supplier-governance", "fai-ppap-production-approval", "measurement-system-reliability", "visual-management-kanban", "production-crisis-recovery"] as const;

interface Detail {
  description: string;
  situations: string[];
  approach: string[];
}
interface Resource {
  title: string;
  summary: string;
  steps: { title: string; body: string }[];
}
interface ExpertiseCopy {
  visit: string;
  when: string;
  approach: string;
  resourcesTitle: string;
  allResources: string;
  resourcesSubtitle: string;
  back: string;
  author: string;
  otherServices: string;
  moreResources: string;
  services: Detail[];
  resources: Resource[];
}

export const expertise: Record<Language, ExpertiseCopy> = {
  en: {
    visit: "Explore service", when: "When this service helps", approach: "How we work", resourcesTitle: "Practical manufacturing resources", allResources: "View all resources", resourcesSubtitle: "Ten practical guides for supplier qualification, industrialization, quality improvement and manufacturing performance.", back: "Back to services", author: "By Antoine Guilbaud · Founder, LEANOVEX", otherServices: "Other services", moreResources: "Related resources",
    services: [
      { description: "Independent supplier qualification and factory assessment in Asia, to help international companies make informed sourcing decisions.", situations: ["Evaluating a new manufacturing partner or comparing shortlisted suppliers.", "Validating actual process capability, capacity and quality systems before an order.", "Assessing supplier risk when information is incomplete or inconsistent."], approach: ["Review product requirements, critical characteristics and the proposed manufacturing process.", "Assess the factory on site and compare observed evidence with the supplier’s documentation: equipment, traceability, quality controls, capacity and relevant risks.", "Prioritize gaps, establish a qualification plan with owners and deadlines, and verify critical corrective actions before the next decision."] },
      { description: "Independent industrialization and NPI support in Asia, from process preparation to production validation and ramp-up.", situations: ["Transferring production or launching a new product with an Asian supplier.", "A pilot run is successful, but production at target rate is not yet demonstrated.", "The factory and the engineering team interpret requirements differently."], approach: ["Review drawings, process flow, tooling, inspection methods and critical quality characteristics with the teams.", "Check readiness using real production data, process trials, agreed acceptance criteria and run-at-rate evidence when appropriate.", "Identify open issues, define owners and dates, then follow up to verify the process is stable before scaling."] },
      { description: "Practical supplier quality management, manufacturing performance improvement and operational follow-up for international teams in Asia.", situations: ["Recurring defects or variation create rework, sorting or customer complaints.", "Delivery and productivity targets are missed despite repeated action plans.", "A remote management team needs reliable visibility into actual factory performance."], approach: ["Review the production process, defect data, operating KPIs and incoming or outgoing quality checks.", "Investigate recurring causes with factory teams and agree prioritized corrective actions that can be measured.", "Review the evidence after implementation and track sustained improvement rather than simply closing tasks."] },
      { description: "On-site support for supplier quality, manufacturing and delivery crises in Asia, with structured problem-solving and recovery planning.", situations: ["A serious quality issue threatens a shipment or customer relationship.", "A supplier cannot meet delivery commitments, or output falls below requirements.", "An international team needs an experienced local counterpart to coordinate recovery."], approach: ["Clarify the affected products, lots, commitments and immediate risks with the customer and supplier.", "Agree containment, establish a verified timeline and investigate root causes using process evidence.", "Build a realistic recovery plan, coordinate responsibilities on site, and check effectiveness before closing the issue."] },
    ],
    resources: [
      { title: "Supplier qualification checklist: what to verify before your first order in Asia", summary: "Use observable production evidence, not promises alone, when deciding whether to approve a supplier.", steps: [
        { title: "Confirm the real manufacturing site", body: "Verify which operations are performed on site and which are subcontracted. Ask to see equipment and current production records for a comparable product." },
        { title: "Check capacity and process capability", body: "Compare requested volumes with actual cycle times, available shifts, downtime and bottlenecks. Check the inspection method and evidence for critical characteristics." },
        { title: "Follow an actual production lot", body: "Trace material identification, production records, final inspection and release. Missing or inconsistent lot records are a practical warning sign." },
        { title: "Check who owns corrective action", body: "Ask technical staff to describe a recent problem and the evidence supporting its corrective action. Confirm responsibility, a deadline and how effectiveness is checked." },
        { title: "Make the approval conditional", body: "Record verified strengths, gaps and open questions. Define what evidence is required before a trial order or full production award." },
      ] },
      { title: "Production readiness checklist: before ramping up a new product", summary: "A pilot batch alone does not prove a factory is ready for sustained production. Verify the process, capacity and quality controls together.", steps: [
        { title: "Freeze and communicate the critical requirements", body: "Identify the current drawing, specification, inspection method and acceptance criteria. Confirm that operators and engineers are working to the same revision." },
        { title: "Review the actual process flow", body: "Walk the process from receipt to shipment. Confirm equipment, tooling, operator training, work instructions and inspection points." },
        { title: "Run a representative production trial", body: "Use intended production equipment, people and materials. Record cycle time, yield, downtime, rework and defects, not just the number of finished units." },
        { title: "Validate rate and quality together", body: "Compare trial output with required demand, check bottlenecks and examine quality data for critical characteristics. Agree any remaining qualification steps." },
        { title: "Agree a release decision and follow-up", body: "List open issues with owners and deadlines. Document the conditions under which production may scale, and check the corrective actions after ramp-up." },
      ] },
      ...additionalResources.en,
    ],
  },
  fr: {
    visit: "Découvrir le service", when: "Quand ce service est utile", approach: "Comment nous travaillons", resourcesTitle: "Ressources industrielles pratiques", allResources: "Voir toutes les ressources", resourcesSubtitle: "Dix guides pratiques pour qualifier les fournisseurs, préparer la production, améliorer la qualité et maîtriser les opérations industrielles.", back: "Retour aux services", author: "Par Antoine Guilbaud · Fondateur de LEANOVEX", otherServices: "Autres services", moreResources: "Ressources associées",
    services: [
      { description: "Qualification de fournisseurs et évaluation indépendante des usines en Asie pour éclairer les décisions de sourcing des entreprises internationales.", situations: ["Évaluer un nouveau partenaire industriel ou comparer des fournisseurs présélectionnés.", "Valider les capabilités réelles, la capacité et le système qualité avant de commander.", "Évaluer les risques lorsque les informations sont incomplètes ou incohérentes."], approach: ["Revoir les exigences produit, les caractéristiques critiques et les processus envisagés.", "Évaluer l’usine sur site puis recouper les observations avec les documents : équipements, traçabilité, contrôles qualité, capacité et risques.", "Prioriser les écarts, définir un plan de qualification avec responsables et échéances, puis vérifier les actions correctives critiques avant la décision suivante."] },
      { description: "Accompagnement indépendant de l’industrialisation et du NPI en Asie, de la préparation des processus à la validation et à la montée en cadence.", situations: ["Transférer une production ou lancer un nouveau produit chez un fournisseur asiatique.", "Un lot pilote est réussi, mais la production à la cadence cible n’est pas démontrée.", "L’usine et les équipes d’ingénierie interprètent les exigences différemment."], approach: ["Revoir les plans, le flux de production, les outillages, les méthodes de contrôle et les caractéristiques critiques.", "Vérifier l’état de préparation à l’aide de données réelles, d’essais de production, de critères d’acceptation et de preuves de cadence si nécessaire.", "Identifier les points ouverts, désigner responsables et échéances, puis vérifier la stabilité du processus avant d’augmenter les volumes."] },
      { description: "Gestion concrète de la qualité fournisseurs, amélioration des performances industrielles et suivi opérationnel pour les équipes internationales en Asie.", situations: ["Des défauts ou variations récurrents entraînent retouches, tri ou réclamations.", "Les objectifs de livraison et de productivité ne sont pas atteints malgré les plans d’action.", "Une équipe distante a besoin de visibilité fiable sur les performances réelles."], approach: ["Examiner les processus, données de défauts, indicateurs opérationnels et contrôles qualité.", "Investiguer les causes récurrentes avec les équipes d’usine et convenir d’actions correctives prioritaires et mesurables.", "Vérifier les preuves après mise en œuvre et suivre l’amélioration dans le temps plutôt que de simplement clôturer les actions."] },
      { description: "Soutien sur site lors de crises qualité, production ou livraison en Asie grâce à la résolution structurée des problèmes et à un plan de redressement.", situations: ["Un problème qualité grave menace une expédition ou une relation client.", "Un fournisseur ne peut respecter ses engagements de livraison, ou la cadence est insuffisante.", "Une équipe internationale a besoin d’un relais local expérimenté pour coordonner le redressement."], approach: ["Clarifier avec le client et le fournisseur les produits, lots, engagements et risques immédiats.", "Organiser les mesures conservatoires, établir une chronologie vérifiée et analyser les causes racines à partir des faits.", "Construire un plan de redressement réaliste, coordonner les responsabilités sur site et vérifier l’efficacité avant de clôturer le problème."] },
    ],
    resources: [
      { title: "Checklist de qualification fournisseur : que vérifier avant une première commande en Asie ?", summary: "Appuyez votre décision de qualification sur des preuves de production observables, et pas uniquement sur des promesses.", steps: [
        { title: "Confirmer le véritable site de production", body: "Vérifiez les opérations internes et celles sous-traitées. Demandez à voir les équipements et des enregistrements récents sur un produit comparable." },
        { title: "Vérifier capacité et capabilité", body: "Comparez les volumes demandés aux temps de cycle observés, aux équipes disponibles, aux arrêts et aux goulots. Vérifiez les méthodes de contrôle pour les caractéristiques critiques." },
        { title: "Suivre un lot de production réel", body: "Suivez l’identification matière, les enregistrements de production, le contrôle final et la libération. Des données de traçabilité manquantes ou incohérentes constituent un signal d’alerte." },
        { title: "Vérifier qui pilote les actions correctives", body: "Demandez aux techniciens de décrire un problème récent et les preuves de l’action corrective. Confirmez le responsable, l’échéance et le contrôle d’efficacité." },
        { title: "Conditionner la qualification", body: "Consignez les points forts vérifiés, écarts et questions ouvertes. Définissez les preuves requises avant une commande d’essai ou une attribution complète." },
      ] },
      { title: "Checklist de préparation industrielle : avant la montée en cadence d’un nouveau produit", summary: "Un lot pilote réussi ne démontre pas à lui seul la stabilité de la production. Vérifiez en parallèle processus, capacité et qualité.", steps: [
        { title: "Figer et communiquer les exigences critiques", body: "Identifiez les plans, spécifications, méthodes de contrôle et critères d’acceptation en vigueur. Confirmez que les équipes utilisent la même version." },
        { title: "Revoir le flux de production réel", body: "Parcourez les étapes de la réception à l’expédition. Vérifiez équipements, outillage, formation opérateurs, instructions et points de contrôle." },
        { title: "Effectuer un essai représentatif", body: "Utilisez les matériels, équipements et opérateurs prévus pour la série. Mesurez temps de cycle, rendement, arrêts, retouches et défauts, pas seulement le nombre de pièces." },
        { title: "Valider la cadence et la qualité ensemble", body: "Comparez la sortie de l’essai à la demande, vérifiez les goulots et les données qualité des caractéristiques critiques. Convenez des validations restantes." },
        { title: "Définir la décision de lancement et le suivi", body: "Listez les points ouverts, responsables et échéances. Documentez les conditions de montée en cadence et vérifiez les actions après le lancement." },
      ] },
      ...additionalResources.fr,
    ],
  },
  de: {
    visit: "Leistung entdecken", when: "Wann diese Leistung hilft", approach: "Unsere Vorgehensweise", resourcesTitle: "Praxisnahe Fertigungsressourcen", allResources: "Alle Ressourcen ansehen", resourcesSubtitle: "Zehn praxisnahe Leitfäden zur Lieferantenqualifizierung, Produktionsvorbereitung, Qualität und operativen Leistung.", back: "Zurück zu den Leistungen", author: "Von Antoine Guilbaud · Gründer von LEANOVEX", otherServices: "Weitere Leistungen", moreResources: "Passende Ressourcen",
    services: [
      { description: "Unabhängige Lieferantenqualifizierung und Werksbewertung in Asien für fundierte Beschaffungsentscheidungen internationaler Unternehmen.", situations: ["Einen neuen Fertigungspartner bewerten oder ausgewählte Lieferanten vergleichen.", "Tatsächliche Prozessfähigkeit, Kapazität und Qualitätssysteme vor der Bestellung prüfen.", "Lieferantenrisiken bei unvollständigen oder widersprüchlichen Informationen bewerten."], approach: ["Produktanforderungen, kritische Merkmale und geplante Fertigungsprozesse prüfen.", "Das Werk vor Ort bewerten und Beobachtungen mit Unterlagen zu Ausrüstung, Rückverfolgbarkeit, Qualitätskontrollen, Kapazität und Risiken abgleichen.", "Abweichungen priorisieren, einen Qualifizierungsplan mit Verantwortlichen und Terminen festlegen und kritische Korrekturmaßnahmen vor der nächsten Entscheidung prüfen."] },
      { description: "Unabhängige Unterstützung bei Industrialisierung und NPI in Asien, von der Prozessvorbereitung bis zur Validierung und zum Produktionshochlauf.", situations: ["Eine Produktion verlagern oder ein neues Produkt bei einem asiatischen Lieferanten einführen.", "Eine Pilotserie ist erfolgreich, der Zieltakt jedoch nicht nachgewiesen.", "Das Werk und das Engineering-Team interpretieren Anforderungen unterschiedlich."], approach: ["Zeichnungen, Prozessabläufe, Werkzeuge, Prüfmethoden und kritische Qualitätsmerkmale prüfen.", "Die Produktionsreife anhand realer Daten, Versuche, Abnahmekriterien und gegebenenfalls Taktvalidierung prüfen.", "Offene Punkte, Verantwortliche und Termine festlegen und die Prozessstabilität vor der Skalierung nachverfolgen."] },
      { description: "Praxisnahes Lieferantenqualitätsmanagement, Verbesserung der Fertigungsleistung und operative Nachverfolgung in Asien.", situations: ["Wiederkehrende Fehler oder Schwankungen verursachen Nacharbeit, Sortierung oder Reklamationen.", "Liefer- und Produktivitätsziele werden trotz Maßnahmenplänen verfehlt.", "Ein entferntes Team benötigt zuverlässige Transparenz über die tatsächliche Werksleistung."], approach: ["Produktionsprozess, Fehlerdaten, operative Kennzahlen und Qualitätskontrollen prüfen.", "Wiederkehrende Ursachen mit den Werksteams untersuchen und priorisierte, messbare Korrekturmaßnahmen vereinbaren.", "Nach der Umsetzung die Nachweise prüfen und nachhaltige Verbesserung verfolgen, statt nur Aufgaben abzuhaken."] },
      { description: "Unterstützung vor Ort bei Lieferanten-, Qualitäts-, Produktions- und Lieferkrisen in Asien durch strukturierte Problemlösung und Stabilisierungsplanung.", situations: ["Ein schwerwiegendes Qualitätsproblem gefährdet eine Lieferung oder Kundenbeziehung.", "Ein Lieferant kann Zusagen nicht einhalten oder die Ausbringung ist unzureichend.", "Ein internationales Team benötigt einen erfahrenen lokalen Partner zur Koordination der Stabilisierung."], approach: ["Betroffene Produkte, Chargen, Zusagen und unmittelbare Risiken mit Kunden und Lieferanten klären.", "Sofortmaßnahmen vereinbaren, einen überprüften Ablauf erstellen und Ursachen anhand von Prozessnachweisen untersuchen.", "Einen realistischen Stabilisierungsplan erstellen, Verantwortlichkeiten vor Ort koordinieren und die Wirksamkeit vor dem Abschluss prüfen."] },
    ],
    resources: [
      { title: "Checkliste Lieferantenqualifizierung: Was vor der ersten Bestellung in Asien zu prüfen ist", summary: "Treffen Sie Freigabeentscheidungen auf Grundlage beobachtbarer Produktionsnachweise und nicht allein aufgrund von Zusagen.", steps: [
        { title: "Den tatsächlichen Fertigungsstandort bestätigen", body: "Prüfen Sie, welche Arbeiten vor Ort erfolgen und welche ausgelagert werden. Lassen Sie sich Ausrüstung und aktuelle Produktionsaufzeichnungen eines vergleichbaren Produkts zeigen." },
        { title: "Kapazität und Prozessfähigkeit prüfen", body: "Vergleichen Sie die geforderten Mengen mit realen Zykluszeiten, verfügbaren Schichten, Ausfallzeiten und Engpässen. Prüfen Sie die Messmethoden für kritische Merkmale." },
        { title: "Eine tatsächliche Produktionscharge verfolgen", body: "Verfolgen Sie Materialkennzeichnung, Produktionsaufzeichnungen, Endkontrolle und Freigabe. Fehlende oder widersprüchliche Chargennachweise sind ein Warnsignal." },
        { title: "Verantwortlichkeit für Korrekturmaßnahmen prüfen", body: "Bitten Sie technische Mitarbeiter, ein aktuelles Problem und die Nachweise für dessen Korrektur zu beschreiben. Klären Sie Verantwortlichkeit, Frist und Wirksamkeitsprüfung." },
        { title: "Die Freigabe an Bedingungen knüpfen", body: "Dokumentieren Sie belegte Stärken, Lücken und offene Fragen. Legen Sie die vor einem Probeauftrag oder einer Serienvergabe erforderlichen Nachweise fest." },
      ] },
      { title: "Checkliste Produktionsreife: vor dem Hochlauf eines neuen Produkts", summary: "Eine erfolgreiche Pilotcharge allein beweist keine stabile Serienfertigung. Prüfen Sie Prozess, Kapazität und Qualität gemeinsam.", steps: [
        { title: "Kritische Anforderungen festlegen und kommunizieren", body: "Identifizieren Sie die gültigen Zeichnungen, Spezifikationen, Prüfverfahren und Abnahmekriterien. Stellen Sie sicher, dass die Teams dieselbe Version verwenden." },
        { title: "Den tatsächlichen Prozessablauf prüfen", body: "Gehen Sie den Prozess vom Wareneingang bis zum Versand durch. Prüfen Sie Ausrüstung, Werkzeuge, Schulung, Arbeitsanweisungen und Kontrollpunkte." },
        { title: "Einen repräsentativen Produktionsversuch durchführen", body: "Verwenden Sie die für die Serie vorgesehenen Anlagen, Mitarbeiter und Materialien. Erfassen Sie Zykluszeit, Ausbeute, Stillstand, Nacharbeit und Fehler, nicht nur die Stückzahl." },
        { title: "Takt und Qualität gemeinsam validieren", body: "Vergleichen Sie die Versuchsausbringung mit dem Bedarf, prüfen Sie Engpässe und Qualitätsdaten kritischer Merkmale. Vereinbaren Sie verbleibende Validierungen." },
        { title: "Freigabe und Nachverfolgung vereinbaren", body: "Listen Sie offene Punkte, Verantwortliche und Fristen auf. Dokumentieren Sie die Bedingungen für den Hochlauf und prüfen Sie die Korrekturmaßnahmen danach." },
      ] },
      ...additionalResources.de,
    ],
  },
};
