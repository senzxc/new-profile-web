export const collections = [
  {
    slug: "gfx",
    title: "GFX",
    name: "Graphic design",
    files: ["neon", "neon1", "neon4", "neon5", "neon6", "neon8"].map(
      (n) => "/assets/creative/gfx/" + n + ".png",
    ),
  },
  {
    slug: "amv",
    title: "AMV",
    name: "Anime music videos & edits",
    files: [
      "brc edit 30fps",
      "FH6 - You",
      "let it go",
      "migu figure",
      "toyota ae86",
    ].map((n) => "/assets/creative/amv/" + n + ".mp4"),
  },
  {
    slug: "live2d",
    title: "Live2D",
    name: "Character animation",
    files: ["/assets/creative/live2d/gwen.mp4"],
  },
];
