"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

export function Contact() {
  const { t, isArabic } = useLocale();

  return (
    <section id="contact" className="section-padding border-t border-flame-300/10">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={<>{t.contact.titleLead} <span className="text-flame-500 dark:text-flame-300">{t.contact.titleAccent}</span></>}
            description={t.contact.description}
          />
          <div className="grid gap-4">
            <Link className="flex items-center gap-4 text-neutral-700 transition hover:text-flame-500 dark:text-neutral-300" href="tel:+201011306508">
              <Phone className="text-gold-500" /> 0 101 130 6508
            </Link>
            <Link className="flex items-center gap-4 text-neutral-700 transition hover:text-flame-500 dark:text-neutral-300" href="mailto:km4844420@gmail.com">
              <Mail className="text-gold-500" /> km4844420@gmail.com
            </Link>
            <p className="flex items-center gap-4 text-neutral-700 dark:text-neutral-300">
              <MapPin className="text-gold-500" /> {t.contact.location}
            </p>
          </div>
          <div className="mt-8 flex gap-3">
            <Link className="grid h-11 w-11 place-items-center rounded border border-flame-300/20 transition hover:border-flame-300/60" href="#" aria-label="Instagram">
              <Instagram size={18} />
            </Link>
            <Link className="grid h-11 w-11 place-items-center rounded border border-flame-300/20 transition hover:border-flame-300/60" href="#" aria-label="Facebook">
              <Facebook size={18} />
            </Link>
            <Link className="grid h-11 w-11 place-items-center rounded border border-flame-300/20 transition hover:border-flame-300/60" href="https://wa.me/201011306508" aria-label="WhatsApp">
              <Send size={18} />
            </Link>
          </div>
        </div>

        <MotionWrapper>
          <form
            action="mailto:km4844420@gmail.com"
            method="post"
            encType="text/plain"
            className="glass-panel grid gap-4 rounded-lg p-6 shadow-panel md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded border border-flame-300/20 bg-white/70 px-4 py-4 outline-none transition focus:border-flame-300 dark:bg-black/40" name="name" placeholder={t.contact.formName} required />
              <input className="rounded border border-flame-300/20 bg-white/70 px-4 py-4 outline-none transition focus:border-flame-300 dark:bg-black/40" name="email" type="email" placeholder={t.contact.formEmail} required />
            </div>
            <textarea className="min-h-40 rounded border border-flame-300/20 bg-white/70 px-4 py-4 outline-none transition focus:border-flame-300 dark:bg-black/40" name="message" placeholder={t.contact.formMessage} required />
            <Button type="submit" className="w-full gap-2">
              {t.contact.send} <Send size={16} className={isArabic ? "rotate-180" : ""} />
            </Button>
          </form>
        </MotionWrapper>
      </div>

      <Link
        href="https://wa.me/201011306508"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] font-black text-white shadow-2xl transition hover:scale-105"
        aria-label={t.contact.whatsappLabel}
      >
        WA
      </Link>
    </section>
  );
}
