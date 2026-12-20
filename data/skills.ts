import type { Text } from "@/lib/i18n";

export type SkillGroup = {
  // Stable identifier, used as the React key in every locale.
  id: string;
  category: Text;
  items: Text[];
};

// Grouped for the skills section. Renders directly from this array.
export const skills: SkillGroup[] = [
  {
    id: "languages",
    category: { en: "Languages", fr: "Langages" },
    items: ["Python", "TypeScript", "JavaScript", "C#", "Java", "C", "C++"],
  },
  {
    id: "backend",
    category: "Backend",
    items: ["Node.js", "NestJS", "FastAPI", "ASP.NET / .NET", "Spring Boot", "Flask", "PHP"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["Next.js", "React", "Angular"],
  },
  {
    id: "mobile-game",
    category: { en: "Mobile & Game Dev", fr: "Mobile et jeu vidéo" },
    items: ["Flutter", "Unity"],
  },
  {
    id: "databases",
    category: { en: "Databases", fr: "Bases de données" },
    items: [
      "MySQL",
      "PostgreSQL",
      "MSSQL",
      { en: "Indexing strategy", fr: "Stratégie d'indexation" },
      { en: "Triggers", fr: "Triggers" },
      { en: "Stored procedures", fr: "Procédures stockées" },
      { en: "Indexed views", fr: "Vues indexées" },
      "CTEs",
      { en: "Window functions", fr: "Fonctions de fenêtrage" },
    ],
  },
  {
    id: "ai-ml",
    category: { en: "AI / ML", fr: "IA / ML" },
    items: [
      { en: "Multi-agent orchestration", fr: "Orchestration multi-agents" },
      { en: "RAG pipelines", fr: "Pipelines RAG" },
      { en: "Vector DB (FAISS)", fr: "Base vectorielle (FAISS)" },
      "TensorFlow / Keras",
      "EfficientNet",
      "Scikit-learn",
      "OpenCV",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "quantum",
    category: { en: "Quantum", fr: "Quantique" },
    items: [
      "Qiskit",
      "IBM Quantum",
      { en: "Oracle construction", fr: "Construction d'oracles" },
      { en: "Circuit transpilation", fr: "Transpilation de circuits" },
    ],
  },
  {
    id: "automation",
    category: { en: "Automation", fr: "Automatisation" },
    items: ["n8n", "Playwright", "Selenium", "BeautifulSoup", "Firecrawl"],
  },
  {
    id: "devops-cloud",
    category: "DevOps & Cloud",
    items: ["GitHub Actions", "Docker", "Kubernetes", "Jenkins", "AWS"],
  },
];
