import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { journeyChapters } from "../lib/content";
import { useJourneyPhotos } from "../lib/photos";
import { Reveal, SectionLabel, icons } from "./ui";
import { cn } from "../utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Journey() {
  const { photos, replace, reset, error } = useJourneyPhotos();
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-ivory grain-light"
      aria-labelledby="journey-title"
    >
      <div className="relative mx-auto max-w-[100rem] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-8 border-b border-ink/15 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionLabel>From the family albums</SectionLabel>
            <h2
              id="journey-title"
              className="mt-6 max-w-[15ch] font-serif text-[clamp(2.6rem,6.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.015em] text-ink"
            >
              A Life, <em className="font-normal italic">in Chapters</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-pretty text-sm leading-relaxed text-ink/60 sm:text-[0.95rem]">
              From the first photograph to this very day — a personal visual
              journey through the life of a man who gave us everything.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-stone">
              <icons.Camera className="h-3.5 w-3.5 text-bronze" />
              Replace any chapter with a photograph of your own
            </p>
          </Reveal>
        </div>

        {error ? (
          <p role="alert" className="mt-6 border-l-2 border-bronze bg-paper px-4 py-2 text-xs text-ink/70">
            {error}
          </p>
        ) : null}

        {/* A book-style contents index — human, functional, and quick to scan */}
        <Reveal className="mt-10 border-y border-ink/15 py-6 sm:py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <p className="shrink-0 text-[0.55rem] font-medium uppercase tracking-[0.24em] text-stone">
              Contents
            </p>
            <ol className="flex flex-1 flex-col divide-y divide-ink/10 sm:flex-row sm:divide-x sm:divide-y-0">
              {journeyChapters.map((chapter, index) => (
                <li key={chapter.id} className="flex-1">
                  <a
                    href={`#chapter-${chapter.id}`}
                    className="group flex items-baseline gap-2.5 py-2.5 transition-colors sm:justify-center sm:px-4 sm:py-1"
                  >
                    <span className="font-serif text-[0.72rem] text-bronze/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-[0.98rem] font-light text-ink/70 transition-colors group-hover:text-ink">
                      {chapter.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <div className="mt-2">
          {journeyChapters.map((chapter, index) => {
            const customPhoto = photos[chapter.id];
            const isReversed = index % 2 === 1;
            return (
              <article
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                className="grid items-center gap-8 border-b border-ink/10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16"
              >
                <div
                  className={cn(
                    "lg:col-span-6",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <Reveal y={30}>
                    <div className="group relative">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute -top-3 h-full w-full border border-bronze/20 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0",
                          isReversed ? "-right-3" : "-left-3"
                        )}
                      />
                      <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                        <motion.img
                          key={customPhoto ?? chapter.image}
                          src={customPhoto ?? chapter.image}
                          alt={chapter.alt}
                          loading="lazy"
                          decoding="async"
                          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 1.2, ease: EASE }}
                          style={{ objectPosition: chapter.position ?? "center" }}
                          className="photo-grade h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-50"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/75 to-transparent p-4">
                          <p className="max-w-[75%] font-serif text-sm italic leading-snug text-ivory/90 sm:text-base">
                            {chapter.caption}
                          </p>
                          <span className="flex shrink-0 items-center gap-1.5 text-[0.48rem] font-medium uppercase tracking-[0.18em] text-ivory/50">
                            <icons.Camera className="h-3.5 w-3.5" />
                            Replace
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-4 border-b border-ink/10 pb-2">
                        <p className="text-[0.52rem] font-medium uppercase tracking-[0.22em] text-stone/80">
                          From the family albums
                        </p>
                        <div className="flex items-center gap-4">
                          {customPhoto ? (
                            <button
                              type="button"
                              onClick={() => void reset(chapter.id)}
                              className="text-[0.5rem] uppercase tracking-[0.16em] text-stone/70 underline decoration-stone/30 underline-offset-4 transition-colors hover:text-ink"
                            >
                              Use original
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => inputs.current[chapter.id]?.click()}
                            className="group/btn inline-flex items-center gap-1.5 text-[0.5rem] font-medium uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-bronze"
                          >
                            <icons.Camera className="h-3.5 w-3.5" />
                            {customPhoto ? "Replace photograph" : "Add your photograph"}
                          </button>
                        </div>
                        <input
                          ref={(element) => {
                            inputs.current[chapter.id] = element;
                          }}
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          aria-label={`Upload a photograph for ${chapter.title}`}
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) void replace(chapter.id, file);
                            event.target.value = "";
                          }}
                        />
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div
                  className={cn(
                    "lg:col-span-5",
                    isReversed
                      ? "lg:order-1 lg:col-start-1 lg:pr-6"
                      : "lg:order-2 lg:col-start-8 lg:pl-6"
                  )}
                >
                  <Reveal delay={0.08}>
                    <span
                      aria-hidden="true"
                      className="mb-5 hidden h-px w-10 bg-bronze/50 lg:block"
                    />
                    <p className="text-[0.55rem] font-medium uppercase tracking-[0.26em] text-bronze">
                      {chapter.chapter}
                    </p>
                    <h3 className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.1rem)] font-light leading-tight text-ink">
                      {chapter.title}
                    </h3>
                    <p className="mt-5 text-pretty text-[0.94rem] leading-[1.9] text-ink/65">
                      {chapter.copy}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <span className="h-px w-8 bg-bronze/40" />
                      <span className="font-serif text-sm italic text-stone">
                        {chapter.closing}
                      </span>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-16 max-w-2xl text-center">
          <p className="font-serif text-[1.6rem] font-light italic leading-snug text-ink/75 sm:text-[1.9rem]">
            There are more chapters still to be written.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/55">
            And the people whose lives you shaped would like a word.
          </p>
          <a
            href="#wishes"
            className="group mt-7 inline-flex items-center gap-3 border border-ink/25 px-6 py-3.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
          >
            Read the birthday wishes
            <icons.ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
