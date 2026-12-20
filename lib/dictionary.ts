import type { Locale } from "@/lib/i18n";

// Interface copy (labels, buttons, window titles). Content about Youssef
// lives in data/; this file holds only the chrome around it.
const en = {
  languageName: "English",
  switchLanguage: "Language",
  desktop: "Desktop",
  startMenu: "Start menu",
  start: "start",
  restart: "Restart",
  windows: {
    welcome: "readme.txt",
    projects: "My Projects",
    about: "about.txt",
    skills: "skills.sys",
    experience: "experience.log",
    contact: "Mail",
  },
  fileNotFound: "File not found",
  fileNotFoundBody: "This file does not exist.",
  minimize: (title: string) => `Minimize ${title}`,
  maximize: (title: string) => `Maximize ${title}`,
  restore: (title: string) => `Restore ${title}`,
  close: (title: string) => `Close ${title}`,
  objectCount: (count: number) => `${count} object(s)`,
  boot: {
    version: "version 1.0 - Tunis build",
    lines: [
      "memcheck ............... 640K ok",
      "blackboard.sys ......... loaded",
      "agents.sys ............. loaded",
      "verifier.dll ........... loaded",
      "espresso.drv ........... not found (continuing)",
      "desktop ................ ready",
    ],
    hint: "press nothing to continue",
  },
  welcome: {
    greeting: "Welcome to youssefOS 1.0",
    startWith: "Start with",
    onDesktop: "on the desktop, or read",
    dragHint: "Windows drag by their title bar.",
  },
  about: {
    location: "location",
    email: "email",
  },
  contact: {
    intro: "The fastest way to reach me is email. I read everything and reply quickly.",
    sendMail: "Send mail",
    open: (label: string) => `Open ${label}`,
  },
  project: {
    highlights: "Highlights",
    stack: "Stack",
    viewCode: "View code",
    liveDemo: "Live demo",
  },
  cv: {
    windowTitle: "cv.doc",
    // The downloadable CV in this language.
    pdfHref: "/resume/cv.pdf",
    downloadPdf: "Download PDF",
    backToDesktop: "Back to desktop",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education & Certifications",
    code: "Code:",
  },
  meta: {
    cvTitle: "CV",
  },
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  languageName: "Français",
  switchLanguage: "Langue",
  desktop: "Bureau",
  startMenu: "Menu Démarrer",
  start: "démarrer",
  restart: "Redémarrer",
  windows: {
    welcome: "lisezmoi.txt",
    projects: "Mes projets",
    about: "a-propos.txt",
    skills: "competences.sys",
    experience: "experience.log",
    contact: "Messagerie",
  },
  fileNotFound: "Fichier introuvable",
  fileNotFoundBody: "Ce fichier n'existe pas.",
  minimize: (title: string) => `Réduire ${title}`,
  maximize: (title: string) => `Agrandir ${title}`,
  restore: (title: string) => `Restaurer ${title}`,
  close: (title: string) => `Fermer ${title}`,
  objectCount: (count: number) => `${count} objet(s)`,
  boot: {
    version: "version 1.0 - build Tunis",
    lines: [
      "memcheck ............... 640K ok",
      "blackboard.sys ......... chargé",
      "agents.sys ............. chargé",
      "verifier.dll ........... chargé",
      "espresso.drv ........... introuvable (on continue)",
      "bureau ................. prêt",
    ],
    hint: "n'appuyez sur rien pour continuer",
  },
  welcome: {
    greeting: "Bienvenue sur youssefOS 1.0",
    startWith: "Commencez par",
    onDesktop: "sur le bureau, ou lisez",
    dragHint: "Les fenêtres se déplacent par leur barre de titre.",
  },
  about: {
    location: "lieu",
    email: "e-mail",
  },
  contact: {
    intro:
      "Le plus rapide pour me joindre, c'est l'e-mail. Je lis tout et je réponds vite.",
    sendMail: "Envoyer un e-mail",
    open: (label: string) => `Ouvrir ${label}`,
  },
  project: {
    highlights: "Points clés",
    stack: "Stack",
    viewCode: "Voir le code",
    liveDemo: "Démo en ligne",
  },
  cv: {
    windowTitle: "cv.doc",
    pdfHref: "/resume/cv-fr.pdf",
    downloadPdf: "Télécharger le PDF",
    backToDesktop: "Retour au bureau",
    experience: "Expérience",
    projects: "Projets",
    skills: "Compétences",
    education: "Formation et certifications",
    code: "Code :",
  },
  meta: {
    cvTitle: "CV",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
