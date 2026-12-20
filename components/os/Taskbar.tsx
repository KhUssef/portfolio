"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { WindowId, WindowState } from "@/components/os/types";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

type TaskbarProps = {
  locale: Locale;
  windows: WindowState[];
  activeId: WindowId | null;
  startOpen: boolean;
  iconFor: (id: WindowId) => ReactNode;
  titleFor: (id: WindowId) => string;
  onToggleWindow: (id: WindowId) => void;
  onToggleStart: () => void;
};

function Clock({ locale }: { locale: Locale }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString(locale === "fr" ? "fr-FR" : "en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [locale]);

  return (
    <span className="statusbar flex h-7 min-w-16 items-center justify-center px-2 font-mono text-xs">
      {time ?? ""}
    </span>
  );
}

export function Taskbar({
  locale,
  windows,
  activeId,
  startOpen,
  iconFor,
  titleFor,
  onToggleWindow,
  onToggleStart,
}: TaskbarProps) {
  const dict = getDictionary(locale);
  return (
    <div className="bevel-out fixed inset-x-0 bottom-0 z-[6000] flex h-10 items-center gap-1.5 px-1.5">
      <button
        type="button"
        onClick={onToggleStart}
        aria-expanded={startOpen}
        className={`flex h-7 items-center gap-1.5 px-2.5 font-pixel text-xs font-bold ${
          startOpen ? "bevel-in" : "bevel-out active:shadow-[var(--shadow-in)]"
        }`}
      >
        <span className="inline-block h-3 w-3 bg-[var(--color-title-from)]" />
        {dict.start}
      </button>
      <span className="mx-0.5 h-6 w-px bg-[var(--color-chrome-dark)]" />
      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden">
        {windows.map((win) => {
          const isActive = win.id === activeId && !win.minimized;
          return (
            <button
              key={win.id}
              type="button"
              onClick={() => onToggleWindow(win.id)}
              className={`flex h-7 w-40 max-w-40 shrink items-center gap-1.5 px-2 text-left text-xs ${
                isActive ? "bevel-in font-bold" : "bevel-out"
              }`}
            >
              <span className="h-4 w-4 shrink-0">{iconFor(win.id)}</span>
              <span className="truncate">{titleFor(win.id)}</span>
            </button>
          );
        })}
      </div>
      <LanguageSwitch locale={locale} />
      <Clock locale={locale} />
    </div>
  );
}
