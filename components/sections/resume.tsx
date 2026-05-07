"use client";

import { BriefcaseBusiness, GraduationCap, Medal } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

export function Resume() {
  const { t } = useLocale();

  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.resume.eyebrow}
          title={<>{t.resume.titleLead} <span className="text-flame-500 dark:text-flame-300">{t.resume.titleAccent}</span></>}
          description={t.resume.description}
          centered
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <MotionWrapper>
            <article className="glass-panel rounded-lg p-6 shadow-panel md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <BriefcaseBusiness className="text-gold-500" />
                <h3 className="font-display text-2xl font-black">{t.resume.workTitle}</h3>
              </div>
              <div className="grid gap-4">
                {t.resume.experience.map((item) => (
                  <div
                    key={`${item.role}-${item.date}`}
                    className="rounded border border-flame-300/15 bg-white/55 p-5 dark:bg-black/25"
                  >
                    <p className="text-xs font-black tracking-[0.14em] text-gold-600 dark:text-gold-500">
                      {item.date}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-black">{item.role}</h4>
                    <p className="mt-2 leading-7 text-neutral-700 dark:text-neutral-300">{item.place}</p>
                  </div>
                ))}
              </div>
            </article>
          </MotionWrapper>

          <div className="grid gap-6">
            <MotionWrapper delay={0.08}>
              <article className="glass-panel rounded-lg p-6 shadow-panel md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <GraduationCap className="text-gold-500" />
                  <h3 className="font-display text-2xl font-black">{t.resume.educationTitle}</h3>
                </div>
                <h4 className="font-display text-xl font-black">
                  {t.resume.education.degree}
                </h4>
                <p className="mt-2 leading-7 text-neutral-700 dark:text-neutral-300">
                  {t.resume.education.specialization}
                </p>
                <p className="mt-3 text-sm font-black tracking-[0.12em] text-flame-600 dark:text-flame-300">
                  {t.resume.education.grade}
                </p>
                <p className="mt-2 text-neutral-700 dark:text-neutral-300">{t.resume.education.university}</p>
              </article>
            </MotionWrapper>

            <MotionWrapper delay={0.16}>
              <article className="glass-panel rounded-lg p-6 shadow-panel md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <Medal className="text-gold-500" />
                  <h3 className="font-display text-2xl font-black">{t.resume.certificationsTitle}</h3>
                </div>
                <div className="grid gap-3">
                  {t.resume.certifications.map((item) => (
                    <div
                      key={item.text}
                      className="rounded border border-flame-300/15 bg-white/55 p-4 dark:bg-black/25"
                    >
                      <h4 className="font-display text-lg font-black">{item.title}</h4>
                      <p className="mt-1 text-neutral-700 dark:text-neutral-300">{item.text}</p>
                    </div>
                  ))}
                </div>
              </article>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
