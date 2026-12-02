import type { Collection, Product } from "./types";

// Metrics come from Jaden's Experience Database. Rounded on purpose; the
// qualifier (significant, directional) always travels with the number.

const SPRING_25: Collection = { number: "002", name: "ScribeUp + Mucker", season: "SP25" };
const UDEMY: Collection = { number: "003", name: "Udemy", season: "25–26" };
const STAMPED: Collection = { number: "004", name: "Stamped", season: "26" };
const READING: Collection = { number: "005", name: "Reading list", season: "26" };

// Books: the shelf part of the store. Notes are Jaden's to write; until then a
// book shows its cover, author and year, and the empty sections stay hidden.
// Covers are hotlinked from Open Library (covers.openlibrary.org).
function book(b: {
  slug: string;
  number: string;
  title: string;
  author: string;
  year: string;
  cover: number;
  summary: string;
  pairsWith?: string[];
}): Product {
  return {
    kind: "product",
    slug: b.slug,
    number: b.number,
    name: b.title,
    label: b.author,
    role: `Novel, ${b.year}`,
    category: "library",
    collection: READING,
    price: { value: "Notes coming soon" },
    summary: b.summary,
    details: [],
    composition: [],
    sizing: [
      { label: "Author", value: b.author },
      { label: "Published", value: b.year },
    ],
    care: [],
    image: {
      src: `https://covers.openlibrary.org/b/id/${b.cover}-L.jpg`,
      alt: `Cover of ${b.title} by ${b.author}`,
    },
    pairsWith: b.pairsWith ?? [],
  };
}

