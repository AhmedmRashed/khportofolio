import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "outline" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-flame-300 text-[#351000] shadow-glow hover:bg-flame-500 hover:text-black",
  outline:
    "border border-gold-500/60 bg-gold-500/5 text-gold-500 hover:bg-gold-500/10",
  ghost:
    "border border-transparent text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
};

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  className
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center rounded px-6 text-xs font-black uppercase tracking-[0.12em] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-flame-300 focus:ring-offset-2 focus:ring-offset-ink-900",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
