import type { ReactNode } from "react";
import { projects } from "@/data/projects";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import type { OpenWindow, WindowId } from "@/components/os/types";
import { projectSlugFromId } from "@/components/os/types";
import {
  AppIcon,
  BriefcaseIcon,
  ChipIcon,
  domainFill,
  FolderIcon,
  MailIcon,
  TextFileIcon,
} from "@/components/os/icons";
import { Welcome } from "@/components/os/apps/Welcome";
import { About } from "@/components/os/apps/About";
import {
  ProjectsFolder,
  projectFileName,
} from "@/components/os/apps/ProjectsFolder";
import { ProjectView } from "@/components/os/apps/ProjectView";
import { Skills } from "@/components/os/apps/Skills";
import { Experience } from "@/components/os/apps/Experience";
import { Contact } from "@/components/os/apps/Contact";

export type WindowMeta = {
  title: string;
  width: number;
  icon: ReactNode;
  render: (open: OpenWindow) => ReactNode;
};

// Central registry: every window id resolves to its chrome (title, icon,
// width) and content in the given locale. Project windows are derived from
// data/projects.ts.
export function getWindowMeta(id: WindowId, locale: Locale): WindowMeta {
  const dict = getDictionary(locale);
  const slug = projectSlugFromId(id);
  if (slug !== null) {
    const project = projects.find((entry) => entry.slug === slug);
    if (!project) {
      return {
        title: dict.fileNotFound,
        width: 320,
        icon: <TextFileIcon />,
        render: () => <p className="p-4">{dict.fileNotFoundBody}</p>,
      };
    }
    return {
      title: projectFileName(project),
      width: 620,
      icon: <AppIcon accent={domainFill[project.domain]} />,
      render: () => <ProjectView project={project} locale={locale} />,
    };
  }

  // Non-project ids are app ids; the cast lets the switch prove exhaustiveness.
  switch (id as Exclude<WindowId, `project:${string}`>) {
    case "welcome":
      return {
        title: dict.windows.welcome,
        width: 400,
        icon: <TextFileIcon />,
        render: (open) => <Welcome open={open} locale={locale} />,
      };
    case "projects":
      return {
        title: dict.windows.projects,
        width: 560,
        icon: <FolderIcon />,
        render: (open) => <ProjectsFolder open={open} locale={locale} />,
      };
    case "about":
      return {
        title: dict.windows.about,
        width: 440,
        icon: <TextFileIcon />,
        render: () => <About locale={locale} />,
      };
    case "skills":
      return {
        title: dict.windows.skills,
        width: 560,
        icon: <ChipIcon />,
        render: () => <Skills locale={locale} />,
      };
    case "experience":
      return {
        title: dict.windows.experience,
        width: 560,
        icon: <BriefcaseIcon />,
        render: () => <Experience locale={locale} />,
      };
    case "contact":
      return {
        title: dict.windows.contact,
        width: 400,
        icon: <MailIcon />,
        render: () => <Contact locale={locale} />,
      };
  }
}
