import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { galleryPhotos, type GalleryPhoto } from "../lib/content";
import { useGalleryUploads } from "../lib/photos";
import { GoldDust, Reveal, SectionLabel, icons } from "./ui";
import { cn } from "../utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const HIDDEN_KEY = "aso-hidden-gallery-photos";

type DisplayPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  meta?: string;
  objectPosition?: string;
  isUpload: boolean;
};

const layouts = [
  { span: "md:col-span-5", aspect: "aspect-[4/5]", offset: "" },
  { span: "md:col-span-7", aspect: "aspect-[7/5]", offset: "md:mt-14" },
  { span: "md:col-span-4", aspect: "aspect-[3/4]", offset: "" },
  { span: "md:col-span-4", aspect: "aspect-[3/4]", offset: "md:mt-10" },
  { span: "md:col-span-4", aspect: "aspect-[3/4]", offset: "md:mt-20" },
  { span: "md:col-span-7", aspect: "aspect-[7/5]", offset: "md:mt-4" },
  { span: "md:col-span-5", aspect: "aspect-[4/5]", offset: "md:mt-8" },
  { span: "md:col-span-12", aspect: "aspect-[16/9] md:aspect-[16/7]", offset: "md:mt-6" },
] as const;

function readHidden(): string[] {
  try {
    const raw = localStorage.getItem(HIDDEN_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export default function Gallery() {
  const { uploads, addFiles, updateCaption, remove, error, busy } =
    useGalleryUploads();
  const [hidden, setHidden] = useState<string[]>(readHidden);
  const [manageOpen, setManageOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(HIDDEN_KEY, JSON.stringify(hidden));
    } catch {
      /* preference is non-critical */
    }
  }, [hidden]);

  useEffect(() => {
    if (manageOpen) setLightboxIndex(null);
  }, [manageOpen]);

  const photos: DisplayPhoto[] = useMemo(() => {
    const defaults: DisplayPhoto[] = galleryPhotos
      .filter((photo: GalleryPhoto) => !hidden.includes(photo.id))
      .map((photo) => ({ ...photo, isUpload: false }));
    const uploaded: DisplayPhoto[] = uploads.map((photo) => ({
      id: photo.id,
      src: photo.src,
      alt: photo.caption || photo.name,
      caption: photo.caption,
      meta: "Added by the family",
      isUpload: true,
    }));
    return [...defaults, ...uploaded];
  }, [hidden, uploads]);

  const toggleHidden = (id: string) => {
    setHidden((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]
    );
  };

  const handleFiles = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files?.length) {
        void addFiles(event.target.files);
      }
      event.target.value = "";
    },
    [addFiles]
  );

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files?.length) {
      void addFiles(event.dataTransfer.files);
    }
  };

  const openLightbox = (index: number) => setLightboxIndex(index);

  return (
    <section
      id="memories"
      className="relative overflow-hidden border-t border-ink/10 bg-paper grain-light"
      aria-labelledby="gallery-title"
    >
      <GoldDust count={8} className="opacity-30" />
      <div className="relative mx-auto max-w-[100rem] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="flex flex-col justify-between gap-10 border-b border-ink/15 pb-10 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>The Memories Gallery</SectionLabel>
            <h2
              id="gallery-title"
              className="mt-6 font-serif text-[clamp(2.6rem,6.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.015em] text-ink"
            >
              Moments That Tell{" "}
              <em className="font-normal italic">Our Story</em>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-ink/60 sm:text-[0.95rem]">
              A collection of memories, milestones, laughter, and moments worth
              holding on to. Some of these were borrowed from other people's
              walls. Nobody minded.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-[17rem] text-left font-serif text-[0.98rem] font-light italic leading-snug text-stone lg:text-right">
              {photos.length} {photos.length === 1 ? "photograph" : "photographs"}.
              The rest of the story is still being lived.
            </p>
            <button
              type="button"
              onClick={() => setManageOpen(true)}
              className="group inline-flex items-center gap-3 border border-ink/25 px-5 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
            >
              <icons.Camera className="h-4 w-4" />
              Curate the collection
              <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full border border-champagne/40 text-[0.62rem]">
                +
              </span>
            </button>
          </Reveal>
        </div>

        {photos.length === 0 ? (
          <div className="mt-16 border border-ink/15 px-6 py-20 text-center">
            <p className="font-serif text-2xl text-ink">The wall is waiting.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
              No photographs are currently on display. Restore the original
              collection or add a few of your own.
            </p>
            <button
              type="button"
              onClick={() => setManageOpen(true)}
              className="mt-7 inline-flex items-center gap-2 border border-ink/25 px-5 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] hover:bg-ink hover:text-ivory"
            >
              Open the collection <icons.ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-12 md:gap-x-6 md:gap-y-4">
            {photos.map((photo, index) => {
              const layout = layouts[index % layouts.length];
              return (
                <motion.figure
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.85, ease: EASE, delay: (index % 3) * 0.05 }}
                  className={cn(
                    "group min-w-0",
                    layout.span,
                    layout.offset,
                    "col-span-1 sm:col-span-1",
                    index === photos.length - 1 &&
                      photos.length % 8 === 1 &&
                      "md:col-start-5"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="relative block w-full overflow-hidden bg-ink/5 text-left focus-visible:outline-offset-4"
                    aria-label={`View photograph: ${photo.caption}`}
                  >
                    <div className={cn("relative w-full overflow-hidden", layout.aspect)}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: photo.objectPosition ?? "center" }}
                        className="photo-grade h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <span className="text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/85">
                          Open photograph
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/50 text-ivory">
                          <icons.ArrowRight className="h-4 w-4 -rotate-45" />
                        </span>
                      </span>
                      {photo.isUpload ? (
                        <span
                          aria-hidden="true"
                          className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_0_3px_rgba(11,16,23,0.3)]"
                        />
                      ) : null}
                    </div>
                  </button>
                  <figcaption className="mt-3 border-b border-ink/10 pb-2.5">
                    {photo.meta ? (
                      <p className="mb-1.5 text-[0.5rem] font-medium uppercase tracking-[0.2em] text-stone/75">
                        {photo.meta}
                      </p>
                    ) : null}
                    <p className="text-pretty font-serif text-[1rem] font-light leading-snug text-ink/70">
                      {photo.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        )}

        <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-ink/15 pt-8 sm:flex-row">
          <p className="text-center font-serif text-lg font-light italic text-ink/60 sm:text-left">
            If you have a photograph that belongs here, the wall is still growing.
          </p>
          <button
            type="button"
            onClick={() => setManageOpen(true)}
            className="group inline-flex items-center gap-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-bronze transition-colors hover:text-ink"
          >
            Add or replace photographs
            <icons.Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {manageOpen && (
          <ManagePanel
            uploads={uploads}
            busy={busy}
            error={error}
            dragging={dragging}
            onDragging={setDragging}
            onClose={() => setManageOpen(false)}
            onChoose={() => fileInput.current?.click()}
            onDrop={handleDrop}
            onRemove={remove}
            onUpdateCaption={updateCaption}
            hidden={hidden}
            onToggleHidden={toggleHidden}
            onRestore={() => setHidden([])}
          />
        )}
      </AnimatePresence>

      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFiles}
        className="sr-only"
        aria-label="Upload photographs to the gallery"
      />
    </section>
  );
}

