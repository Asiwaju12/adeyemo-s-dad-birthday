import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { honoree } from "../lib/content";
import { Diamond, Monogram } from "./ui";

const EASE = [0.76, 0, 0.24, 1] as const;

/** A short, restrained opening curtain — the first page of a printed tribute. */
export default function Intro() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reduceMotion);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: EASE }}
          className="pointer-events-none fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ink text-ivory grain"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,169,106,0.12),transparent_65%)]" />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative flex flex-col items-center"
          >
            <Monogram className="h-14 w-14" />
            <div className="mt-6 flex items-center gap-3 text-champagne/70">
              <span className="h-px w-10 bg-current opacity-50" />
              <Diamond className="h-2 w-2" />
              <span className="h-px w-10 bg-current opacity-50" />
            </div>
            <p className="mt-6 text-[0.55rem] font-medium uppercase tracking-[0.34em] text-ivory/50">
              For Dad, on his birthday
            </p>
            <p className="mt-3 font-serif text-lg font-light tracking-wide text-ivory/90">
              {honoree.fullName}
            </p>
          </motion.div>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.25, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-champagne to-transparent"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
