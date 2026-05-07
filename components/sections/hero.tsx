"use client";

import { ArrowRight, BadgeCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/providers/locale-provider";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { MotionWrapper } from "@/components/ui/motion-wrapper";

export function Hero() {
  const { t, isArabic } = useLocale();

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(255,107,0,.2),transparent_26rem)]" />
      <div className="mx-auto grid min-h-[calc(100svh-64px)] w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <MotionWrapper>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-2 text-xs font-black tracking-[0.16em] text-gold-700 dark:text-gold-500">
            <Zap size={14} /> {t.hero.eyebrow}
          </p>
          <h1 className="font-display text-6xl font-black leading-none text-neutral-950 dark:text-white sm:text-7xl lg:text-8xl">
            {t.hero.name}
          </h1>
          <p className="mt-4 text-sm font-black tracking-[0.24em] text-gold-600 dark:text-gold-500">
            {t.hero.title}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700 dark:text-neutral-300 sm:text-xl">
            {t.hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" className="gap-2">
              {t.hero.primaryCta} <ArrowRight size={16} className={isArabic ? "rotate-180" : ""} />
            </Button>
            <Button href="#programs" variant="outline">
              {t.hero.secondaryCta}
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {t.hero.metrics.map((metric) => (
              <div key={metric.label} className="glass-panel rounded-lg p-5 shadow-panel">
                <strong className="block font-display text-4xl font-black text-flame-500 dark:text-flame-300">
                  {metric.value}
                </strong>
                <span className="mt-2 block text-xs font-black tracking-[0.12em] text-neutral-600 dark:text-neutral-400">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.12} className="relative">
          <div className="absolute -inset-6 rounded-full bg-flame-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-flame-300/25 bg-ink-900 shadow-panel">
            <ImageWithFallback
              src="/profile.jpg"
              fallbackSrc="/profile-fallback.png"
              alt="Khalifa Mohamed personal trainer portrait"
              width={760}
              height={980}
              priority
              className="h-[560px] w-full object-cover opacity-90"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
            <ImageWithFallback
              src="/hero-overlay.png"
              fallbackSrc="/profile-fallback.png"
              alt="Khalifa Mohamed hero overlay portrait"
              fill
              className="absolute inset-0 object-cover opacity-90"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-lg border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
              <BadgeCheck className="text-gold-500" />
              <p className="text-sm font-bold text-white">
                {t.hero.imageBadge}
              </p>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
