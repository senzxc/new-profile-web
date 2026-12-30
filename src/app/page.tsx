import { SectionTitle } from "@/components/section-title";
import { Hero } from "@/components/hero";
import { PageLink } from "@/components/navigation";
import { ProjectTimeline } from "@/components/projects-view";
import { TechStack } from "@/components/tech-stack";
import { Bio, Collage, Contact } from "@/components/home";

export default function Home() {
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
        <ProjectTimeline />
        <PageLink href="/projects" label="Show more" className="text-link" />
        <SectionTitle name="stack" space />
        <TechStack />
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
