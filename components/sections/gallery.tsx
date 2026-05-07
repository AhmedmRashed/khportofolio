"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export function Gallery() {
  const { t } = useLocale();

  function getGalleryImage(index: number) {
    if (index === 0) return "/portfolio-1.jpeg";
    if (index === 1) return "/portfolio-2.png";
    if (index === 2) return "/portfolio-3.png";
    return "/gallery-portrait.png";
  }

  return (
    <section id="gallery" className="section-padding">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          description={t.gallery.description}
          centered
        />
        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4">
          {t.gallery.items.map((item, index) => (
            <MotionWrapper key={item.title} delay={index * 0.05} className={item.className}>
              <figure className="group relative h-full overflow-hidden rounded-lg border border-flame-300/15 bg-ink-800 shadow-panel">
                <ImageWithFallback
                  src={getGalleryImage(index)}
                  fallbackSrc="/profile-fallback.png"
                  alt={`${item.title} portfolio image`}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <figcaption className="absolute bottom-5 left-5 font-display text-2xl font-black uppercase text-white">
                  {item.title}
                </figcaption>
              </figure>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
