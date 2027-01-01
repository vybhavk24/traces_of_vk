// ─────────────────────────────────────────────
//  GALAXIES DATA
//
//  Each galaxy is a category of poems.
//  To ADD a galaxy    → add a new block below
//  To EDIT a galaxy   → change label or description
//  To DELETE a galaxy → remove the block
//                       (move its poems to another galaxy first)
//
//  The "id" must match the "galaxy" field in each poem file exactly.
//  Use lowercase, no spaces (use hyphens if needed): "my-trilogy"
// ─────────────────────────────────────────────

const galaxies = [
  {
    id: "she",
    label: "ಅbsurdity & she",
    description: "The beautiful absurdity of imagining someone I may have never met!",
  },
  {
    id: "infinite",
    label: "The Infinite",
    description: "The universe, existence, and everything in between",
  },
  {
    id: "reveries",
    label: "Reveries",
    description: "Imaginative or philosophical perceptions of something!",
  },
  {
    id: "chronicles",
    label: "Chronicles",
    description: "Evocative accounts of particular moments/incidents!",
  },
  {
    id: "yearnings",
    label: "Yearnings",
    description: "Deep desires of my heart, that are not yet mine!",
  },
  {
    id: "personae",
    label: "Personae",
    description: "Little literary snapshots of people. Yes, they exist!",
  },
  {
    id: "emanations",
    label: "Emanations",
    description: "Random things that emerge out of me!",
  },
  // Add more galaxies here as needed

  {
    id: "a-trilogy",
    label: "A trilogy",
    description: "I tried three pieces that are connected",
  },

    {
    id: "kannada",
    label: "ಕನ್ನಡದಲ್ಲಿ",
    description: "Bariyod kasta, but try madak yenu :p",
  },

    {
    id: "unseen",
    label: "The Unseen",
    description: "My idea of God!",
  },

  {
    id: "wilderness",
    label: "Wilderness",
    description: "The beauty of nature & its beings and the thoughts they provoke!",
  },

    {
    id: "ripples",
    label: "Ripples",
    description: "Thoughts that emerge out of singularity and exist on their own",
  },
];

export default galaxies;
