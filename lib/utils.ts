import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Copy } from "@/lib/copy";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getNavItems(t: Copy) {
  return [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.programs, href: "#programs" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.bmi, href: "#bmi" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" }
  ];
}
