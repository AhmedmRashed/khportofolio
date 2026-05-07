"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

function getBmiLabel(
  bmi: number,
  labels: {
    underweight: string;
    healthy: string;
    overweight: string;
    obesity: string;
  }
) {
  if (bmi < 18.5) return labels.underweight;
  if (bmi < 25) return labels.healthy;
  if (bmi < 30) return labels.overweight;
  return labels.obesity;
}

export function BmiCalculator() {
  const { t } = useLocale();
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(82);

  const bmi = useMemo(() => {
    const meters = height / 100;
    return weight && meters ? weight / (meters * meters) : 0;
  }, [height, weight]);

  return (
    <section id="bmi" className="section-padding">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow={t.bmi.eyebrow}
          title={<>{t.bmi.titleLead} <span className="text-flame-500 dark:text-flame-300">{t.bmi.titleAccent}</span></>}
          description={t.bmi.description}
        />

        <MotionWrapper>
          <div className="glass-panel rounded-lg p-6 shadow-panel md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded bg-flame-300/15 text-flame-500 dark:text-flame-300">
                <Calculator />
              </span>
              <div>
                <h3 className="font-display text-2xl font-black">{t.bmi.cardTitle}</h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">{t.bmi.metricUnits}</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold">
                {t.bmi.height}: {height} cm
                <input
                  type="range"
                  min="130"
                  max="220"
                  value={height}
                  onChange={(event) => setHeight(Number(event.target.value))}
                  className="accent-flame-500"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                {t.bmi.weight}: {weight} kg
                <input
                  type="range"
                  min="35"
                  max="180"
                  value={weight}
                  onChange={(event) => setWeight(Number(event.target.value))}
                  className="accent-flame-500"
                />
              </label>
            </div>

            <div className="mt-8 rounded-lg border border-flame-300/20 bg-black/5 p-6 dark:bg-black/30">
              <p className="text-xs font-black tracking-[0.14em] text-gold-600 dark:text-gold-500">
                {t.bmi.yourBmi}
              </p>
              <strong className="mt-2 block font-display text-6xl font-black text-flame-500 dark:text-flame-300">
                {bmi.toFixed(1)}
              </strong>
              <p className="mt-2 text-lg font-bold">{getBmiLabel(bmi, t.bmi.labels)}</p>
              <p className="mt-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300">
                {t.bmi.note}
              </p>
            </div>

            <Button href="#contact" className="mt-6 w-full">
              {t.bmi.cta}
            </Button>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
