import { SectionTitle } from "@/components/section-title";
import { projects } from "@/data/projects";
import { Cover, View } from "@/components/work";
import { PageLink } from "@/components/navigation";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <main className="sheet">
      <SectionTitle name="projects" />
      <h1 className="display">Projects</h1>
      <div className="cards">
        {projects.map((work) => (
          <article key={work.slug}>
            <h2>{work.title}</h2>
            <Cover work={work} />
            <p>{work.description}</p>
            <View work={work} />
          </article>
        ))}
      </div>
      <PageLink href="/creative" label="Creative" className="big-link" />
    </main>
  );
}
