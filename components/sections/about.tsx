"use client";

import { Award, GraduationCap, Target } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

const highlightIcons = [Target, Award, GraduationCap];

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <MotionWrapper>
          <div className="glass-panel rounded-lg p-6 shadow-panel">
            <div className="relative aspect-[4/5] overflow-hidden rounded">
              <ImageWithFallback
                src="/about-portrait.png"
                fallbackSrc="/profile-fallback.png"
                alt="Khalifa Mohamed portfolio portrait"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
            </div>
          </div>
        </MotionWrapper>

        <div>
          <SectionHeading
            eyebrow={t.about.eyebrow}
            title={<>{t.about.titleLead} <span className="text-flame-500 dark:text-flame-300">{t.about.titleAccent}</span></>}
            description={t.about.description}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {t.about.highlights.map((item, index) => {
              const Icon = highlightIcons[index];

              return (
              <MotionWrapper key={item.title} delay={index * 0.08}>
                <article className="h-full rounded-lg border border-flame-300/15 bg-white/70 p-5 shadow-panel transition hover:-translate-y-1 hover:border-flame-300/45 dark:bg-ink-800/70">
                  <Icon className="mb-5 text-gold-500" size={28} />
                  <h3 className="font-display text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300">{item.text}</p>
                </article>
              </MotionWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