/* ───────────────────────────── Lightbox ───────────────────────────── */

function Lightbox({
  photos,
  startIndex,
  onClose,
}: {
  photos: DisplayPhoto[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const photo = photos[index];

  const next = useCallback(
    () => setIndex((current) => (current + 1) % photos.length),
    [photos.length]
  );
  const previous = useCallback(
    () => setIndex((current) => (current - 1 + photos.length) % photos.length),
    [photos.length]
  );

  useEffect(() => {
    restoreFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      restoreFocus.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, previous, onClose]);

  if (!photo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-[#070b10]/98 text-ivory backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between border-b border-ivory/10 px-5 py-4 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rotate-45 bg-champagne" aria-hidden="true" />
          <p className="text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/60">
            The photograph collection
          </p>
        </div>
        <div className="flex items-center gap-5">
          <p className="text-[0.58rem] tracking-[0.2em] text-ivory/50" aria-live="polite">
            <span className="text-champagne">{String(index + 1).padStart(2, "0")}</span>
            <span className="mx-2 text-ivory/25">/</span>
            {String(photos.length).padStart(2, "0")}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne"
          >
            <icons.Close className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-16 sm:py-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={previous}
          aria-label="Previous photograph"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/15 bg-ink/40 text-ivory/70 backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne sm:left-5"
        >
          <icons.ChevronLeft className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="max-h-full max-w-full object-contain shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)]"
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={next}
          aria-label="Next photograph"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/15 bg-ink/40 text-ivory/70 backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne sm:right-5"
        >
          <icons.ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        className="border-t border-ivory/10 px-5 pb-4 pt-4 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl items-start justify-between gap-6">
          <p className="max-w-2xl text-pretty font-serif text-lg font-light italic leading-snug text-ivory/85 sm:text-xl">
            {photo.caption}
          </p>
          <p className="hidden shrink-0 text-[0.5rem] font-medium uppercase tracking-[0.24em] text-ivory/35 sm:block">
            Use ← → to browse
          </p>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
          {photos.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to photograph ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "relative h-12 w-16 shrink-0 overflow-hidden border transition-all duration-300 sm:h-14 sm:w-20",
                i === index
                  ? "border-champagne opacity-100"
                  : "border-transparent opacity-35 hover:opacity-70"
              )}
            >
              <img src={item.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── Curate panel ─────────────────────────── */

function ManagePanel({
  uploads,
  busy,
  error,
  dragging,
  onDragging,
  onClose,
  onChoose,
  onDrop,
  onRemove,
  onUpdateCaption,
  hidden,
  onToggleHidden,
  onRestore,
}: {
  uploads: ReturnType<typeof useGalleryUploads>["uploads"];
  busy: boolean;
  error: string | null;
  dragging: boolean;
  onDragging: (value: boolean) => void;
  onClose: () => void;
  onChoose: () => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
  onRemove: (id: string) => Promise<void>;
  onUpdateCaption: (id: string, caption: string) => Promise<void>;
  hidden: string[];
  onToggleHidden: (id: string) => void;
  onRestore: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[110] bg-ink/55 backdrop-blur-[3px]"
        aria-hidden="true"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.55, ease: EASE }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="manage-title"
        className="fixed inset-y-0 right-0 z-[115] flex w-full max-w-md flex-col border-l border-ink/10 bg-ivory shadow-[-30px_0_80px_-40px_rgba(11,16,23,0.5)]"
      >
        <div className="flex items-start justify-between gap-6 border-b border-ink/10 px-6 py-6">
          <div>
            <p className="eyebrow text-bronze">Private collection</p>
            <h2 id="manage-title" className="mt-2 font-serif text-3xl font-light text-ink">
              Curate the photographs
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close the photograph panel"
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-ink/20 text-ink/60 transition-colors hover:border-ink hover:text-ink"
          >
            <icons.Close className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div
            onDragOver={(event) => {
              event.preventDefault();
              onDragging(true);
            }}
            onDragLeave={() => onDragging(false)}
            onDrop={onDrop}
            className={cn(
              "border border-dashed px-5 py-8 text-center transition-colors",
              dragging ? "border-bronze bg-champagne/10" : "border-ink/25 bg-paper/50"
            )}
          >
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-bronze/40 text-bronze">
              <icons.Upload className="h-5 w-5" />
            </span>
            <p className="mt-4 font-serif text-xl font-light text-ink">
              Add photographs to the wall
            </p>
            <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-ink/55">
              Drag and drop your images here, or choose them from your device.
              Add as many as you like.
            </p>
            <button
              type="button"
              onClick={onChoose}
              disabled={busy}
              className="mt-5 inline-flex items-center gap-2 border border-ink/25 px-4 py-2.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-ivory disabled:opacity-50"
            >
              <icons.Plus className="h-3.5 w-3.5" />
              {busy ? "Saving…" : "Choose photographs"}
            </button>
            <p className="mt-4 text-[0.55rem] uppercase tracking-[0.18em] text-stone/80">
              Originals kept at full quality · stored only on this device
            </p>
          </div>

          {error ? (
            <p role="alert" className="mt-4 border-l-2 border-bronze bg-paper px-3 py-2 text-xs text-ink/70">
              {error}
            </p>
          ) : null}

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-bronze">
                Your additions
              </h3>
              <span className="text-[0.55rem] tracking-[0.15em] text-stone">
                {uploads.length}
              </span>
            </div>

            {uploads.length === 0 ? (
              <p className="mt-3 border-t border-ink/10 pt-4 text-sm leading-relaxed text-stone">
                The curated collection is on display. Every new photograph you add
                will appear at the end of the gallery.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-ink/10 border-t border-ink/10">
                {uploads.map((photo) => (
                  <li key={photo.id} className="flex gap-4 py-4">
                    <img
                      src={photo.src}
                      alt=""
                      className="h-20 w-16 shrink-0 border border-ink/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor={`caption-${photo.id}`}
                        className="text-[0.5rem] font-medium uppercase tracking-[0.2em] text-bronze"
                      >
                        Caption
                      </label>
                      <input
                        id={`caption-${photo.id}`}
                        defaultValue={photo.caption}
                        onBlur={(event) => void onUpdateCaption(photo.id, event.target.value)}
                        maxLength={140}
                        className="mt-1 w-full border border-ink/15 bg-ivory px-2.5 py-2 font-serif text-sm italic text-ink outline-none transition-colors focus:border-bronze"
                      />
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="truncate text-[0.58rem] text-stone/80">
                          {photo.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => void onRemove(photo.id)}
                          className="flex shrink-0 items-center gap-1.5 text-[0.52rem] uppercase tracking-[0.16em] text-ink/50 transition-colors hover:text-bronze"
                        >
                          <icons.Trash className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-bronze">
                The original collection
              </h3>
              <span className="text-[0.55rem] tracking-[0.15em] text-stone">
                {galleryPhotos.length}
              </span>
            </div>
            <ul className="mt-3 divide-y divide-ink/10 border-t border-ink/10">
              {galleryPhotos.map((photo) => {
                const isHidden = hidden.includes(photo.id);
                return (
                  <li
                    key={photo.id}
                    className={cn("flex items-center gap-3 py-3", isHidden && "opacity-50")}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      className="h-12 w-10 shrink-0 border border-ink/10 object-cover"
                    />
                    <p className="min-w-0 flex-1 truncate font-serif text-sm italic text-ink/70">
                      {photo.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleHidden(photo.id)}
                      aria-label={isHidden ? "Show this photograph" : "Hide this photograph"}
                      aria-pressed={!isHidden}
                      className="flex h-7 w-7 shrink-0 items-center justify-center border border-ink/15 text-ink/50 transition-colors hover:border-ink hover:text-ink"
                    >
                      {isHidden ? (
                        <icons.EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <icons.Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            {hidden.length > 0 ? (
              <button
                type="button"
                onClick={onRestore}
                className="mt-4 text-[0.55rem] uppercase tracking-[0.18em] text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-ink"
              >
                Restore all hidden photographs
              </button>
            ) : null}
          </div>

          <p className="mt-8 border-t border-ink/10 pt-5 text-[0.62rem] leading-relaxed text-stone">
            A note on privacy: photographs and captions are kept in your browser’s
            local storage. Nothing is uploaded to a server, and no one else can see
            what you add.
          </p>
        </div>
      </motion.aside>
    </>
  );
}
