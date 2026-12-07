import { type ReactNode, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.9,
        delay: reduceMotion ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({
  index,
  children,
  tone = "dark",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3.5", className)}>
      {index ? (
        <span
          className={cn(
            "font-serif text-[0.8rem] leading-none",
            tone === "dark" ? "text-bronze" : "text-champagne"
          )}
        >
          {index}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-7",
          tone === "dark" ? "bg-bronze/50" : "bg-champagne/50"
        )}
      />
      <span
        className={cn(
          "eyebrow",
          tone === "dark" ? "text-bronze" : "text-champagne"
        )}
      >
        {children}
      </span>
    </div>
  );
}

export function Diamond({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn("h-2 w-2", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M6 0.8 11.2 6 6 11.2 0.8 6Z" />
    </svg>
  );
}

export function Ornament({ tone = "gold" }: { tone?: "gold" | "ink" }) {
  const color = tone === "gold" ? "text-champagne/80" : "text-bronze/60";
  return (
    <div className={cn("flex items-center justify-center gap-3", color)}>
      <span className="h-px w-14 bg-current opacity-50 sm:w-20" />
      <Diamond />
      <span className="h-px w-14 bg-current opacity-50 sm:w-20" />
    </div>
  );
}

/** Deterministic, very subtle gold dust. Disabled for reduced motion via CSS. */
export function GoldDust({
  count = 16,
  className,
  tone = "gold",
}: {
  count?: number;
  className?: string;
  tone?: "gold" | "ivory";
}) {
  const motes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i + 1) * 137.508;
      const x = (Math.sin(seed) * 0.5 + 0.5) * 100;
      const y = (Math.cos(seed * 1.7) * 0.5 + 0.5) * 100;
      const size = 2 + (Math.abs(Math.sin(seed * 2.3)) * 3.4);
      const duration = 13 + (Math.abs(Math.cos(seed)) * 14);
      const delay = -(Math.abs(Math.sin(seed * 0.7)) * duration);
      const opacity = 0.25 + Math.abs(Math.cos(seed * 1.3)) * 0.45;
      return { x, y, size, duration, delay, opacity };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {motes.map((mote, i) => (
        <span
          key={i}
          className="dust"
          style={
            {
              left: `${mote.x}%`,
              top: `${mote.y}%`,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDuration: `${mote.duration}s`,
              animationDelay: `${mote.delay}s`,
              "--dust-opacity": mote.opacity,
              background:
                tone === "ivory"
                  ? "radial-gradient(circle, rgba(245,239,228,0.9), rgba(245,239,228,0.08))"
                  : undefined,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Monogram({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "ink";
}) {
  const color = tone === "gold" ? "#c9a96a" : "#0b1017";
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Adeyemo Stephen Olushola monogram"
      className={cn("h-11 w-11", className)}
      fill="none"
    >
      <circle cx="32" cy="32" r="30.5" stroke={color} strokeOpacity="0.45" />
      <circle cx="32" cy="32" r="26" stroke={color} strokeOpacity="0.18" />
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        fill={color}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="22"
        letterSpacing="1.5"
      >
        ASO
      </text>
    </svg>
  );
}

export function Button({
  children,
  onClick,
  href,
  variant = "outline",
  tone = "dark",
  className,
  type = "button",
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "outline" | "solid" | "text";
  tone?: "dark" | "light";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 text-[0.66rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300";
  const variants = {
    outline:
      tone === "dark"
        ? "border border-ink/25 px-5 py-3 text-ink hover:border-ink hover:bg-ink hover:text-ivory"
        : "border border-ivory/30 px-5 py-3 text-ivory hover:border-champagne hover:text-champagne",
    solid:
      tone === "dark"
        ? "bg-ink px-5 py-3 text-ivory hover:bg-ink-3"
        : "bg-champagne px-5 py-3 text-ink hover:bg-champagne-light",
    text:
      tone === "dark"
        ? "text-ink/70 hover:text-ink"
        : "text-ivory/70 hover:text-champagne",
  };
  const cls = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export const icons = {
  ArrowDown: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M10 3v14M4.5 11.5 10 17l5.5-5.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  ArrowRight: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M3 10h14M11.5 4.5 17 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  ArrowUp: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M10 17V3M4.5 8.5 10 3l5.5 5.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  Close: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  ChevronLeft: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M15 4 7 12l8 8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  ChevronRight: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m9 4 8 8-8 8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  Plus: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  Upload: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 16V4m0 0L7 9m5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  ),
  Trash: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 5h14M8 2.5h4M5 5l.8 12.5h8.4L15 5M8.5 8.5v6M11.5 8.5v6"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  ),
  Eye: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  EyeOff: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M3 3l14 14" stroke="currentColor" strokeWidth="1" />
      <path
        d="M7.4 5.4A9.7 9.7 0 0 1 10 5c5.5 0 8.5 5 8.5 5a14 14 0 0 1-3 3.4M5 6.3A14 14 0 0 0 1.5 10S4.5 15 10 15c.9 0 1.7-.1 2.5-.4"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  ),
  Camera: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 8.5h3l1.5-2h9l1.5 2h3v10H3v-10Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
};
