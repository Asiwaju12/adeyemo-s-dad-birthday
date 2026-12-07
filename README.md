# A Birthday Tribute — Adeyemo Stephen Olushola

A premium, editorial-style digital tribute. Built with React, Vite, Tailwind CSS and Framer Motion.

## Editing the words

All personal copy lives in **`src/lib/content.ts`** — the honoree's name, the hero subtitle, the legacy letter, the gallery captions, the five journey chapters and the birthday message. Change a line there and it updates across the site.

## Adding, replacing or removing photographs

There are three ways, in order of ease:

1. **On the website** — open *Memories → Curate the collection* to upload photographs of any size, edit captions, remove them, or hide the originals. The photograph's original file is stored in the browser (IndexedDB), so quality is preserved. In *A Life, in Chapters*, each chapter has its own “Add / Replace photograph” control.
2. **As site defaults** — drop your files into `public/images/` and update the `src` values in `galleryPhotos` and `journeyChapters` in `src/lib/content.ts`. Current files: `black-suit-cane.jpg` (hero), `navy-agbada-hands.jpg` (legacy), `white-agbada-coral.jpg`, `lions-convention.jpg`, `white-gold-agbada.jpg`, `royal-blue-agbada.jpg`, `ankara-coral.jpg`, `convention-steps.jpg`, `lions-club-charter.jpg`, `with-the-boys.jpg`, `white-agbada-fila.jpg`, `morning-coat.jpg`, `navy-agbada-smile.jpg`, `blue-kaftan.jpg`.
3. **Hiding a default** — use the eye icon in the Curate panel to take any default photograph off the wall without deleting it.

Photographs added in the browser are private to that device; nothing is uploaded to a server.

## Notes

- Responsive from small phones to wide desktops.
- Honours `prefers-reduced-motion`; all animation is disabled or reduced accordingly.
- Built for accessibility: semantic landmarks, visible focus states, labelled controls, keyboard-navigable lightbox (← →, Esc).
