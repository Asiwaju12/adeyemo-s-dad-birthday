import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { honoree, navLinks } from "../lib/content";
import { Monogram, icons } from "./ui";
import { cn } from "../utils/cn";

const menuEase = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const light = !scrolled || menuOpen;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-bronze via-champagne to-champagne-light"
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-colors duration-500",
          scrolled && !menuOpen
            ? "border-b border-ink/10 bg-ivory/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[100rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="group flex items-center gap-3.5"
            aria-label={`${honoree.fullName} — return to the top`}
          >
            <Monogram
              tone={light ? "gold" : "ink"}
              className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[8deg]"
            />
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-serif text-[1.02rem] tracking-[0.06em] transition-colors duration-500",
                  light ? "text-ivory" : "text-ink"
                )}
              >
                Adeyemo Olushola
              </span>
              <span
                className={cn(
                  "mt-1.5 text-[0.52rem] font-medium uppercase tracking-[0.32em] transition-colors duration-500",
                  light ? "text-champagne/90" : "text-bronze"
                )}
              >
                A Birthday Tribute
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
                  light
                    ? "text-ivory/70 hover:text-ivory"
                    : "text-ink/60 hover:text-ink",
                  active === link.href && (light ? "text-ivory" : "text-ink")
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-champagne transition-transform duration-500",
                    active === link.href ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            ))}
            <a
              href="#wishes"
              className={cn(
                "ml-2 inline-flex items-center gap-2.5 border px-4 py-2.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] transition-all duration-300",
                light
                  ? "border-ivory/25 text-ivory hover:border-champagne hover:text-champagne"
                  : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory"
              )}
            >
              Wish Him Well
              <icons.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "relative z-[92] flex h-11 w-11 flex-col items-center justify-center gap-[6px] transition-colors lg:hidden",
              light ? "text-ivory" : "text-ink"
            )}
          >
            <span
              className={cn(
                "h-px w-6 bg-current transition-transform duration-300",
                menuOpen && "translate-y-[3.5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-current transition-transform duration-300",
                menuOpen && "-translate-y-[3.5px] -rotate-45"
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: menuEase }}
            className="fixed inset-0 z-[85] flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-10 pt-28 text-ivory grain lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: menuEase }}
                  className="group flex items-baseline justify-between border-b border-ivory/10 py-5"
                >
                  <span className="font-serif text-4xl font-light">{link.label}</span>
                  <span className="eyebrow text-champagne/60">
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#wishes"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: menuEase }}
                className="mt-8 inline-flex items-center justify-between border border-champagne/40 px-5 py-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne"
              >
                Wish Him Well
                <icons.ArrowRight className="h-4 w-4" />
              </motion.a>
            </nav>
            <div className="mt-12 flex items-end justify-between text-[0.6rem] uppercase tracking-[0.24em] text-ivory/40">
              <span>{honoree.fullName}</span>
              <span>2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
