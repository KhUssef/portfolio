import type { Text } from "@/lib/i18n";

export type Experience = {
  role: Text;
  company: string;
  period: Text;
  highlights: Text[];
  tags: Text[];
};

export const experience: Experience[] = [
  {
    role: { en: "Backend Developer", fr: "Développeur backend" },
    company: "Melyn",
    period: { en: "May 2026 - Present", fr: "Mai 2026 - Aujourd'hui" },
    highlights: [
      {
        en: "Building backend services and REST APIs in .NET for a government licensing platform for healthcare professionals, which covers the full lifecycle from eligibility and exams to payment, licence issuance, renewals and continuing education.",
        fr: "Développement de services backend et d'API REST en .NET pour une plateforme gouvernementale d'autorisation d'exercice des professionnels de santé, couvrant tout le cycle : éligibilité, examens, paiement, délivrance et renouvellement des licences, formation continue.",
      },
      {
        en: "Integrated the platform with external national and industry systems: digital identity sign-in, an online payment gateway, an international exam provider, and a primary-source credential verification service.",
        fr: "Intégration de la plateforme avec des systèmes nationaux et sectoriels externes : connexion par identité numérique, passerelle de paiement en ligne, organisme d'examens international et service de vérification des diplômes à la source.",
      },
      {
        en: "Wrote the technical analysis for the credential verification integration, comparing two integration models on document integrity, webhook synchronisation and fit with the existing officer review workflow.",
        fr: "Rédaction de l'analyse technique de l'intégration de vérification des diplômes, comparant deux modèles d'intégration sur l'intégrité des documents, la synchronisation par webhooks et l'adéquation avec le processus de revue existant.",
      },
      {
        en: "Built the CI/CD pipeline on GitHub Actions: secret and vulnerable-dependency scanning, enforced formatting, warnings-as-errors release builds, automated tests, database migrations, and versioned deployments over SSH with health checks.",
        fr: "Mise en place du pipeline CI/CD sur GitHub Actions : détection de secrets et de dépendances vulnérables, formatage imposé, builds de release avec avertissements traités comme erreurs, tests automatisés, migrations de base de données et déploiements versionnés via SSH avec health checks.",
      },
      {
        en: "Ship releases to the development and UAT environments, taking features through to the client's user acceptance testing.",
        fr: "Livraison des versions sur les environnements de développement et de recette (UAT), jusqu'aux tests d'acceptation par le client.",
      },
    ],
    tags: [
      ".NET",
      "C#",
      { en: "REST APIs", fr: "API REST" },
      "GitHub Actions",
      "CI/CD",
      { en: "Third-party integrations", fr: "Intégrations tierces" },
    ],
  },
  {
    role: {
      en: "AI Software Engineering Intern",
      fr: "Stagiaire ingénieur logiciel IA",
    },
    company: "WeeFizz",
    period: { en: "Jun 2025 - Aug 2025", fr: "Juin 2025 - Août 2025" },
    highlights: [
      {
        en: "Designed and shipped production REST APIs in NestJS and a cross-platform Flutter mobile app, owning end-to-end testing, system integration and technical documentation.",
        fr: "Conception et mise en production d'API REST en NestJS et d'une application mobile multiplateforme en Flutter, avec la responsabilité des tests de bout en bout, de l'intégration système et de la documentation technique.",
      },
      {
        en: "Built a fabric identification model on a DenseNet backbone that classifies an image patch by patch and averages the predictions into a ranked top-5 of fabric types with confidence scores.",
        fr: "Création d'un modèle d'identification de tissus sur une base DenseNet, qui classe une image patch par patch et moyenne les prédictions en un top 5 des types de tissus avec scores de confiance.",
      },
      {
        en: "Engineered a computer vision pipeline in OpenCV that detects garment pattern pieces in scanned images, using adaptive thresholding for uneven lighting and shape analysis to strip arrows and annotations, then returns each piece's outline and dimensions through a FastAPI service.",
        fr: "Conception d'un pipeline de vision par ordinateur en OpenCV qui détecte les pièces de patrons de vêtements dans des images scannées, avec un seuillage adaptatif pour l'éclairage irrégulier et une analyse de formes pour retirer flèches et annotations, puis renvoie le contour et les dimensions de chaque pièce via un service FastAPI.",
      },
      {
        en: "Automated dataset acquisition and annotation at scale with web scraping pipelines feeding model training.",
        fr: "Automatisation à grande échelle de la collecte et de l'annotation des jeux de données grâce à des pipelines de web scraping alimentant l'entraînement des modèles.",
      },
    ],
    tags: ["NestJS", "Flutter", "TensorFlow", "DenseNet", "OpenCV", "FastAPI", "Python"],
  },
];
