/**
 * ─────────────────────────────────────────────────────────────
 *  THE TRIBUTE — EDITABLE CONTENT
 *  Everything personal lives here. Update a caption, swap a
 *  photograph, or change a line of copy without touching layout.
 * ─────────────────────────────────────────────────────────────
 */

export const honoree = {
  firstName: "Adeyemo",
  middleName: "Stephen",
  lastName: "Olushola",
  fullName: "Adeyemo Stephen Olushola",
  shortName: "Dad",
  roles: "Father · Mentor · Friend",
  heroLabel: "A celebration of a remarkable life",
  heroSubtitle:
    "Celebrating a life of strength, wisdom, grace, and immeasurable impact.",
  heroNote: "With love, from your family",
} as const;

export const navLinks = [
  { label: "The Life", href: "#life" },
  { label: "Memories", href: "#memories" },
  { label: "A Letter", href: "#letter" },
  { label: "The Journey", href: "#journey" },
] as const;

export const legacyValues = [
  {
    numeral: "I",
    title: "Strength",
    copy: "Not the loud kind. The kind that shows up on the hard mornings, pays the fees, keeps the promise, and never mentions it again.",
  },
  {
    numeral: "II",
    title: "Wisdom",
    copy: "He rarely tells you what to do. He asks one question, waits, and lets you arrive at it yourself. It works every time.",
  },
  {
    numeral: "III",
    title: "Grace",
    copy: "He remembers your name, your work, your children's names. He makes people feel important without ever trying to.",
  },
] as const;

export const legacyCopy = {
  lead: "Some fathers teach by instruction. You taught by example.",
  paragraphs: [
    "It was never one big speech. It was the way you left the house before six and still had time to ask about school. The way you handled people who were unkind to you, and the way you never made us feel like any of it was a burden.",
    "There is a version of you we know better than anyone: the man at the head of the table who insists everyone eats before he does; the man who says one sentence and settles an argument; the man whose handwriting is on the back of every photograph in the house.",
    "You gave us a name and a standard. To be honest when it costs something. To be patient with people who are slower than us. To hold a family together without making a performance of it. If we have turned out well, it is because you were already there.",
    "The older we get, the more we understand what it took. So today we are not just wishing you a happy birthday. We are saying thank you, properly, while you can still hear us.",
  ],
  pullQuote:
    "A man is not measured by the years he has lived, but by the lives he has shaped.",
  signature: "With love, always — your children",
} as const;

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** A small archival note — place, year, or occasion. */
  meta?: string;
  objectPosition?: string;
};

