import { SectionTitle } from "@/components/section-title";
import { ProjectGrid } from "@/components/projects-view";
import { PageLink } from "@/components/navigation";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <main className="sheet">
      <SectionTitle name="projects" />
      <h1 className="display">Projects</h1>
      <ProjectGrid />
      <PageLink href="/creative" label="Creative" className="big-link" />
    </main>
  );
}
