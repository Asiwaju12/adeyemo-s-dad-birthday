import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { honoree } from "../lib/content";
import { GoldDust, Monogram, icons } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -50]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.11, delayChildren: 0.15 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 1, ease: EASE },
    },
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory grain"
      aria-labelledby="hero-title"
    >
      {/* Atmosphere */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute -right-[18%] top-[-20%] h-[70rem] w-[70rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,106,0.16),rgba(201,169,106,0.04)_45%,transparent_70%)]"
      />
      <GoldDust count={18} className="opacity-70" />

      <div className="relative mx-auto grid w-full max-w-[100rem] flex-1 items-center gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pt-32 md:grid-cols-[1.08fr_0.92fr] md:items-center md:gap-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-16 lg:pt-28 xl:gap-14 xl:pb-20 xl:pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="md:col-span-1 lg:col-span-6 xl:col-span-6"
        >
          <motion.div variants={item} className="flex items-center gap-3.5">
            <span className="h-1 w-1 rotate-45 bg-champagne" aria-hidden="true" />
            <p className="eyebrow text-champagne/90">{honoree.heroLabel}</p>
            <span className="hidden h-px w-10 bg-champagne/30 sm:block" />
          </motion.div>

          <h1 id="hero-title" className="mt-6 sm:mt-8">
            <motion.span
              variants={item}
              className="block font-serif text-[clamp(1.9rem,4.2vw,2.9rem)] font-light italic leading-none text-champagne"
            >
              Happy Birthday
            </motion.span>
            <span className="mt-3 block font-serif text-[clamp(2.95rem,8.4vw,6.2rem)] font-light leading-[0.88] tracking-[-0.015em] text-ivory xl:text-[6.6rem]">
              <motion.span variants={item} className="block">
                {honoree.firstName}
              </motion.span>
              <motion.span variants={item} className="block">
                {honoree.middleName}
              </motion.span>
              <motion.span variants={item} className="block italic text-champagne-light">
                {honoree.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: reduceMotion ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.8, ease: EASE }}
            className="mt-8 block h-px w-28 origin-left bg-gradient-to-r from-champagne via-champagne/60 to-transparent"
          />

          <motion.div variants={item} className="mt-7 flex max-w-md gap-5">
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: reduceMotion ? 1 : 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: EASE }}
              className="mt-1 w-px origin-top bg-gradient-to-b from-champagne/80 to-transparent"
            />
            <p className="text-pretty text-[0.95rem] leading-relaxed text-ivory/65 sm:text-base">
              {honoree.heroSubtitle}
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-10 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-ivory/45"
          >
            <span className="text-champagne/70">{honoree.heroNote}</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>{honoree.roles}</span>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <div className="relative mx-auto mt-2 w-full max-w-[24rem] sm:mt-0 sm:max-w-[30rem] md:col-span-1 md:max-w-none lg:col-span-5 lg:col-start-8 xl:col-span-5 xl:col-start-8">
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0.2 : 1.5, delay: 0.35, ease: EASE }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[16rem] border border-champagne/20 sm:-inset-4"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-16 w-16 border-r border-t border-champagne/40 sm:block"
            />
            <div className="relative overflow-hidden rounded-t-[16rem] rounded-b-[2px] border border-champagne/20 bg-ink-2">
              <motion.div style={{ y: imageY }} className="relative">
                <img
                  src="/images/black-suit-cane.jpg"
                  alt="Adeyemo Stephen Olushola in a black three-piece suit with a paisley cravat, a red rose buttonhole and a walking cane."
                  width={719}
                  height={1080}
                  fetchPriority="high"
                  className="h-[21rem] w-full scale-[1.06] sm:h-[31rem] object-cover object-[center_12%] sm:h-[31rem] lg:h-[28rem] xl:h-[35rem] 2xl:h-[39rem]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-90"
                />
              </motion.div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="flex items-end justify-between gap-4 border border-ivory/10 bg-ink/35 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[0.5rem] font-medium uppercase tracking-[0.28em] text-champagne/80">
                      The birthday portrait
                    </p>
                    <p className="mt-1.5 font-serif text-lg leading-tight text-ivory sm:text-xl">
                      Still the calmest man in the room.
                    </p>
                  </div>
                  <Monogram className="hidden h-9 w-9 shrink-0 sm:block" />
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>

      {/* Base line */}
      <div className="relative z-10 mx-auto flex w-full max-w-[100rem] items-center justify-between gap-5 border-t border-ivory/10 px-5 py-5 sm:px-8 lg:px-12">
        <p className="hidden text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/35 sm:block">
          The Olushola family
        </p>
        <a
          href="#life"
          className="group mx-auto flex items-center gap-3 text-[0.55rem] font-medium uppercase tracking-[0.3em] text-ivory/55 transition-colors hover:text-ivory sm:mx-0"
        >
          <span className="relative flex h-8 w-5 items-start justify-center overflow-hidden rounded-full border border-ivory/20 p-1.5">
            <span className="block h-1.5 w-1 rounded-full bg-champagne motion-safe:animate-[scrollDot_2.2s_ease-in-out_infinite]" />
          </span>
          Scroll to explore
          <icons.ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
        <p className="hidden text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/35 sm:block">
          A private tribute
        </p>
      </div>
    </section>
  );
}
