"use client";

import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { getNavItems } from "@/lib/utils";

export function Footer() {
  const { t } = useLocale();
  const navItems = getNavItems(t);

  return (
    <footer className="border-t border-flame-300/10 bg-white/50 py-8 dark:bg-ink-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Dumbbell className="text-flame-500 dark:text-flame-300" />
            <span className="font-display font-black tracking-wide">{t.hero.name}</span>
          </Link>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            {t.footer.text}
          </p>
        </div>
        <nav className="flex flex-wrap gap-4 text-xs font-black tracking-[0.12em] text-neutral-600 dark:text-neutral-400">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-flame-500">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
