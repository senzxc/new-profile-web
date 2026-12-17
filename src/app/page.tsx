import { Hero } from "@/components/hero";
import { PageLink } from "@/components/navigation";
import { ProjectList } from "@/components/projects";
import { Bio, Collage, Contact } from "@/components/home";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <section className="sheet" id="explore">
        <h2 className="micro section-tag">01 / About me</h2>
        <Bio />
        <h2 className="micro section-tag mt-32">02 / Selected projects</h2>
        <ProjectList />
        <PageLink href="/projects" label="Show more" className="text-link" />
        <h2 className="micro section-tag mt-32">03 / Creative</h2>
        <Collage />
      </section>
      <Contact />
    </main>
  );
}
