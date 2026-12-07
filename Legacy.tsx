import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { legacyCopy, legacyValues, honoree } from "../lib/content";
import { Diamond, Monogram, Reveal, SectionLabel, icons } from "./ui";

export default function Legacy() {
  const imageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -36]);

  return (
    <section
      id="life"
      className="relative overflow-hidden bg-ivory grain-light"
      aria-labelledby="legacy-title"
    >
      <div className="mx-auto max-w-[100rem] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionLabel>A Life Worth Celebrating</SectionLabel>
            <h2
              id="legacy-title"
              className="mt-6 max-w-[14ch] font-serif text-[clamp(2.6rem,6.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.015em] text-ink"
            >
              A Legacy of <em className="font-normal italic">Grace</em> &amp;{" "}
              <em className="font-normal italic">Strength</em>
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="flex items-end lg:col-span-4 lg:col-start-9">
            <div>
              <span aria-hidden="true" className="mb-5 block h-px w-12 bg-bronze/50" />
              <p className="text-pretty font-serif text-[1.35rem] font-light leading-snug text-ink/80 sm:text-2xl">
                For the man whose presence has always been the quietest form of
                strength in our lives.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Editorial spread */}
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-5">
            <Reveal>
              <div ref={imageRef} className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 h-full w-full border border-bronze/25 sm:-left-4 sm:-top-4"
                />
                <motion.div
                  style={{ y }}
                  className="relative aspect-[4/5] overflow-hidden bg-paper"
                >
                  <img
                    src="/images/navy-agbada-hands.jpg"
                    alt="Adeyemo in a navy agbada and white cap, his hands clasped, looking toward the camera."
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_15%] transition-transform duration-[1400ms] ease-out hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent"
                  />
                  <div className="absolute right-4 top-4 flex h-14 w-14 items-center justify-center rounded-full border border-ivory/40 bg-ink/20 backdrop-blur-sm">
                    <Monogram />
                  </div>
                </motion.div>

                {/* Overlapping quote card */}
                <Reveal
                  delay={0.2}
                  className="relative z-10 -mt-10 ml-auto w-[17rem] max-w-[86%] bg-ink p-6 text-ivory shadow-[0_24px_60px_-32px_rgba(11,16,23,0.7)] sm:-mt-14 sm:mr-[-1.5rem] sm:p-7"
                >
                  <Diamond className="h-2.5 w-2.5 text-champagne" />
                  <blockquote className="mt-4 font-serif text-[1.2rem] font-light italic leading-snug text-ivory/90">
                    “{legacyCopy.pullQuote}”
                  </blockquote>
                  <p className="mt-4 text-[0.52rem] font-medium uppercase tracking-[0.24em] text-champagne/70">
                    A truth he lives by
                  </p>
                </Reveal>
                <div className="mt-8 flex items-center justify-between gap-4 border-b border-ink/10 pb-3">
                  <p className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-stone">
                    In his agbada
                  </p>
                  <p className="font-serif text-sm italic text-stone">Hands folded, as always</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <Reveal>
              <p className="max-w-xl font-serif text-[1.55rem] font-light leading-[1.35] text-ink sm:text-[1.8rem]">
                {legacyCopy.lead}
              </p>
              <span aria-hidden="true" className="mt-8 block h-px w-16 bg-bronze/50" />
            </Reveal>

            <div className="mt-8 space-y-6">
              {legacyCopy.paragraphs.map((paragraph, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p className="text-pretty text-[0.96rem] leading-[1.9] text-ink/70 sm:text-[1.02rem]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-6">
              <div>
                <p className="font-serif text-xl italic text-bronze">
                  {legacyCopy.signature}
                </p>
                <p className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.24em] text-stone">
                  {honoree.fullName}
                </p>
              </div>
              <a
                href="#memories"
                className="group inline-flex items-center gap-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ink/60 transition-colors hover:text-bronze"
              >
                Explore the memories
                <icons.ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 border-t border-ink/15 pt-10 sm:mt-24 lg:mt-28">
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
            {legacyValues.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="flex gap-5">
                  <span className="font-serif text-sm text-bronze/70">{value.numeral}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-light text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
                      {value.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
