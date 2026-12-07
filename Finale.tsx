import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { honoree, navLinks } from "../lib/content";
import { Diamond, GoldDust, Monogram, Ornament, Reveal, icons } from "./ui";

type Spark = {
  id: number;
  x: number;
  rise: number;
  fall: number;
  drift: number;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  tone: string;
};

function useSparks(count: number) {
  return useMemo<Spark[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i + 1) * 97.31;
        const rand = (offset: number) => {
          const value = Math.sin(seed + offset) * 10000;
          return value - Math.floor(value);
        };
        return {
          id: i,
          x: (rand(1) - 0.5) * 360,
          rise: -120 - rand(2) * 240,
          fall: 160 + rand(3) * 220,
          drift: (rand(4) - 0.5) * 120,
          size: 2.5 + rand(5) * 4,
          delay: rand(6) * 2.4,
          duration: 5 + rand(7) * 3.5,
          rotation: (rand(8) - 0.5) * 360,
          tone: [
            "#c9a96a",
            "#e6d3ab",
            "#f5efe4",
            "#a9884f",
          ][Math.floor(rand(9) * 4)],
        };
      }),
    [count]
  );
}

export default function Finale() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [celebrate, setCelebrate] = useState(false);
  const sparks = useSparks(30);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = window.setTimeout(() => setCelebrate(true), 450);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion]);

  return (
    <section
      id="finale"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#080d13] text-ivory grain"
      aria-labelledby="finale-title"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-20%] h-[60rem] bg-[radial-gradient(ellipse_at_center,rgba(201,169,106,0.18),rgba(201,169,106,0.04)_42%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/[0.07]"
      />
      <GoldDust count={20} className="opacity-70" />

      {/* Celebration sparks */}
      {celebrate ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {sparks.map((spark) => (
            <motion.span
              key={spark.id}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{
                x: [0, spark.drift * 0.4, spark.drift],
                y: [0, spark.rise, spark.fall],
                opacity: [0, 0.9, 0.7, 0],
                rotate: spark.rotation,
              }}
              transition={{
                duration: spark.duration,
                delay: spark.delay,
                ease: "easeOut",
                times: [0, 0.32, 0.62, 1],
              }}
              className="absolute left-1/2 top-[58%] block rounded-[1px]"
              style={{
                width: spark.size,
                height: spark.size * 2.1,
                backgroundColor: spark.tone,
                boxShadow: `0 0 6px ${spark.tone}55`,
              }}
            />
          ))}
          <motion.div
            initial={{ opacity: 0.7, scale: 0.4 }}
            animate={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 2.8, ease: "easeOut" }}
            className="absolute left-1/2 top-[58%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/40"
          />
        </div>
      ) : null}

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-32 pt-28 sm:px-8 sm:pb-36 sm:pt-32">
        <div className="w-full max-w-4xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3.5">
              <Diamond className="h-2 w-2 text-champagne" />
              <p className="eyebrow text-champagne/80">And finally</p>
              <Diamond className="h-2 w-2 text-champagne" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              id="finale-title"
              className="mx-auto mt-7 max-w-[17ch] text-balance font-serif text-[clamp(2.9rem,7.4vw,6rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory"
            >
              To More{" "}
              <em className="font-normal italic text-champagne-light">Beautiful Years</em>{" "}
              Ahead.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9">
              <Ornament />
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="mt-9 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-light italic text-champagne-light">
              Happy Birthday, Dad.
            </p>
            <p className="mt-4 text-[0.62rem] font-medium uppercase tracking-[0.36em] text-ivory/70 sm:text-[0.7rem]">
              {honoree.fullName}
            </p>
            <p className="mx-auto mt-4 max-w-sm text-pretty text-sm font-light leading-relaxed text-ivory/40">
              May the year ahead be kind to you. You have earned every good thing
              in it.
            </p>
            <p className="mt-5 font-serif text-base italic text-champagne/55">
              Now go and eat something.
            </p>
          </Reveal>

          <Reveal delay={0.35} className="mt-10 flex justify-center">
            <Monogram className="h-16 w-16 opacity-80" />
          </Reveal>

          <Reveal delay={0.45} className="mt-10">
            <a
              href="#top"
              className="group inline-flex items-center gap-3 text-[0.55rem] font-medium uppercase tracking-[0.24em] text-ivory/40 transition-colors hover:text-champagne"
            >
              <icons.ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Return to the beginning
            </a>
          </Reveal>
        </div>
      </div>

      <footer className="relative z-10 border-t border-ivory/10">
        <div className="mx-auto flex max-w-[100rem] flex-col items-center justify-between gap-5 px-5 py-6 text-center sm:px-8 lg:flex-row lg:px-12 lg:text-left">
          <p className="text-[0.52rem] font-medium uppercase tracking-[0.22em] text-ivory/30">
            Made by the family, for Dad
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.52rem] font-medium uppercase tracking-[0.2em] text-ivory/40 transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-[0.52rem] font-medium uppercase tracking-[0.22em] text-ivory/30">
            For {honoree.shortName}, always
          </p>
        </div>
      </footer>
    </section>
  );
}
