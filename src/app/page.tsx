import { SectionTitle } from "@/components/section-title";
import { Hero } from "@/components/hero";
import { PageLink } from "@/components/navigation";
import { ProjectList } from "@/components/projects";
import { Bio, Collage, Contact } from "@/components/home";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <section className="sheet" id="explore">
        <SectionTitle name="about" />
        <Bio />
        <SectionTitle name="selected" space />
        <ProjectList />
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
