"use client";

import {
  Activity,
  Apple,
  Dumbbell,
  Flame,
  HeartPulse,
  LineChart,
  NotebookTabs,
  ShieldCheck
} from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

const serviceIcons = [
  Dumbbell,
  HeartPulse,
  Apple,
  NotebookTabs,
  Flame,
  Activity,
  LineChart,
  ShieldCheck
];

export function Services() {
  const { t } = useLocale();

  return (
    <section id="programs" className="section-padding border-y border-flame-300/10 bg-white/45 dark:bg-ink-800/55">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          description={t.services.description}
          centered
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
            <MotionWrapper key={service.title} delay={(index % 4) * 0.05}>
              <article className="group flex min-h-64 flex-col justify-between rounded-lg border border-flame-300/15 bg-white/75 p-6 shadow-panel transition hover:-translate-y-1 hover:border-flame-300/50 dark:bg-ink-700/75">
                <Icon className="text-flame-500 dark:text-flame-300" size={32} />
                <div>
                  <h3 className="mt-8 font-display text-xl font-black">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300">
                    {service.text}
                  </p>
                </div>
              </article>
            </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
