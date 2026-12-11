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
    category: "reading",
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
    category: "zero-to-one",
    collection: STAMPED,
    price: { value: "100+ decisions logged", qualifier: "live product" },
    summary:
      "Travel advice is everywhere, but it's hard to know whose taste matches yours.",
    decision: "Rank cities head to head instead of rating them, after a test showed most ratings measured consensus, not taste.",
    howIDecide: [
      "When a decision is expensive to undo, I test it first. When it's cheap, I make the call and move on.",
      "Two versions of Stamped died that way, on purpose, before I wrote much code for either.",
    ],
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
    prd: {
      status: "Live",
      problem: [
        "After a solo trip to Iceland, friends kept asking which stops were worth it, even with Reddit and every guide a search away. People trust recommendations from someone whose taste they know.",
        "Can that behavior become a product, the way Beli did it for restaurants?",
      ],
      users: [
        "Travelers who get asked for recommendations, and want a quick way to share their taste.",
        "Friends planning a trip, who want advice from someone whose taste matches theirs.",
      ],
      goals: [
        { goal: "Get a new user to a useful ranking fast", metric: "First run: ~10 cities in under 2 min" },
        { goal: "Collect enough comparisons to match people by taste", metric: "~30 shared-eligible cities per person" },
        { goal: "Keep the raw signal for a future similarity model", metric: "Every pairwise judgement stored" },
      ],
      solution: [
        "Rank cities you've been to with head-to-head comparisons, then see a match score with people whose taste is close to yours.",
        "The first run ranks about 10 cities, and the rest backfill over time. Every comparison is stored with a timestamp, because a sorted list can't be turned back into the judgements that made it.",
      ],
      alternatives: [
        { option: "A single score per city", verdict: "Cut. Too infrequent to use and too costly to input." },
        { option: "Ranking individual spots instead of cities", verdict: "Cut. Friends rarely share enough spots to compare." },
        { option: "Multi-dimension ratings", verdict: "Cut after a variance test. 10 of 13 dimensions were consensus, not taste." },
      ],
      risks: [
        "Ranking 30 cities in one sitting takes about 8 minutes, which is too long for a first session.",
        "A match score built on too few shared cities would look confident and be wrong, so it's gated until there's enough data.",
      ],
      outcome: ["Live at openstamped.com, with 100+ product decisions logged along the way."],
      next: ["Measure wave-1 usage: do people come back to backfill past their first 10 cities?"],
    },
    review: {
      stars: 4,
      headline: "The process is the product, for now",
      body: [
        "Killing two versions on purpose and testing ratings before building them saved weeks. It's live, and every big call is written down.",
        "The gap: it hasn't been proven with real usage yet. Until wave-1 results are in, it's a well-reasoned bet.",
      ],
      differently: ["Put the first version in front of real users sooner, before polishing the ranking flow."],
    },
    pairsWith: ["ai-diligence-framework", "gmv-reboot"],
  },
  {
    kind: "product",
    slug: "gmv-reboot",
    number: "002",
    name: "Rebooting a Stalled Purchase Funnel",
    label: "Udemy",
    role: "Associate Product Manager, with a principal PM for growth",
    category: "conversion",
    collection: UDEMY,
    price: { value: "~$6M a year", qualifier: "three shipped tests, company estimates" },
    summary:
      "Udemy's consumer revenue needed a reboot, and the path to purchase had piled up dead ends, extra steps and too many buttons.",
    decision: "Run many small, cheap bets on pages that already exist, and ship only what wins.",
    howIDecide: [
      "I look for the cheapest test that still answers the question. Most of our wins reused something Udemy already had, which meant more bets and faster learning.",
      "A big redesign would have been one bet. Thirty small ones told us where the money actually was.",
    ],
    chapters: [
      {
        title: "The dead end",
        problem: "About 1 in 5 shoppers reached an empty cart with nothing to do next.",
        did: "Reused an existing recommendation unit instead of building a new model.",
        result: "About $3M a year",
      },
      {
        title: "The extra step",
        problem: "About 1 in 5 people who added a whole bundle never reached their cart. A pop-up sat in the way.",
        did: "Sent them straight to the cart.",
        result: "About $1.5M a year, estimated",
      },
      {
        title: "Too many buttons",
        problem: "Course pages offered four buttons at once, so nobody knew which one was meant for them.",
        did: "Co-wrote the spec and co-ran the tests for a price box with one clear choice at a time.",
        result: "About $1.4M a year",
      },
      {
        title: "The peak week",
        problem: "Black Friday is Udemy's biggest week, and the sale page asked buyers to make too many decisions.",
        did: "Led the campaign page end to end, built from existing parts on a date that couldn't move.",
        result: "$100K+ in one week",
      },
    ],
    details: [
      "Udemy's consumer revenue needed a reboot. The path from browsing to buying had piled up friction: dead ends, extra steps and too many buttons.",
    ],
    composition: [
      "With my manager, a principal PM for growth, I scored about 30 opportunities on impact, confidence and ease, then tested the cheapest first.",
      "Three tests shipped as clear wins, worth about $6M a year in company estimates. I also led the Black Friday campaign page.",
    ],
    sizing: [
      { label: "Team", value: "Two PMs, with design, engineering and data science" },
      { label: "Timeline", value: "Jun 2025 – May 2026" },
      { label: "Scope", value: "About 30 opportunities across a 185M-visit-a-month funnel" },
    ],
    care: ["Small fixes to pages people already use beat new builds when the funnel is leaking."],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/products/udemy/empty-cart.webp",
        alt: "Udemy's empty cart page with a 'Learners are viewing' course carousel",
        caption: "The dead end, fixed: the empty cart with a recommendation unit.",
      },
      {
        src: "/products/udemy/bfcm-hero.webp",
        alt: "The Udemy Black Friday and Cyber Monday Sale page: hero and five numbered hot topics",
        caption: "The peak week: one message up top, then five numbered topics instead of a wall of offers.",
      },
    ],
    galleryNote: "Udemy's pages as they look today, which may differ from the versions that shipped. Instructor and model photos blurred.",
    image: { src: "/products/tiles/empty-cart-recs.webp", alt: "Udemy's empty cart with a recommendation unit" },
    prd: {
      status: "Shipped",
      problem: [
        "Udemy's consumer revenue needed a reboot. The path from browsing to buying had piled up friction: dead ends, extra steps and too many buttons.",
      ],
      users: ["Learners who came to Udemy ready to buy a course or a subscription, and got stuck on the way."],
      goals: [
        { goal: "Grow consumer revenue", metric: "Net GMV, courses and subscriptions" },
        { goal: "Learn fast, ship only what wins", metric: "Each bet tested against GMV guardrails" },
      ],
      solution: [
        "Score about 30 opportunities on impact, confidence and ease, then run the cheapest tests first on pages people already use.",
        "Some calls were about pricing, not pages: we tested removing the free trial country by country, and recommended dropping it in 10 more countries for the holiday quarter.",
      ],
      alternatives: [
        { option: "One big redesign of the purchase flow", verdict: "One bet, months to ship, and a loss would teach us little." },
        { option: "New models and new surfaces", verdict: "Later, once cheap tests showed where the money was." },
      ],
      risks: [
        "Short tests can overstate a win: some buyers would have bought anyway, just later. Annual numbers are company estimates, not measured results.",
      ],
      outcome: [
        "Three shipped wins worth about $6M a year in company estimates, plus a $100K+ lift in the Black Friday week.",
      ],
    },
    review: {
      stars: 4,
      headline: "Small bets add up",
      body: [
        "The program worked because the bets were cheap. Most wins reused something that existed, so a loss cost days, not quarters.",
        "The caveat: several tests were short, so the yearly numbers are projections.",
      ],
      differently: ["Keep a holdout group on the biggest winners, so the yearly impact is measured, not projected."],
    },
    pairsWith: ["contextual-auth-test", "scribeup-onboarding"],
  },
  {
    kind: "product",
    slug: "scribeup-onboarding",
    number: "003",
    name: "Users Who Didn't Get It",
    label: "ScribeUp",
    role: "Product Manager Intern",
    category: "retention",
    collection: SPRING_25,
    price: { value: "+15% 30-day retention" },
    summary:
      "Bank-portal users left because they didn't understand the product, and cancelling was a black box.",
    decision: "Treat confusion, not lack of interest, as the problem, and explain the product where users land.",
    howIDecide: [
      "I watch what people do before deciding what they want. Session recordings showed users were confused, not uninterested, and that changed the fix.",
    ],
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
    prd: {
      status: "Shipped",
      problem: [
        "Users arriving through bank portals didn't understand what ScribeUp did and left quickly. Session recordings showed unfamiliarity, not intent, was the problem.",
        "Cancellation had its own black box. Some providers couldn't support one-click cancellation, and users couldn't tell how much work the fallback would take.",
      ],
      users: [
        "Bank customers meeting ScribeUp for the first time inside their bank's portal.",
        "Subscribers trying to cancel with a provider that doesn't support one-click cancellation.",
      ],
      goals: [
        { goal: "Help new users understand the product where they land", metric: "30-day retention" },
        { goal: "Make cancellation effort visible before users commit", metric: "Fallback adopted as default" },
      ],
      solution: [
        "Onboarding became a contextual tour that explained value where users landed.",
        "For unsupported providers, a transparent fallback showed the required fields and expected time to complete, instead of a dead end.",
      ],
      alternatives: [
        { option: "Leave unsupported providers as a dead end", verdict: "The status quo. It hid the effort and broke trust." },
      ],
      risks: ["A partner-dependent funnel: the bank owned the entry point, so the product could only change what happened after it."],
      outcome: [
        "+15% 30-day retention from the onboarding work. The cancellation fallback became the default cancellation experience.",
      ],
    },
    review: {
      stars: 4,
      headline: "Small changes, real retention",
      body: [
        "Watching session recordings changed the diagnosis from intent to unfamiliarity, and the fix followed from that. Retention moved, and the fallback became the default.",
        "The caveat: the cancellation work never had mature measurement behind it.",
      ],
      differently: ["Instrument the cancellation fallback from day one, so its impact can be stated, not just described."],
    },
    pairsWith: ["contextual-auth-test", "gmv-reboot"],
  },
  {
    kind: "product",
    slug: "ai-diligence-framework",
    number: "004",
    name: "Judging AI Startups Consistently",
    label: "Mucker Capital",
    role: "Venture Investor Analyst Intern",
    category: "strategy",
    collection: SPRING_25,
    price: { value: "50+ startups evaluated" },
    summary:
      "Evaluating 50+ AI and SaaS startups needed one consistent product lens.",
    decision: "Judge every startup on the same seven questions, built around trust and workflow fit, not the demo.",
    howIDecide: [
      "I judge an AI product by what happens after the demo: does it fit a real workflow, and can people trust what it produces?",
    ],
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
    review: {
      stars: 4,
      headline: "A lens I still use",
      body: [
        "Hands-on QA of agentic tools showed that trust and workflow fit break long before the demo does. The framework fed partner memos and a $6.5M decision.",
      ],
    },
    pairsWith: ["stamped"],
  },
  {
    kind: "product",
    slug: "contextual-auth-test",
    number: "005",
    name: "The Sign-In Drop-Off",
    label: "Udemy",
    role: "Associate Product Manager",
    category: "didnt-work",
    collection: UDEMY,
    price: { value: "−2% trial starts", qualifier: "significant, rolled back" },
    summary:
      "Only about 55% of people starting a trial made it through sign-in to checkout.",
    decision: "Roll it back, and split the idea into three separate tests.",
    howIDecide: [
      "I'd rather lose a clean test than win a muddy one. This one changed three things at once, so the loss couldn't tell us which idea was wrong.",
    ],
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
    prd: {
      status: "Rolled back",
      problem: [
        "About 81% of users dropped between the Personal Plan call-to-action and checkout. Only about 55% made it through sign-in to see checkout at all.",
      ],
      hypothesis: "A contextual sign-in screen would keep the journey continuous and reinforce the plan's value.",
      users: ["Signed-out learners who clicked Start subscription on a course page."],
      goals: [{ goal: "Get more learners from the call-to-action into a trial", metric: "Trial starts" }],
      solution: ["Replace the generic sign-up page with a contextual screen that carried the plan's value into sign-in."],
      risks: [
        "The treatment bundled three assumptions into one change: reassurance, information and visual continuity.",
      ],
      outcome: [
        "Trial starts fell about 2%, statistically significant, and post-landing drop-off rose. The treatment was rolled back.",
      ],
      next: ["Test reassurance, information and visual continuity one at a time, so a loss can say which assumption was wrong."],
    },
    review: {
      stars: 2,
      headline: "Lost, and worth it",
      body: [
        "The treatment lost, significantly, and was rolled back. It changed how I design experiments more than any win.",
      ],
      differently: ["Test reassurance, information and visual continuity separately, so a loss can say which one was wrong."],
    },
    pairsWith: ["gmv-reboot", "scribeup-onboarding"],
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