/** Replace `src` with your own path in /public/images, or add photographs
 *  directly through the “Curate” panel on the website. */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "white-agbada-coral",
    src: "/images/white-agbada-coral.jpg",
    alt: "Adeyemo in a white agbada with gold embroidery, a red coral bead necklace and a striped fila, looking to one side.",
    caption: "Coral beads, a white agbada, and that look into the distance.",
    meta: "Studio portrait",
    objectPosition: "center 15%",
  },
  {
    id: "lions-convention",
    src: "/images/lions-convention.jpg",
    alt: "Adeyemo in a green Lions International shirt and sunglasses, holding a small Nigerian flag among fellow Lions outside a white marquee.",
    caption: "Green shirt, Nigerian flag, and his fellow Lions all around him.",
    meta: "Lions convention · MD 404 Nigeria",
    objectPosition: "center 40%",
  },
  {
    id: "white-gold-agbada",
    src: "/images/white-gold-agbada.jpg",
    alt: "Adeyemo seated in a white agbada with gold embroidery and a matching cap.",
    caption: "Seated, settled, and fully in charge of the frame.",
    meta: "Studio portrait",
    objectPosition: "center 20%",
  },
  {
    id: "royal-blue-agbada",
    src: "/images/royal-blue-agbada.jpg",
    alt: "Adeyemo in a royal blue agbada with silver embroidery and a matching striped cap, one hand on his chest.",
    caption: "Royal blue, hand on heart.",
    meta: "Studio portrait",
    objectPosition: "center 15%",
  },
  {
    id: "ankara-coral",
    src: "/images/ankara-coral.jpg",
    alt: "Adeyemo seated in a bright Ankara outfit with an elephant print and a coral bead necklace.",
    caption: "Only he could carry this much colour so calmly.",
    meta: "Studio portrait",
    objectPosition: "center 20%",
  },
  {
    id: "convention-steps",
    src: "/images/convention-steps.jpg",
    alt: "Adeyemo in a black and white patterned kaftan and sunglasses, standing on stone steps outside a modern building.",
    caption: "On the steps, looking like he planned the whole event.",
    meta: "On the road with the Lions",
    objectPosition: "center 22%",
  },
  {
    id: "lions-club-charter",
    src: "/images/lions-club-charter.jpg",
    alt: "Adeyemo in a yellow Lions Club vest and blue cap; the vest reads Lion Adeyemo Stephen, Charter Member, Lagos Renewed Yinka Bolarinwa Lions Club, District 404B4.",
    caption: "Charter Member. Service is not a hobby to him.",
    meta: "Lagos Renewed Yinka Bolarinwa Lions Club · District 404B4",
    objectPosition: "center 25%",
  },
  {
    id: "with-the-boys",
    src: "/images/with-the-boys.jpg",
    alt: "An older printed photograph of a younger Adeyemo in a white top, with two small boys on his lap.",
    caption: "Before the titles and the portraits: a father and his boys.",
    meta: "From the family album",
    objectPosition: "center 25%",
  },
  {
    id: "white-agbada-fila",
    src: "/images/white-agbada-fila.jpg",
    alt: "Adeyemo in a white agbada, glasses and a blue and green fila, hands clasped.",
    caption: "Glasses on, fila set just right.",
    meta: "Studio portrait",
    objectPosition: "center 20%",
  },
  {
    id: "morning-coat",
    src: "/images/morning-coat.jpg",
    alt: "Adeyemo in a grey morning coat, cream waistcoat and black cravat.",
    caption: "Formal, and not even slightly uncomfortable about it.",
    meta: "Dressed for the occasion",
    objectPosition: "center 20%",
  },
  {
    id: "navy-agbada-hands",
    src: "/images/navy-agbada-hands.jpg",
    alt: "Adeyemo in a navy agbada with white embroidery and a white cap, hands clasped in front of him.",
    caption: "Hands folded. Waiting for everyone else to be ready.",
    meta: "Studio portrait",
    objectPosition: "center 15%",
  },
  {
    id: "navy-agbada-smile",
    src: "/images/navy-agbada-smile.jpg",
    alt: "Adeyemo in a navy agbada and white cap, smiling at the camera.",
    caption: "The smile we were waiting for.",
    meta: "Studio portrait",
    objectPosition: "center 15%",
  },
  {
    id: "blue-kaftan",
    src: "/images/blue-kaftan.jpg",
    alt: "Adeyemo in a blue kaftan with gold and silver embroidery and a matching embroidered cap.",
    caption: "Blue and gold, and completely at ease.",
    meta: "Dressed for the occasion",
    objectPosition: "center 20%",
  },
  {
    id: "black-suit-cane",
    src: "/images/black-suit-cane.jpg",
    alt: "Adeyemo in a black three-piece suit with a paisley cravat, a red rose buttonhole and a walking cane.",
    caption: "Three-piece suit, a rose, a cane. A gentleman, plainly.",
    meta: "Studio portrait",
    objectPosition: "center 10%",
  },
];

export type JourneyChapter = {
  id: string;
  chapter: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  caption: string;
  closing: string;
  position?: string;
};

