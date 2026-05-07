import { cn } from "@/lib/utils";
import { MotionWrapper } from "./motion-wrapper";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false
}: SectionHeadingProps) {
  return (
    <MotionWrapper
      className={cn(
        "mb-10 max-w-3xl md:mb-14",
        centered && "mx-auto text-center"
      )}
    >
      <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-gold-500">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-black uppercase leading-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-8 text-neutral-700 dark:text-neutral-300">
          {description}
        </p>
      ) : null}
    </MotionWrapper>
  );
}
