"use client";

import Link from "next/link";
import { Dumbbell, Menu } from "lucide-react";
import { getNavItems } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useLocale } from "@/components/providers/locale-provider";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  const { t, isArabic } = useLocale();
  const navItems = getNavItems(t);

  return (
    <header className="sticky top-0 z-50 border-b border-flame-300/15 bg-white/78 backdrop-blur-2xl dark:bg-ink-900/78">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Khalifa Mohamed home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-flame-300/40 bg-flame-300/10 text-flame-500 dark:text-gold-500">
            <Dumbbell size={19} />
          </span>
          <span className="font-display text-sm font-black tracking-wide text-flame-700 dark:text-flame-300 sm:text-base">
            {t.hero.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-black tracking-[0.12em] text-neutral-700 transition hover:text-flame-500 dark:text-neutral-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <Button href="#contact" className="hidden sm:inline-flex">
            {t.nav.bookNow}
          </Button>
          <button
            className="grid h-10 w-10 place-items-center rounded border border-flame-300/20 lg:hidden"
            type="button"
            aria-label={isArabic ? "قائمة التنقل" : "Navigation menu"}
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
