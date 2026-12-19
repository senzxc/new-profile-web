import sharp from "sharp";
import path from "node:path";
import { projects } from "@/data/projects";
import { SectionTitle } from "@/components/section-title";
import { Hero } from "@/components/hero";
import { PageLink } from "@/components/navigation";
import { ProjectList } from "@/components/projects";
import { Bio, Collage, Contact } from "@/components/home";

// For mostly white app screens, sample the interface accents instead.
async function previewTint({ image }: (typeof projects)[number]) {
  try {
    const crop = await sharp(path.join(process.cwd(), "public", image))
      .resize(80, 80, { fit: "cover" })
      .toBuffer();
    let {
      dominant: { r, g, b },
    } = await sharp(crop).stats();
    if (Math.min(r, g, b) > 230) {
      const pixels = await sharp(crop).removeAlpha().raw().toBuffer();
      const accents = [];
      for (let i = 0; i < pixels.length; i += 3) {
        const rgb = pixels.subarray(i, i + 3);
        if (Math.max(...rgb) - Math.min(...rgb) > 60) accents.push(...rgb);
      }
      if (accents.length > 0) {
        const sample = await sharp(Buffer.from(accents), {
          raw: { width: 1, height: accents.length / 3, channels: 3 },
        }).stats();
        ({ r, g, b } = sample.dominant);
      }
    }
    return `color-mix(in srgb, rgb(${r} ${g} ${b}) 20%, white)`;
  } catch {
    return "white";
  }
}

export default async function Home() {
  const tints = await Promise.all(projects.map(previewTint));
  return (
    <main id="top">
      <small className="home-copyright" data-cursor="Deva Eka Satrio">
        DES - 26 ©
      </small>
      <Hero />
      <section className="sheet" id="explore">
        <SectionTitle name="about" />
        <Bio />
        <SectionTitle name="selected" space />
        <ProjectList tints={tints} />
        <PageLink href="/projects" label="Show more" className="text-link" />
        <SectionTitle name="creative" space />
        <Collage />
        <PageLink
          href="/creative"
          label="Explore creative"
          className="text-link"
        />
      </section>
      <Contact />
    </main>
  );
}
