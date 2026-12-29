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
  tags?: string[];
};

type MediumSlug = "gfx" | "amv" | "live2d";

/**
 * Default badge software per kategori jika nama file belum didaftarkan di `workSoftware`.
 */
export const defaultSoftware: Record<MediumSlug, string[]> = {
  gfx: ["Photoshop"],
  amv: ["After Effects"],
  live2d: ["Live2D"],
};

/**
 * Pengaturan badge software per karya (tulis nama file tanpa ekstensi .mp4/.png/.jpeg).
 * Kamu bisa isi 1 atau beberapa tag per karya, misalnya: ["After Effects", "Premiere Pro"].
 */
export const workSoftware: Record<string, string[]> = {
  // === GFX ===
  "ai mie": ["Photoshop"],
  "blue poison": ["Photoshop"],
  cafe: ["Photoshop"],
  exia: ["Photoshop"],
  exusiai: ["Photoshop"],
  fremy: ["Photoshop"],
  "ganyu glow": ["Photoshop"],
  ganyu: ["Photoshop"],
  migu: ["Photoshop"],
  "viole(n)t girl": ["Photoshop"],
  w: ["Photoshop"],
  yelan: ["Photoshop"],

  // === AMV ===
  "Bombrush Cyberfunk edit": ["After Effects"],
  "citrus love": ["Alight Motion"],
  "Forza horizon 6 BMW": ["After Effects"],
  "hip avywenna": ["After Effects"],
  "hutao - i miss you": ["After Effects"],
  "migu figure": ["Blender"],
  "miku - let it go": ["After Effects"],
  nagatoro: ["Alight Motion"],
  "random ahegao": ["Alight Motion"],
  "shikimori short": ["Alight Motion"],
  "skyline [COMMS]": ["Alight Motion"],
  "toyota ae86": ["After Effects"],
  "twixtor test": ["Premiere Pro"],
  "upside down": ["Alight Motion"],

  // === Live2D ===
  gwen: ["Live2D"],
};

function attachTags(slug: MediumSlug, files: Omit<Asset, "tags">[]): Asset[] {
  return files.map((file) => {
    const filename = decodeURIComponent(file.source.split("/").pop() || "");
    const stem = filename.replace(/\.[^.]+$/, "");
    const fromMap = workSoftware[stem];
    const fromSidecar = file.software
      ? file.software
          .split(/[·,]/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const tags =
      fromMap ?? (fromSidecar.length ? fromSidecar : defaultSoftware[slug]);
    return { ...file, tags };
  });
}

export const collections: {
  slug: string;
  title: string;
  name: string;
  files: Asset[];
}[] = [
  {
    slug: "gfx",
    title: "GFX",
    name: "Graphic design",
    files: attachTags("gfx", manifest.gfx),
  },
  {
    slug: "amv",
    title: "AMV",
    name: "Anime music videos & edits",
    files: attachTags("amv", manifest.amv),
  },
  {
    slug: "live2d",
    title: "Live2D",
    name: "Character animation",
    files: attachTags("live2d", manifest.live2d),
  },
];
