// Every review lives in this array. Newest first.
// The first one becomes the big lead review on the home page.
// To add one: copy a block from { to }, paste it at the top, and edit it.

const reviews = [
  {
    slug: "first-film",            // used in the address: lowercase, no spaces, unique
    title: "Your first film",
    director: "Director name",
    year: 2026,
    rating: 4.5,                   // out of 5, halves allowed
    date: "December 23, 2026",
    line: "Your main argument goes here, in one sentence.",
    color: "#24505a",              // pick a dark color that suits the film
    verdict: "Say who should see it, and whether it does what it sets out to do.",
    body: [
      "This is sample text. Open with your main claim about the film, not a plot recap.",
      "Then give two or three sentences of premise, without spoilers.",
      "Point to specific scenes that support your claim, and finish with what they add up to."
    ]
  },
  {
    slug: "second-film",
    title: "Your second film",
    director: "Director name",
    year: 2026,
    rating: 3,
    date: "December 23, 2026",
    line: "A sample line for your second review.",
    color: "#6b2733",
    verdict: "Your sample verdict.",
    body: ["This is sample text. Delete this block if you don't need it yet."]
  },
  {
    slug: "third-film",
    title: "Your third film",
    director: "Director name",
    year: 2026,
    rating: 3.5,
    date: "December 23, 2026",
    line: "A sample line for your third review.",
    color: "#3d3a5c",
    verdict: "Your sample verdict.",
    body: ["This is sample text. Delete this block if you don't need it yet."]
  },
  {
    slug: "fourth-film",
    title: "Your fourth film",
    director: "Director name",
    year: 2026,
    rating: 2,
    date: "December 23, 2026",
    line: "A sample line for your fourth review.",
    color: "#4a4a2a",
    verdict: "Your sample verdict.",
    body: ["This is sample text. Delete this block if you don't need it yet."]
  }
];
