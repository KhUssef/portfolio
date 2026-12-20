import type { Localized, Text } from "@/lib/i18n";

// The three domains the portfolio is organised around. The projects section filters by these.
export type Domain = "Agentic AI" | "Machine Learning" | "Backend";

export const domains: Domain[] = ["Agentic AI", "Machine Learning", "Backend"];

// Display name of each domain per locale.
export const domainLabels: Record<Domain, Localized> = {
  "Agentic AI": { en: "Agentic AI", fr: "IA agentique" },
  "Machine Learning": { en: "Machine Learning", fr: "Machine Learning" },
  Backend: { en: "Backend", fr: "Backend" },
};

// A UI capture of the running project. Files live in public/screenshots/;
// width and height are the intrinsic pixel dimensions of the file.
export type Screenshot = {
  src: string;
  alt: Text;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: Text;
  domain: Domain;
  year: string;
  summary: Text;
  highlights: Text[];
  tags: string[];
  screenshots?: Screenshot[];
  repo?: string;
  demo?: string;
  featured: boolean;
};

// Each entry renders the project cards. Add a project by adding an object here - never
// hardcode a project in a component.
export const projects: Project[] = [
  {
    slug: "insight-agent",
    name: "Insight Agent",
    domain: "Agentic AI",
    year: "2026",
    summary: {
      en: "An agentic AI data analyst built on the Model Context Protocol: ask a question about a dataset in plain English and the agent plans, runs SQL, and draws charts in a tool-use loop until it can answer with evidence.",
      fr: "Un analyste de données à base d'IA agentique construit sur le Model Context Protocol : posez une question en langage naturel sur un jeu de données, et l'agent planifie, exécute du SQL et trace des graphiques dans une boucle d'appels d'outils jusqu'à pouvoir répondre preuves à l'appui.",
    },
    highlights: [
      {
        en: "MCP end to end: a standalone MCP server exposes schema inspection, read-only SQL, and chart tools, and the agent host consumes them over the protocol - the same server plugs into Claude Desktop or Cursor.",
        fr: "MCP de bout en bout : un serveur MCP autonome expose l'inspection de schéma, du SQL en lecture seule et des outils de graphiques, que l'hôte de l'agent consomme via le protocole - le même serveur se branche sur Claude Desktop ou Cursor.",
      },
      {
        en: "Plan-call-observe loop written from scratch with no agent framework, with a read-only SQL guard enforced by parsing rather than by trusting the model.",
        fr: "Boucle planifier-appeler-observer écrite de zéro sans framework d'agents, avec une garde SQL en lecture seule imposée par analyse syntaxique plutôt que par confiance dans le modèle.",
      },
      {
        en: "Multi-format ingestion (CSV, Excel, TXT/TSV, JSON, Parquet) into DuckDB, with folder-bound chats so each conversation sees only its own tables.",
        fr: "Ingestion multi-format (CSV, Excel, TXT/TSV, JSON, Parquet) dans DuckDB, avec des conversations liées à un dossier pour que chacune ne voie que ses propres tables.",
      },
      {
        en: "React web UI streams the run live over Server-Sent Events: execution trace per LLM round, live SQL, charts as they render, and per-run token and effort accounting.",
        fr: "L'interface web React diffuse l'exécution en direct via Server-Sent Events : trace d'exécution par tour de LLM, SQL en direct, graphiques au fil du rendu, et décompte des tokens et de l'effort par exécution.",
      },
      {
        en: "Rubric-based eval harness scores the agent on a fixed question set; 148 tests run without a network or API key, lint and type checks clean, CI on GitHub Actions.",
        fr: "Un banc d'évaluation à grille note l'agent sur un jeu de questions fixe ; 148 tests s'exécutent sans réseau ni clé d'API, lint et vérification de types sans erreur, CI sur GitHub Actions.",
      },
    ],
    tags: ["Python", "MCP", "DuckDB", "FastAPI", "SSE", "React", "DeepSeek", "pytest"],
    screenshots: [
      {
        src: "/screenshots/insight-agent-workspace.png",
        alt: {
          en: "Insight Agent workspace answering a question about a dataset: chat history and data folder on the left, and an answer with a dataset summary table and monthly activity breakdown on the right.",
          fr: "Espace de travail d'Insight Agent répondant à une question sur un jeu de données : historique des conversations et dossier de données à gauche, réponse avec un tableau récapitulatif du jeu de données et une répartition mensuelle de l'activité à droite.",
        },
        width: 1581,
        height: 829,
      },
      {
        src: "/screenshots/insight-agent-trace.png",
        alt: {
          en: "Insight Agent execution trace: the agent inspects the table schema, states its intent, then runs three SQL queries in sequence with row counts and timings.",
          fr: "Trace d'exécution d'Insight Agent : l'agent inspecte le schéma de la table, énonce son intention, puis exécute trois requêtes SQL à la suite avec le nombre de lignes et les durées.",
        },
        width: 1021,
        height: 703,
      },
    ],
    repo: "https://github.com/KhUssef/insight-agent",
    featured: true,
  },
  {
    slug: "quantumboard",
    name: "QuantumBoard",
    domain: "Agentic AI",
    year: "2026",
    summary: {
      en: "A blackboard multi-agent system that turns a natural-language goal into a verified quantum circuit, debugging itself until the measured distribution matches the spec.",
      fr: "Un système multi-agents à tableau noir (blackboard) qui transforme un objectif en langage naturel en circuit quantique vérifié, en se corrigeant jusqu'à ce que la distribution mesurée corresponde à la spécification.",
    },
    highlights: [
      {
        en: "Blackboard architecture: specialist agents (decomposition, synthesis, optimisation, verification) never call each other, they contribute incrementally to a shared circuit state while a controller decides who acts next.",
        fr: "Architecture blackboard : les agents spécialisés (décomposition, synthèse, optimisation, vérification) ne s'appellent jamais entre eux, ils enrichissent progressivement un état de circuit partagé tandis qu'un contrôleur décide qui agit ensuite.",
      },
      {
        en: "Circuit construction and execution with Qiskit against the IBM Quantum backend, including oracle construction and transpilation for real device topologies.",
        fr: "Construction et exécution de circuits avec Qiskit sur le backend IBM Quantum, y compris la construction d'oracles et la transpilation pour les topologies de machines réelles.",
      },
      {
        en: "Self-verifying loop with statistical verification (total variation distance), a livelock guard, and run budgets.",
        fr: "Boucle auto-vérifiante avec vérification statistique (distance de variation totale), garde anti-livelock et budgets d'exécution.",
      },
      {
        en: "FastAPI and Server-Sent Events stream the blackboard live to a React frontend.",
        fr: "FastAPI et Server-Sent Events diffusent le tableau en direct vers un frontend React.",
      },
      {
        en: "Blackboard pattern implemented from scratch, with no LangChain or LangGraph.",
        fr: "Patron blackboard implémenté de zéro, sans LangChain ni LangGraph.",
      },
    ],
    tags: ["Python", "Multi-agent", "Qiskit", "IBM Quantum", "FastAPI", "SSE", "React", "Pydantic", "Docker"],
    screenshots: [
      {
        src: "/screenshots/quantumboard.png",
        alt: {
          en: "QuantumBoard run for the goal 'create a bell state on 2 qubits': the shared blackboard compares theory, simulator, and hardware distributions per basis state, marked VERIFIED, next to the spec sheet and generated QASM 3 circuit.",
          fr: "Exécution de QuantumBoard pour l'objectif 'create a bell state on 2 qubits' : le tableau partagé compare les distributions théorique, simulée et matérielle par état de base, marquées VERIFIED, à côté de la fiche de spécification et du circuit QASM 3 généré.",
        },
        width: 1828,
        height: 909,
      },
    ],
    repo: "https://github.com/KhUssef/quantumborad",
    featured: true,
  },
  {
    slug: "travel-planner",
    name: {
      en: "Multi-Agent AI Travel Planner",
      fr: "Planificateur de voyage IA multi-agents",
    },
    domain: "Agentic AI",
    year: "2025",
    summary: {
      en: "A multi-agent system that turns a casual travel request into a complete day-by-day itinerary, backed by semantic search over thousands of destinations and enriched with live hotel, flight, and weather data.",
      fr: "Un système multi-agents qui transforme une simple demande de voyage en itinéraire complet jour par jour, appuyé sur une recherche sémantique parmi des milliers de destinations et enrichi de données en direct sur les hôtels, les vols et la météo.",
    },
    highlights: [
      {
        en: "Five specialised agents orchestrated in n8n - request analysis, preference interview, retrieval, recommendation, and planning - each owning one step and handing off to the next.",
        fr: "Cinq agents spécialisés orchestrés dans n8n - analyse de la demande, entretien sur les préférences, recherche, recommandation et planification - chacun responsable d'une étape avant de passer la main au suivant.",
      },
      {
        en: "Offline knowledge pipeline: Wikivoyage scrape, LLM tagging with tourism categories, Qwen embeddings, and a FAISS vector index served through a FastAPI retrieval endpoint.",
        fr: "Pipeline de connaissances hors ligne : scraping de Wikivoyage, étiquetage par LLM en catégories touristiques, embeddings Qwen et index vectoriel FAISS servi par un endpoint de recherche FastAPI.",
      },
      {
        en: "Per-domain RAG agents powered by a DeepSeek LLM, with scheduled Python scraping pipelines (Playwright, BeautifulSoup) continuously harvesting and embedding live travel data.",
        fr: "Agents RAG par domaine propulsés par un LLM DeepSeek, avec des pipelines de scraping Python planifiés (Playwright, BeautifulSoup) qui collectent et vectorisent en continu des données de voyage à jour.",
      },
      {
        en: "Live data layer scrapes Booking.com hotels and attractions with Selenium and pulls flights (SerpAPI) and weather (Open-Meteo) at planning time.",
        fr: "La couche de données en direct récupère hôtels et attractions sur Booking.com avec Selenium, ainsi que les vols (SerpAPI) et la météo (Open-Meteo) au moment de la planification.",
      },
      {
        en: "Orchestration graph restructured for parallel per-city execution to eliminate workflow timeouts.",
        fr: "Graphe d'orchestration restructuré pour une exécution parallèle par ville, éliminant les timeouts du workflow.",
      },
      {
        en: "Webhook acknowledgement plus SSE polling (ACK-Poll) keeps the UI responsive during slow itinerary generation; Next.js frontend with NextAuth authentication and Prisma-backed chat sessions.",
        fr: "Un accusé de réception par webhook combiné à un polling SSE (ACK-Poll) garde l'interface réactive pendant la génération lente des itinéraires ; frontend Next.js avec authentification NextAuth et sessions de conversation stockées via Prisma.",
      },
    ],
    tags: ["n8n", "Python", "FastAPI", "RAG", "FAISS", "DeepSeek", "SerpAPI", "Playwright", "Selenium", "Next.js", "Prisma"],
    screenshots: [
      {
        src: "/screenshots/travel-planner-itinerary.png",
        alt: {
          en: "Travel planner chat presenting a finished 10-day Hakodate itinerary: trip summary with travelers and total estimate, a recommended hotel with reasoning, and an expandable day-by-day plan with weather and daily budget.",
          fr: "Conversation du planificateur présentant un itinéraire de 10 jours à Hakodate : résumé du voyage avec voyageurs et estimation totale, hôtel recommandé avec justification, et programme jour par jour dépliable avec météo et budget quotidien.",
        },
        width: 1810,
        height: 913,
      },
    ],
    repo: "https://github.com/KhUssef/travel-planner",
    featured: true,
  },
  {
    slug: "deepfake-detection",
    name: {
      en: "DeepFake Detection System",
      fr: "Système de détection de deepfakes",
    },
    domain: "Machine Learning",
    year: "2025",
    summary: {
      en: "An end-to-end video deepfake detection pipeline with a web app for upload, real-time inference, and interactive visualisation of frame-level confidence.",
      fr: "Un pipeline complet de détection de deepfakes vidéo, avec une application web pour l'envoi de vidéos, l'inférence en temps réel et la visualisation interactive de la confiance image par image.",
    },
    highlights: [
      {
        en: "Uniform frame sampling with OpenCV, then face detection and spatial normalisation as preprocessing into a fine-tuned EfficientNet classifier.",
        fr: "Échantillonnage uniforme des images avec OpenCV, puis détection de visages et normalisation spatiale en prétraitement d'un classifieur EfficientNet affiné.",
      },
      {
        en: "Confidence-weighted voting across per-frame predictions yields a robust video-level verdict, reducing false positives from isolated frame noise.",
        fr: "Un vote pondéré par la confiance sur les prédictions de chaque image produit un verdict robuste à l'échelle de la vidéo, réduisant les faux positifs dus au bruit d'images isolées.",
      },
      {
        en: "Web application with a Flask backend and a responsive frontend supporting video upload, inference, and visualisation of frame-level confidence scores and detection heatmaps.",
        fr: "Application web avec un backend Flask et un frontend responsive pour l'envoi de vidéos, l'inférence et la visualisation des scores de confiance par image et des cartes de chaleur de détection.",
      },
    ],
    tags: ["Python", "EfficientNet", "TensorFlow", "Keras", "OpenCV", "Flask"],
    repo: "https://github.com/KhUssef/deepfake-detection",
    featured: true,
  },
  {
    slug: "syncflow",
    name: "SyncFlow",
    domain: "Backend",
    year: "2025",
    summary: {
      en: "A real-time collaboration platform with WebSocket rooms, operational conflict resolution, and a full CI/CD pipeline, served to parallel Next.js and Angular frontends.",
      fr: "Une plateforme de collaboration en temps réel avec salons WebSocket, résolution opérationnelle des conflits et pipeline CI/CD complet, servant deux frontends en parallèle, Next.js et Angular.",
    },
    highlights: [
      {
        en: "Node.js backend with WebSocket rooms, operational conflict resolution, and a modular service architecture.",
        fr: "Backend Node.js avec salons WebSocket, résolution opérationnelle des conflits et architecture de services modulaire.",
      },
      {
        en: "MySQL schemas optimised with composite and covering indexes and systematic query profiling for low-latency reads under concurrent write load.",
        fr: "Schémas MySQL optimisés avec des index composites et couvrants et un profilage systématique des requêtes, pour des lectures à faible latence sous charge d'écritures concurrentes.",
      },
      {
        en: "GitHub Actions CI/CD: linting, unit testing, Docker image build, and environment-aware deployment with per-environment secrets.",
        fr: "CI/CD GitHub Actions : lint, tests unitaires, build d'images Docker et déploiement adapté à chaque environnement avec ses propres secrets.",
      },
    ],
    tags: ["Node.js", "Next.js", "Angular", "MySQL", "WebSockets", "GitHub Actions", "Docker"],
    repo: "https://github.com/KhUssef/syncflow",
    featured: true,
  },
];
