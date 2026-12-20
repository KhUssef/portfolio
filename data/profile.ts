import type { Text } from "@/lib/i18n";

export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: Text;
  tagline: Text;
  about: Text;
  availability: Text;
  email: string;
  phone: string;
  website: string;
  location: Text;
  socials: SocialLink[];
};

export const profile: Profile = {
  name: "Youssef Khalifa",
  role: { en: "Software Engineer", fr: "Ingénieur logiciel" },
  tagline: {
    en: "I build systems that check their own work: self-verifying multi-agent AI, confidence-weighted ML pipelines, and real-time backends shipped through CI.",
    fr: "Je construis des systèmes qui vérifient leur propre travail : IA multi-agents auto-vérifiante, pipelines de ML pondérés par la confiance, et backends temps réel livrés en CI.",
  },
  about: {
    en: "Final-year software engineering student at INSAT, building multi-agent AI systems and RAG pipelines on top of production backend engineering: LLM orchestration, retrieval services, containerised deployment, and CI/CD. I ship systems end to end, from architecture to running interface.",
    fr: "Élève ingénieur en dernière année de génie logiciel à l'INSAT, je construis des systèmes d'IA multi-agents et des pipelines RAG sur une base solide de développement backend en production : orchestration de LLM, services de recherche, déploiement conteneurisé et CI/CD. Je livre des systèmes de bout en bout, de l'architecture à l'interface en production.",
  },
  availability: {
    en: "Available for a 6-month engineering internship (end-of-studies thesis), February - July 2027.",
    fr: "Disponible pour un stage ingénieur de 6 mois (projet de fin d'études), de février à juillet 2027.",
  },
  email: "khalifayoussef628@gmail.com",
  phone: "+216 50 196 402",
  website: "https://khalifa-youssef.vercel.app",
  location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
  socials: [
    { label: "GitHub", href: "https://github.com/KhUssef" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/youssef-khalifa-840a75217/",
    },
    { label: "Email", href: "mailto:khalifayoussef628@gmail.com" },
  ],
};
