import { projects } from "@/data/projects";
import { PageLink } from "./navigation";
import { Roll } from "./roll";

type Work = (typeof projects)[number];

export function Cover({ work }: { work: Work }) {
  return (
    <div className="artboard">
      {(work.screenshots.length
        ? [work.screenshots[0], work.image, work.screenshots[2]]
        : [work.image]
      ).map((src) => (
        <img key={src} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}

export function View({ work }: { work: Work }) {
  return (
    <PageLink
      href={"/projects/" + work.slug}
      label="View project"
      className="text-link"
    />
  );
}

export function Detail({ work }: { work: Work }) {
  return (
    <main className="sheet">
      <p className="micro section-tag">Projects / {work.category}</p>
      <h1 className="display">{work.title}</h1>
      <Cover work={work} />
      <section className="overview">
        <h2 className="micro">01 / Overview</h2>
        <div>
          <p>{work.story}</p>
          <a
            className="page-link text-link github-link"
            aria-disabled={work.github ? undefined : true}
            data-cursor={work.github ? "View on Github" : undefined}
            href={work.github || undefined}
            target="_blank"
            rel="noopener noreferrer"
            title={work.github ? undefined : "Repository link coming soon"}
          >
            <Roll text="View on GitHub" /> ↗
          </a>
        </div>
      </section>
      <h2 className="micro section-tag">02 / Screenshots</h2>
      {work.screenshots.length ? (
        <div className="screens">
          {work.screenshots.map((src, i) => (
            <a key={src} href={src} target="_blank" rel="noopener">
              <img
                loading="lazy"
                alt={work.title + " screenshot " + (i + 1)}
                src={src}
              />
            </a>
          ))}
        </div>
      ) : (
        <p className="copy mt-8">Screenshots coming soon.</p>
      )}
      <PageLink href="/projects" label="All projects" className="big-link" />
    </main>
  );
}
