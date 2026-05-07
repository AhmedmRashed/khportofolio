"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

export function Pricing() {
  const { t } = useLocale();

  return (
    <section id="pricing" className="section-padding border-y border-flame-300/10 bg-white/45 dark:bg-ink-800/55">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          description={t.pricing.description}
          centered
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.pricing.plans.map((plan, index) => (
            <MotionWrapper key={plan.name} delay={index * 0.08}>
              <article
                className={
                  plan.highlighted
                    ? "relative h-full rounded-lg border border-flame-300 bg-ink-900 p-7 text-white shadow-glow"
                    : "h-full rounded-lg border border-flame-300/15 bg-white/75 p-7 shadow-panel dark:bg-ink-700/75"
                }
              >
                {plan.highlighted ? (
                  <span className="absolute right-5 top-5 rounded bg-flame-300 px-3 py-1 text-xs font-black tracking-[0.12em] text-[#351000]">
                    {t.pricing.recommended}
                  </span>
                ) : null}
                <h3 className="font-display text-3xl font-black">{plan.name}</h3>
                <p className="mt-2 text-sm font-black tracking-[0.14em] text-gold-500">{plan.price}</p>
                <p className="mt-5 text-neutral-700 dark:text-neutral-300">{plan.description}</p>
                <ul className="mt-7 grid gap-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-bold">
                      <Check className="text-flame-500 dark:text-flame-300" size={18} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href="#contact" variant={plan.highlighted ? "primary" : "outline"} className="mt-8 w-full">
                  {t.pricing.requestPlan}
                </Button>
              </article>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
