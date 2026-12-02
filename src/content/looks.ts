import type { Look, Photo } from "./types";

// Lookbook stories. Order matters: under "All", the first few looks are the
// ones that land in the shop grid (one per row), so the strongest go first.
// Copy here is a first draft for Jaden's copy pass.

const photos = (slug: string, alts: string[]): Photo[] =>
  alts.map((alt, i) => ({ src: `/lookbook/${slug}-${i + 2}.webp`, alt }));

export const looks: Look[] = [
  {
    kind: "look",
    slug: "uniform",
    title: "The uniform",
    caption: "Wide trousers, old leather, one layer too many.",
    body: [
      "Most mornings start from the same few pieces: pleated trousers with room in them, a worn leather or wool layer, something knit underneath, brown shoes.",
      "Like a good product, the outfit is mostly decided in advance, so the day's attention can go somewhere else.",
    ],
    image: { src: "/lookbook/uniform-1.webp", alt: "Tan wool blazer over a cream knit and brown trousers" },
    gallery: photos("uniform", [
      "Black leather vest over grey trousers",
      "Crinkled jacket with tweed trousers on a snowy sidewalk",
      "Brown crinkled jacket and pleated trousers in the snow",
      "Leather vest and striped shirt, in motion",
      "Grey cardigan jacket and dark wide-leg jeans",
      "Long coat, mirror selfie at home",
      "Striped chore jacket and sunglasses in a shop mirror",
      "Coat, layers and a bag of bread",
      "Two shirts on hangers",
      "A runway show from the crowd",
      "Spinning a basketball in a sports store",
    ]),
    pairsWith: ["bfcm-destination"],
  },
  {
    kind: "look",
    slug: "field-notes",
    title: "Field notes",
    caption: "Pen sketches of buildings, wherever I end up.",
    body: [
      "A pocket sketchbook comes on every trip. Facades, towers, temples, an opera house, a birthday cake. Drawing a building forces you to see how it was put together, and usually a bit of why it was built.",
      "It's the same habit as product work: slow down enough to understand the structure before having an opinion about it.",
    ],
    image: { src: "/lookbook/field-notes-1.webp", alt: "Open sketchbook with pen drawings of European buildings" },
    gallery: photos("field-notes", [
      "Sketchbook spread of comic-style street panels",
      "Sketchbook page with an opera house and a birthday cake",
      "Pen sketches of pagodas and temple gates",
      "A leather-bound sketchbook with a drawing of old town buildings",
    ]),
    pairsWith: ["stamped"],
  },
  {
    kind: "look",
    slug: "iceland",
    title: "Iceland, solo",
    caption: "The trip that turned into Stamped.",
    body: [
      "A solo trip under strange skies. When I got back, friends kept asking which stops were worth it, even with every guide a search away.",
      "People trust recommendations from someone whose taste they know. That question became Stamped.",
    ],
    image: { src: "/lookbook/iceland-1.webp", alt: "Selfie in a rain hood under a lenticular cloud and snowy mountains" },
    gallery: photos("iceland", [
      "A pink lenticular cloud over snowy peaks",
      "A lone figure on a rocky shore facing snowy mountains",
    ]),
    pairsWith: ["stamped"],
  },
  {
    kind: "look",
    slug: "panels",
    title: "Panels",
    caption: "Tintin, Marvel, manga, and drawing my own.",
    body: [
      "Tintin's clear lines, Marvel's noise, and the motion in manga and anime. Comics are still where I learn the most about drawing.",
      "Some of that ends up on the iPad, as digital paintings of my own.",
    ],
    image: { src: "/lookbook/panels-1.webp", alt: "A rack of Tintin comics outside a bookshop" },
    gallery: photos("panels", [
      "Reading a Fantastic Four comic on a beach blanket",
      "A digital painting of a baseball player against clouds",
      "A digital fashion illustration",
    ]),
    pairsWith: ["ready-player-one"],
  },
  {
    kind: "look",
    slug: "race-day",
    title: "Race day",
    caption: "Running, with medals and friends at the finish.",
    body: [
      "Running is the one hobby with an honest metric. You either did the miles or you didn't.",
    ],
    image: { src: "/lookbook/race-day-1.webp", alt: "Four runners with medals and race bibs after a race" },
    pairsWith: ["empty-cart-recs"],
  },
  {
    kind: "look",
    slug: "east",
    title: "Going east",
    caption: "Bakeries, temples and skylines across Asia.",
    body: [
      "Trips through Japan, Taiwan and the rest of Asia, mostly planned around food and walking.",
    ],
    image: { src: "/lookbook/east-1.webp", alt: "Shelves of bread behind a bakery window" },
    gallery: photos("east", [
      "Two silhouettes watching Taipei 101 at dusk",
      "Friends in kimono in front of a red temple",
      "Friends outside a shop with a painted cat shutter",
      "Crowds on an arched stone bridge over water",
      "A tall glass tower against a pink sky",
      "Palm trees bending in the wind on a beach",
    ]),
    pairsWith: ["stamped"],
  },
  {
    kind: "look",
    slug: "rail",
    title: "By rail",
    caption: "Swiss trains, old courtyards and blue water.",
    body: ["Europe, mostly by train, with the sketchbook out between stops."],
    image: { src: "/lookbook/rail-1.webp", alt: "A mountain train in front of snowy Alps" },
    gallery: photos("rail", [
      "A train at a station at golden hour",
      "An ornate courtyard framed by an archway and bunting",
      "Wooden boardwalks over turquoise lakes",
    ]),
    pairsWith: ["stamped"],
  },
  {
    kind: "look",
    slug: "outside",
    title: "Outside",
    caption: "Waterfalls, forests and a lot of walking.",
    body: ["Hikes, parks and long walks, in every season."],
    image: { src: "/lookbook/outside-1.webp", alt: "Standing at the foot of a dense rainforest" },
    gallery: photos("outside", [
      "Looking out at a waterfall on a misty trail",
      "Walking through a yellow autumn forest",
      "Sitting on a boulder among autumn trees",
      "A red graduation gown among tulips",
    ]),
    pairsWith: ["ai-diligence-framework"],
  },
  {
    kind: "look",
    slug: "b-side",
    title: "B-side",
    caption: "A guitar, mostly at home.",
    body: ["Guitar at the desk, between everything else."],
    image: { src: "/lookbook/b-side-1.webp", alt: "Playing guitar at a desk, shot through a fisheye lens" },
    gallery: photos("b-side", [
      "Two friends in a cafe with a guitar",
      "Sitting on a step outside a shop in the sun",
    ]),
    pairsWith: [],
  },
];
