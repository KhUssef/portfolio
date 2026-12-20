import type { Text } from "@/lib/i18n";

export type Education = {
  school: Text;
  degree: Text;
  // Omitted when the CV gives a result instead of a date range.
  period?: Text;
};

export const education: Education[] = [
  {
    school: {
      en: "National Institute of Applied Science and Technology (INSAT)",
      fr: "Institut National des Sciences Appliquées et de Technologie (INSAT)",
    },
    degree: {
      en: "Software Engineering Degree (in progress)",
      fr: "Diplôme d'ingénieur en génie logiciel (en cours)",
    },
    period: { en: "Sept 2022 - Present", fr: "Sept. 2022 - Aujourd'hui" },
  },
  {
    school: {
      en: "High School of Zaouia, Ksiba Thrayet",
      fr: "Lycée de Zaouia, Ksiba Thrayet",
    },
    degree: {
      en: "Baccalaureate - Mathematics, 18.05/20",
      fr: "Baccalauréat - Mathématiques, 18,05/20",
    },
  },
];

export const certifications: Text[] = [
  {
    en: "DevOps using Jenkins & Kubernetes",
    fr: "DevOps avec Jenkins et Kubernetes",
  },
  {
    en: "AWS Cloud Practitioner (Beginner)",
    fr: "AWS Cloud Practitioner (débutant)",
  },
];
