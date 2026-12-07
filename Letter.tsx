import { letter, honoree } from "../lib/content";
import { Diamond, GoldDust, Monogram, Ornament, Reveal, SectionLabel } from "./ui";

export default function Letter() {
  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-ink py-24 text-ivory grain sm:py-28 lg:py-36"
      aria-labelledby="letter-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[15%] top-[-10%] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,106,0.14),transparent_66%)] motion-safe:animate-[softGlow_16s_ease-in-out_infinite]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] bottom-[-20%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(138,106,68,0.18),transparent_68%)]"
      />
      <GoldDust count={14} className="opacity-60" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <SectionLabel tone="light" className="justify-center">
            Words from the heart
          </SectionLabel>
          <h2
            id="letter-title"
            className="mt-6 max-w-[16ch] text-balance font-serif text-[clamp(2.6rem,6.4vw,4.6rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory"
          >
            To A Truly{" "}
            <em className="font-normal italic text-champagne-light">Remarkable</em>{" "}
            Father
          </h2>
          <Ornament />
        </Reveal>

        <Reveal delay={0.1} className="mt-12 sm:mt-14">
          <div className="relative border border-ivory/15 bg-ivory/[0.025] px-6 py-10 backdrop-blur-[2px] sm:px-12 sm:py-14 lg:px-20 lg:py-16">
            {/* Corner details */}
            <span aria-hidden="true" className="absolute -left-px -top-px h-8 w-8 border-l border-t border-champagne/60" />
            <span aria-hidden="true" className="absolute -right-px -top-px h-8 w-8 border-r border-t border-champagne/60" />
            <span aria-hidden="true" className="absolute -bottom-px -left-px h-8 w-8 border-b border-l border-champagne/60" />
            <span aria-hidden="true" className="absolute -bottom-px -right-px h-8 w-8 border-b border-r border-champagne/60" />

            <div className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-6">
              <div className="flex items-center gap-3">
                <Diamond className="h-2.5 w-2.5 text-champagne" />
                <p className="text-[0.52rem] font-medium uppercase tracking-[0.26em] text-ivory/45">
                  A letter for your birthday
                </p>
              </div>
              <p className="hidden text-[0.52rem] font-medium uppercase tracking-[0.24em] text-champagne/60 sm:block">
                With gratitude
              </p>
            </div>

            <p className="mt-9 font-serif text-2xl font-light italic text-champagne-light sm:text-[1.7rem]">
              {letter.greeting}
            </p>

            <div className="mt-6 space-y-6">
              {letter.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-pretty font-serif text-[1.32rem] font-light leading-[1.62] text-ivory/90 sm:text-[1.5rem]"
                      : "text-pretty text-[0.96rem] leading-[1.95] text-ivory/65 sm:text-[1rem]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-8 max-w-xl text-pretty text-[0.84rem] leading-relaxed text-ivory/40">
              {letter.postscript}
            </p>

            <div className="mt-8 border-t border-ivory/10 pt-8">
              <p className="font-serif text-[clamp(1.9rem,4vw,2.6rem)] font-light italic leading-tight text-champagne-light">
                {letter.closing}
              </p>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/40">
                    {letter.signoff},
                  </p>
                  <p className="mt-2 font-serif text-xl italic text-ivory/85">
                    Your family
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span aria-hidden="true" className="h-px w-12 bg-champagne/30" />
                  <Monogram className="h-12 w-12 opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-[0.55rem] font-medium uppercase tracking-[0.28em] text-ivory/30">
            For {honoree.fullName} · with love, always
          </p>
        </Reveal>
      </div>
    </section>
  );
}
