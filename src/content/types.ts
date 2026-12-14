// The store's content model. Every "product" is a project; every "look" is a
// personal story that sits in the grid between products.

export const CATEGORIES = [
  { id: "conversion", label: "Conversion", meaning: "People who wanted to buy, and what got in the way" },
  { id: "retention", label: "Activation & Retention", meaning: "People who signed up, then left" },
  { id: "zero-to-one", label: "New Products (0→1)", meaning: "A problem with no product yet" },
  { id: "strategy", label: "Strategy & Judgment", meaning: "Decisions that needed a consistent lens" },
  { id: "didnt-work", label: "What Didn't Work", meaning: "Final sale: bets that lost, and what they taught me" },
  { id: "reading", label: "Reading", meaning: "Books I've read recently" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Collection = {
  number: string; // "003"
  name: string; // "Udemy"
  season: string; // "25–26"
};

export type Photo = { src: string; alt: string; caption?: string };

// A product page can carry a short PRD. Every section is optional, and a
// section with nothing in it doesn't render, so a thin project never shows
// empty headings.
export type Prd = {
  status: "Live" | "Shipped" | "Rolled back" | "In progress";
  problem: string[];
  hypothesis?: string;
  users?: string[];
  goals?: { goal: string; metric?: string }[];
  solution?: string[];
  alternatives?: { option: string; verdict: string }[];
  risks?: string[];
  outcome?: string[];
  next?: string[];
};

// Jaden's own retro on a project: the text says how it went, why, and what Jaden
// would do differently. Stars stay in the data but are no longer shown.
export type Review = {
  stars: 1 | 2 | 3 | 4 | 5;
  headline: string;
  body: string[];
  differently?: string[];
};

// One chapter of a larger story: a page that covers several bets (like the
// GMV Reboot) lists each bet as a chapter with one rounded number.
export type Chapter = {
  title: string;
  problem: string;
  did: string;
  result: string;
};

export type Product = {
  kind: "product";
  slug: string;
  number: string; // style number shown on the card, e.g. "002"
  name: string;
  label: string; // the company or context, like a brand name on a card
  role: string;
  category: CategoryId;
  collection: Collection;
  price: { value: string; qualifier?: string };
  summary: string;
  decision?: string; // the call I made, in one line; leads the product page
  howIDecide?: string[]; // 2–3 first-person sentences on the judgment behind it
  chapters?: Chapter[]; // for multi-bet stories, shown above the spec
  chaptersTitle?: string; // heading over the chapters; defaults to "The bets that won"
  details: string[]; // the problem
  composition: string[]; // the decision and its tradeoffs
  sizing: { label: string; value: string }[]; // team, timeline, scope
  care: string[]; // what it taught
  links?: { label: string; href: string }[];
  prd?: Prd; // when set, replaces Details and Composition with a spec
  review?: Review; // when set, replaces the Care accordion with a review block
  image?: Photo; // when set, replaces the numbered placeholder tile
  gallery?: Photo[]; // screenshots or photos shown on the product page
  galleryTitle?: string; // heading over the gallery; defaults to "In use"
  galleryLayout?: "strip" | "grid"; // strip for phone screens, grid for wide shots
  galleryNote?: string; // one line under the gallery heading, e.g. provenance
  pairsWith: string[]; // slugs of related products
};

export type Look = {
  kind: "look";
  slug: string;
  title: string;
  caption: string;
  body: string[];
  image?: Photo; // the cover shown on the grid tile
  gallery?: Photo[]; // the rest of the story, shown on the look's page
  pairsWith: string[];
};

export type Item = Product | Look;