export const journeyChapters: JourneyChapter[] = [
  {
    id: "roots",
    chapter: "Chapter One",
    title: "Roots",
    copy: "Before the house, before the degrees, before any of us: a family, a name, and a way of doing things that was passed down without much explanation. It is still there in how we greet, how we eat, and how we show up for each other.",
    image: "/images/white-agbada-coral.jpg",
    alt: "Adeyemo in a white agbada, coral bead necklace and striped fila.",
    caption: "Coral beads and agbada. Where we come from, worn with pride.",
    closing: "The part we inherited.",
    position: "center 18%",
  },
  {
    id: "beginnings",
    chapter: "Chapter Two",
    title: "The Beginning of All This",
    copy: "He started with very little and never made a story out of it. He worked, saved, and quietly decided that his children would have an easier road than his. Every school fee, every holiday, every opportunity we took for granted was a decision he made first.",
    image: "/images/with-the-boys.jpg",
    alt: "An older printed photograph of a younger Adeyemo with two small boys on his lap.",
    caption: "The early years, with the boys on his lap.",
    closing: "None of it was ever about him.",
    position: "center 30%",
  },
  {
    id: "a-home-full-of-life",
    chapter: "Chapter Three",
    title: "A Full House",
    copy: "Sunday lunch for however many people turned up. Cousins on the floor. Music too loud. Someone sent to the shop and someone else sent after them. He never once complained about the noise — and if he did, he complained with the door open.",
    image: "/images/ankara-coral.jpg",
    alt: "Adeyemo seated in a bright Ankara outfit with a coral bead necklace.",
    caption: "The man at the centre of every full house.",
    closing: "Every plate was worth washing.",
    position: "center 20%",
  },
  {
    id: "the-harvest",
    chapter: "Chapter Four",
    title: "His People",
    copy: "The reward for a life spent being good to people is not a thing you can wrap. It is the room filling up. It is old colleagues driving across town. It is a Charter Member of the Lagos Renewed Yinka Bolarinwa Lions Club, in green, surrounded by people who came because of him.",
    image: "/images/lions-convention.jpg",
    alt: "Adeyemo in a green Lions International shirt, holding a Nigerian flag among fellow Lions.",
    caption: "Among his fellow Lions, flag in hand.",
    closing: "He would hate the fuss. Read it anyway.",
    position: "center 30%",
  },
  {
    id: "this-moment",
    chapter: "Chapter Five",
    title: "Today",
    copy: "Here he is: still sharp, still dressed for the occasion, still the first one to ask whether you've eaten. There are more chapters to come. Today is simply our turn to say what we should have been saying all along.",
    image: "/images/navy-agbada-smile.jpg",
    alt: "Adeyemo in a navy agbada and white cap, smiling toward the camera.",
    caption: "Still here. Still ours. Still Dad.",
    closing: "Still here. Still ours.",
    position: "center 18%",
  },
];

export const letter = {
  greeting: "Dear Dad,",
  paragraphs: [
    "Today, we celebrate more than just another birthday. We celebrate a man whose life has been a blessing, whose wisdom continues to guide, and whose strength has inspired those fortunate enough to know him.",
    "Thank you for the sacrifices, the lessons, the encouragement, and the countless ways you have made life better for the people around you.",
    "May this new chapter bring you good health, lasting happiness, peace, and countless reasons to smile.",
    "You deserve to be celebrated, today and always.",
  ],
  closing: "Happy Birthday, Dad.",
  signoff: "With all our love",
  postscript:
    "P.S. — We know you will say we shouldn't have made a fuss. We made one anyway.",
} as const;

export type Wish = {
  id: string;
  name: string;
  message: string;
};

export const seedWishes: Wish[] = [
  {
    id: "seed-1",
    name: "Your children",
    message:
      "You still call to ask whether I've eaten. Grown as we are, thank you for never stopping.",
  },
  {
    id: "seed-2",
    name: "The family",
    message:
      "You gave us a name people trust. We spend every day trying to be worthy of it.",
  },
  {
    id: "seed-3",
    name: "All of us",
    message:
      "For the fees you paid quietly, the advice we ignored, and the welcome that never depended on us getting it right — thank you.",
  },
];
