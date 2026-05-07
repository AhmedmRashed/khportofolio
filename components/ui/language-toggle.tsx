"use client";

import { Languages } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="inline-flex h-10 items-center gap-2 rounded border border-flame-300/20 bg-white/60 px-3 text-xs font-black uppercase tracking-[0.12em] text-neutral-900 transition hover:border-flame-300/60 dark:bg-ink-800/80 dark:text-white"
      aria-label={locale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
    >
      <Languages size={16} />
      {locale === "en" ? "AR" : "EN"}
    </button>
  );
}
