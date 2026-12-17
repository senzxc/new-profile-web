import manifest from "./media.generated.json";
export type Asset = {
  source: string;
  preview: string;
  poster: string;
  video: boolean;
  width: number;
  height: number;
  title: string;
  description: string;
  order: number;
  year: string | number;
  software: string;
  featured: boolean;
};
export const collections: {
  slug: string;
  title: string;
  name: string;
  files: Asset[];
}[] = [
  { slug: "gfx", title: "GFX", name: "Graphic design", files: manifest.gfx },
  {
    slug: "amv",
    title: "AMV",
    name: "Anime music videos & edits",
    files: manifest.amv,
  },
  {
    slug: "live2d",
    title: "Live2D",
    name: "Character animation",
    files: manifest.live2d,
  },
];