export const products: Product[] = [
  {
    kind: "product",
    slug: "stamped",
    number: "001",
    name: "Stamped",
    label: "Independent",
    role: "Founder, PM and builder",
    category: "knitwear",
    collection: STAMPED,
    price: { value: "100+ decisions logged", qualifier: "live product" },
    summary:
      "A city-ranking app. Rank the places you've been head-to-head, then see whose travel taste matches yours.",
    details: [
      "After a solo trip to Iceland, friends kept asking me which stops were worth it, even with Reddit and every guide a search away. People trust recommendations from someone whose taste they know.",
      "The question: can that behavior become a product, the way Beli did it for restaurants?",
    ],
    composition: [
      "Three versions, two killed on purpose. A single score per city died on frequency and input cost. Spot-level ranking died because friends rarely share enough spots to compare. City ranking with a social match score is what's live.",
      "Before building ratings, I ran a variance test. 10 of 13 rating dimensions were consensus, not taste, so ratings were cut in favor of head-to-head comparisons.",
      "A match score needs about 30 shared-eligible cities per person, but ranking 30 in one sitting takes around 8 minutes. So the first run ranks about 10 in under two minutes, and the rest backfill over time.",
      "Every pairwise judgement is stored with its timestamp. A sorted list can't be turned back into the comparisons that made it, and those comparisons are what any future similarity model trains on.",
    ],
    sizing: [
      { label: "Team", value: "Solo, with AI-assisted development" },
      { label: "Timeline", value: "Aug 2026 – present" },
      { label: "Stack", value: "Next.js, Supabase, Vercel, Resend" },
      { label: "Scope", value: "About 3,000 seeded cities, magic-link auth, similarity engine" },
    ],
    care: [
      "Reversibility sets the rigor: expensive-to-reverse decisions get tested, cheap ones get a gut call.",
      "Never show a confident number built on thin data. Gate it or shrink it.",
      "Size a risk before acting on it.",
    ],
    links: [{ label: "Visit openstamped.com", href: "https://www.openstamped.com" }],
    image: { src: "/products/stamped/list.webp", alt: "Stamped: a ranked list of cities with scores" },
    gallery: [
      { src: "/products/stamped/add-cities.webp", alt: "Picking cities you've been to from a grid", caption: "Onboarding: pick up to 10 cities to start" },
      { src: "/products/stamped/compare.webp", alt: "Two city cards side by side: Singapore and Paris", caption: "Head-to-head: which do you prefer?" },
      { src: "/products/stamped/result.webp", alt: "Singapore landed at number 2 of 10 ranked cities", caption: "The comparison places the city in your list" },
      { src: "/products/stamped/city-details.webp", alt: "Tags for what a city was good for, who you went with, and when", caption: "Optional context: tags, company, date" },
      { src: "/products/stamped/list.webp", alt: "A ranked list of cities with scores", caption: "Your list, ranked" },
      { src: "/products/stamped/profile.webp", alt: "Profile with followers and a Compare list (names blurred)", caption: "Profile and Compare, the social layer" },
    ],
    pairsWith: ["ai-diligence-framework", "empty-cart-recs"],
  },
  {
    kind: "product",
    slug: "empty-cart-recs",
    number: "002",
    name: "Empty-Cart Recs",
    label: "Udemy",
    role: "Associate Product Manager",
    category: "tops",
    collection: UDEMY,
    price: { value: "+2% net GMV", qualifier: "statistically significant" },
    summary:
      "Turning a dead end into a route back to discovery, by reusing what already worked.",
    details: [
      "About 1 in 5 users reached an empty cart. Only about 5% of them went on to add another course.",
      "Hypothesis: a credible path back to discovery would lift browsing, checkout intent and GMV.",
    ],
    composition: [
      "Four options were on the table: a new cart-specific model, the existing model with bespoke UI, an existing recommendation unit as-is, or a richer discovery experience.",
      "I chose to reuse an existing recommendation unit as the V0, personalized for signed-in users and generic for anonymous ones. It was the cheapest test that still answered the question.",
      "Result: about +4% checkout intent and +2% net GMV in measured markets, both statistically significant, roughly $3M in annualized GMV.",
    ],
    sizing: [
      { label: "Team", value: "PM with engineering and data science" },
      { label: "Timeline", value: "2025–26" },
      { label: "Scope", value: "Consumer marketplace cart, 185M monthly visits" },
    ],
    care: ["Earn complexity. Infrastructure and polish follow validated behavior, not the other way round."],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/udemy/empty-cart.webp",
        alt: "Udemy's empty cart page with a 'Learners are viewing' course carousel",
        caption: "The empty cart with a recommendation unit, as it looks on udemy.com today. The live page may have changed since my version shipped.",
      },
    ],
    image: { src: "/products/tiles/empty-cart-recs.webp", alt: "Udemy's empty cart with a recommendation unit" },
    pairsWith: ["contextual-auth-test", "bfcm-destination"],
  },
  {
    kind: "product",
    slug: "bfcm-destination",
    number: "003",
    name: "BFCM Destination",
    label: "Udemy",
    role: "Associate Product Manager",
    category: "outerwear",
    collection: UDEMY,
    price: { value: "$100K+ GMV lift", qualifier: "one-week campaign" },
    summary:
      "The main converting page in Udemy's highest-revenue week, on a deadline that couldn't move.",
    details: [
      "Black Friday and Cyber Monday is Udemy's biggest week. The sale journey had too many messages and too many decisions for users who already intended to buy.",
    ],
    composition: [
      "Design wanted a distinct campaign experience. Engineering needed reusable components and low infrastructure risk. Both were right about what they were protecting.",
      "The resolution: a distinct page structure and merchandising sequence, built on existing course, bundle, subscription and discovery components.",
      "Shipped on time, with a six-figure lift in consumer GMV over the one-week campaign. The format was reused for later campaigns.",
    ],
    sizing: [
      { label: "Team", value: "Design, engineering, data science, marketing" },
      { label: "Timeline", value: "Fixed launch date, BFCM 2025" },
      { label: "Scope", value: "Primary converting page, peak-revenue week" },
    ],
    care: ["Find what each function is truly protecting, then build the path that protects the shared outcome."],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/udemy/bfcm-hero.webp",
        alt: "The Udemy Black Friday and Cyber Monday Sale page: hero and five numbered hot topics",
        caption: "One message up top, then five numbered topics instead of a wall of offers.",
      },
      {
        src: "/products/udemy/bfcm-bundle.webp",
        alt: "A topic section with a two-course bundle and an Add all to cart button",
        caption: "Each topic leads with a bundle, built from the existing course and bundle components.",
      },
      {
        src: "/products/udemy/bfcm-plan.webp",
        alt: "A Personal Plan subscription banner at the end of the page",
        caption: "The subscription path closes the page, for learners who want more than one course.",
      },
    ],
    galleryNote: "Udemy's campaign page as it looks today, which may differ from the version that shipped in 2025. Instructor and model photos blurred.",
    image: { src: "/products/tiles/bfcm-destination.webp", alt: "The Udemy Black Friday and Cyber Monday Sale page" },
    pairsWith: ["empty-cart-recs", "scribeup-onboarding"],
  },
  {
    kind: "product",
    slug: "scribeup-onboarding",
    number: "004",
    name: "Onboarding + Cancellation",
    label: "ScribeUp",
    role: "Product Manager Intern",
    category: "tops",
    collection: SPRING_25,
    price: { value: "+15% 30-day retention" },
    summary:
      "Two opaque journeys in a subscription-management app, made legible.",
    details: [
      "Users arriving through bank portals didn't understand what ScribeUp did and left quickly. Session recordings showed unfamiliarity, not intent, was the problem.",
      "Cancellation had its own black box: some providers couldn't support one-click cancellation, and users couldn't tell how much work the fallback would take.",
    ],
    composition: [
      "Onboarding became a contextual tour that explained value where users landed.",
      "For unsupported providers, a transparent fallback showed required fields and expected time-to-complete instead of a dead end. It became the default cancellation experience.",
    ],
    sizing: [
      { label: "Team", value: "Product-side contributor in a partner-dependent funnel" },
      { label: "Timeline", value: "Jan – Apr 2025" },
      { label: "Scope", value: "Series A fintech, bank-partner onboarding" },
    ],
    care: ["Perceived effort matters as much as actual effort. Say how long something will take."],
    galleryTitle: "Sketches",
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/scribeup.webp",
        alt: "Flow sketch: cancellation before (dead end) and after (transparent fallback)",
        caption: "Cancellation, before and after. A sketch of the change, not the shipped UI.",
      },
      {
        src: "/products/scribeup-onboarding.webp",
        alt: "Flow sketch: onboarding from a bank portal, before and after the contextual tour",
        caption: "Onboarding from a bank portal, before and after.",
      },
    ],
    image: { src: "/products/tiles/scribeup-onboarding.webp", alt: "Sketch of the cancellation flow, before and after" },
    pairsWith: ["contextual-auth-test", "bfcm-destination"],
  },
  {
    kind: "product",
    slug: "ai-diligence-framework",
    number: "005",
    name: "AI Diligence Framework",
    label: "Mucker Capital",
    role: "Venture Investor Analyst Intern",
    category: "bottoms",
    collection: SPRING_25,
    price: { value: "50+ startups evaluated" },
    summary: "A product lens for judging AI and SaaS startups, built from evaluating more than fifty of them.",
    details: [
      "Early-stage AI products demo well. The question for investors is whether they survive contact with a real workflow.",
    ],
    composition: [
      "I evaluated startups on time-to-value, output reliability, onboarding friction, trust, workflow stickiness, adoption risk and defensibility, and QA-tested more than ten agentic tools hands-on.",
      "The analysis fed partner memos and contributed to a $6.5M investment decision.",
    ],
    sizing: [
      { label: "Team", value: "Analyst supporting fund partners" },
      { label: "Timeline", value: "Jan – Apr 2025" },
      { label: "Scope", value: "AI and B2B SaaS, $70M and $240M funds" },
    ],
    care: ["AI adoption fails at trust and workflow fit far more often than at the demo."],
    galleryTitle: "The framework",
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/diligence.webp",
        alt: "The seven questions: time-to-value, output reliability, onboarding friction, trust, workflow stickiness, adoption risk, defensibility",
        caption: "The seven questions I asked of every AI product.",
      },
    ],
    image: { src: "/products/tiles/ai-diligence-framework.webp", alt: "The seven-question diligence framework" },
    pairsWith: ["stamped"],
  },
  {
    kind: "product",
    slug: "contextual-auth-test",
    number: "006",
    name: "Contextual Auth Test",
    label: "Udemy",
    role: "Associate Product Manager",
    category: "archive",
    collection: UDEMY,
    price: { value: "−2% trial starts", qualifier: "significant, rolled back" },
    summary: "A test that lost, was rolled back, and changed how I design experiments.",
    details: [
      "About 81% of users dropped between the Personal Plan call-to-action and checkout. Only about 55% made it through sign-in to see checkout at all.",
      "Hypothesis: a contextual sign-in screen would keep the journey continuous and reinforce the plan's value.",
    ],
    composition: [
      "Trial starts fell about 2%, statistically significant, and post-landing drop-off rose. The treatment was rolled back.",
      "The test bundled three assumptions (reassurance, information, visual continuity) into one change, so the loss couldn't say which one was wrong.",
    ],
    sizing: [
      { label: "Team", value: "PM with design and engineering" },
      { label: "Timeline", value: "2025–26" },
      { label: "Scope", value: "Personal Plan trial funnel" },
    ],
    care: [
      "Sign-in is a completion task, not another persuasion moment.",
      "Isolate assumptions before combining them.",
    ],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/udemy/auth-start.webp",
        alt: "A Udemy course page with the 'Start subscription' panel",
        caption: "Where the flow starts: a learner clicks “Start subscription” on a course page.",
      },
      {
        src: "/products/udemy/auth-signup.webp",
        alt: "Udemy's generic 'Sign up with email' page",
        caption: "The sign-up step the test tried to replace with a contextual screen. The treatment lost, so this generic version is what's live.",
      },
    ],
    image: { src: "/products/tiles/contextual-auth-test.webp", alt: "Udemy's Start subscription panel" },
    pairsWith: ["empty-cart-recs", "scribeup-onboarding"],
  },
  book({
    slug: "an-apprenticeship",
    number: "007",
    title: "An Apprenticeship or The Book of Pleasures",
    author: "Clarice Lispector",
    year: "1969",
    cover: 7958146,
    summary: "Two people in Rio slowly learning how to love, and how to be alone first.",
    pairsWith: ["unbearable-lightness", "anxious-people"],
  }),
  book({
    slug: "anxious-people",
    number: "008",
    title: "Anxious People",
    author: "Fredrik Backman",
    year: "2019",
    cover: 13128233,
    summary: "A botched bank robbery turns into a hostage situation at an apartment viewing.",
    pairsWith: ["an-apprenticeship", "cats-cradle"],
  }),
  book({
    slug: "unbearable-lightness",
    number: "009",
    title: "The Unbearable Lightness of Being",
    author: "Milan Kundera",
    year: "1984",
    cover: 40853,
    summary: "Four lives in Prague around 1968, and whether a life lived once weighs anything.",
    pairsWith: ["an-apprenticeship", "cats-cradle"],
  }),
  book({
    slug: "ready-player-one",
    number: "010",
    title: "Ready Player One",
    author: "Ernest Cline",
    year: "2011",
    cover: 8185004,
    summary: "A treasure hunt inside a virtual world, built on 1980s pop culture.",
    pairsWith: ["stamped", "cats-cradle"],
  }),
  book({
    slug: "cats-cradle",
    number: "011",
    title: "Cat's Cradle",
    author: "Kurt Vonnegut",
    year: "1963",
    cover: 14823365,
    summary: "A writer researching the atomic bomb stumbles toward the end of the world.",
    pairsWith: ["unbearable-lightness", "anxious-people"],
  }),
];
