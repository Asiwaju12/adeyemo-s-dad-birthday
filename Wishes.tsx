import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { seedWishes, type Wish } from "../lib/content";
import { Diamond, GoldDust, Reveal, SectionLabel, icons } from "./ui";

const STORAGE_KEY = "aso-birthday-wishes-v1";
const EASE = [0.22, 1, 0.36, 1] as const;

function readWishes(): Wish[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (wish): wish is Wish =>
        wish &&
        typeof wish.id === "string" &&
        typeof wish.name === "string" &&
        typeof wish.message === "string"
    );
  } catch {
    return [];
  }
}

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(readWishes);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      /* local persistence is a nice-to-have */
    }
  }, [wishes]);

  useEffect(() => {
    if (!confirmation) return;
    const timer = window.setTimeout(() => setConfirmation(false), 6000);
    return () => window.clearTimeout(timer);
  }, [confirmation]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 4) {
      setFormError("Please add your name and a few words for him.");
      return;
    }
    const wish: Wish = {
      id: `wish-${Date.now()}`,
      name: name.trim().slice(0, 60),
      message: message.trim().slice(0, 500),
    };
    setWishes((current) => [...current, wish]);
    setName("");
    setMessage("");
    setFormError(null);
    setFormOpen(false);
    setConfirmation(true);
  };

  const removeWish = (id: string) => {
    setWishes((current) => current.filter((wish) => wish.id !== id));
  };

  const allWishes = [...seedWishes, ...wishes];

  return (
    <section
      id="wishes"
      className="relative overflow-hidden border-t border-ivory/10 bg-ink py-24 text-ivory grain sm:py-28 lg:py-32"
      aria-labelledby="wishes-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
      />
      <GoldDust count={10} className="opacity-40" />

      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionLabel tone="light">From the people who love him</SectionLabel>
            <h2
              id="wishes-title"
              className="mt-6 max-w-[16ch] font-serif text-[clamp(2.5rem,6vw,4.4rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory"
            >
              Words worth{" "}
              <em className="font-normal italic text-champagne-light">keeping</em>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-ivory/55 sm:text-[0.95rem]">
              If he has done something for you — and he has, for most of us —
              leave a few words here. No speech required.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col items-start gap-4 lg:col-span-4 lg:col-start-9 lg:items-end">
            <p className="text-[0.55rem] font-medium uppercase tracking-[0.24em] text-ivory/35">
              {allWishes.length} written so far
            </p>
            <button
              type="button"
              onClick={() => {
                setFormOpen((open) => !open);
                setFormError(null);
              }}
              aria-expanded={formOpen}
              aria-controls="wish-form"
              className="group inline-flex items-center gap-3 border border-champagne/40 px-5 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-champagne transition-colors duration-300 hover:bg-champagne hover:text-ink"
            >
              {formOpen ? "Close the guestbook" : "Write a wish"}
              <icons.Plus
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  formOpen ? "rotate-45" : "group-hover:rotate-90"
                }`}
              />
            </button>
          </Reveal>
        </div>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div
              id="wish-form"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
            >
              <form
                onSubmit={submit}
                className="mt-10 border border-champagne/25 bg-ivory/[0.03] p-6 sm:p-8"
              >
                <div className="grid gap-5">
                  <div className="sm:max-w-sm">
                    <label
                      htmlFor="wish-name"
                      className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-champagne"
                    >
                      Your name
                    </label>
                    <input
                      id="wish-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      maxLength={60}
                      required
                      placeholder="How he would know you"
                      className="mt-2 w-full border border-ivory/20 bg-transparent px-3.5 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/25 focus:border-champagne"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wish-message"
                      className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-champagne"
                    >
                      Your birthday wish
                    </label>
                    <textarea
                      id="wish-message"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      rows={3}
                      maxLength={500}
                      required
                      placeholder="A memory, a thank you, or a few kind words…"
                      className="mt-2 w-full resize-none border border-ivory/20 bg-transparent px-3.5 py-3 font-serif text-lg font-light text-ivory outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:text-ivory/25 focus:border-champagne"
                    />
                  </div>
                </div>
                {formError ? (
                  <p role="alert" className="mt-3 text-xs text-champagne-light">
                    {formError}
                  </p>
                ) : null}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[0.55rem] uppercase tracking-[0.16em] text-ivory/30">
                    This stays on your device
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-champagne px-6 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-champagne-light"
                  >
                    Add your wish
                    <icons.ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 border-t border-ivory/15">
          {allWishes.map((wish, index) => {
            const isCustom = !wish.id.startsWith("seed-");
            return (
              <motion.figure
                key={wish.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: (index % 3) * 0.05, ease: EASE }}
                className="group grid gap-4 border-b border-ivory/12 py-7 sm:grid-cols-12 sm:gap-8 sm:py-8"
              >
                <figcaption className="flex items-baseline gap-3 sm:col-span-3 sm:flex-col sm:items-start sm:gap-1.5">
                  <span className="text-[0.5rem] font-medium tracking-[0.2em] text-champagne/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-ivory/55">
                    {wish.name}
                  </span>
                </figcaption>
                <blockquote className="text-pretty font-serif text-[1.3rem] font-light leading-[1.5] text-ivory/85 sm:col-span-8 sm:text-[1.45rem]">
                  {wish.message}
                </blockquote>
                <div className="flex justify-end sm:col-span-1">
                  {isCustom ? (
                    <button
                      type="button"
                      onClick={() => removeWish(wish.id)}
                      aria-label={`Remove the wish from ${wish.name}`}
                      className="mt-1 text-ivory/20 transition-colors hover:text-champagne"
                    >
                      <icons.Close className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Diamond className="mt-2 h-2 w-2 text-champagne/25" />
                  )}
                </div>
              </motion.figure>
            );
          })}
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-4 border-t border-ivory/10 pt-10 text-center">
          <Diamond className="h-2 w-2 text-champagne/50" />
          <p className="max-w-md text-pretty font-serif text-lg font-light italic leading-snug text-ivory/55">
            If you are reading this and you know him, add a line. He will read
            every one of them twice.
          </p>
          <button
            type="button"
            onClick={() => {
              setFormOpen(true);
              setFormError(null);
              window.setTimeout(() => {
                document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" });
                window.setTimeout(() => document.getElementById("wish-name")?.focus(), 500);
              }, 60);
            }}
            className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.22em] text-champagne/80 underline decoration-champagne/30 underline-offset-[6px] transition-colors hover:text-champagne"
          >
            Write yours
          </button>
        </Reveal>

        <div aria-live="polite" className="min-h-[1.5rem]">
          {confirmation ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center font-serif text-lg italic text-champagne-light"
            >
              Your wish has been placed. Thank you for adding your voice.
            </motion.p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
