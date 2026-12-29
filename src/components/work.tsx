import type { Project } from "@/data/projects";
import { PageLink } from "./navigation";
import { Roll } from "./roll";
import { TechIcon } from "./tech-icons";

export function Cover({ work }: { work: Project }) {
  const full = work.cover === "full";
  const images =
    !full && work.screenshots.length
      ? [work.screenshots[0], work.image, work.screenshots[2]]
      : [work.image];
  return (
    <div className={full ? "artboard artboard-full" : "artboard"}>
      {images.map((src) => (
        <img key={src} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}

export function View({ work }: { work: Project }) {
  return (
    <PageLink
      href={"/projects/" + work.slug}
      label="View project"
      className="text-link"
    />
  );
}

function GithubLink({ github }: { github?: string }) {
  return (
    <a
      className="page-link text-link github-link"
      aria-disabled={github ? undefined : true}
      data-cursor={github ? "View on Github" : undefined}
      href={github || undefined}
      target="_blank"
      rel="noopener noreferrer"
      title={github ? undefined : "Repository link coming soon"}
    >
      <Roll text="View on GitHub" /> ↗
    </a>
  );
}

export function Detail({ work }: { work: Project }) {
  const paragraphs = Array.isArray(work.story) ? work.story : [work.story];
  const hasMeta = Boolean(work.meta?.length || work.stack?.length);
  const hasFeatures = Boolean(work.features?.length);
  const screenshotsNum = hasFeatures ? "03" : "02";

  return (
    <main className="sheet">
      <p className="micro section-tag">Projects / {work.category}</p>
      <h1 className="display">{work.title}</h1>
      <Cover work={work} />

      <section className="case-section">
        <h2 className="micro section-tag">01 / Overview</h2>
        <div
          className={hasMeta ? "overview-body overview-grid" : "overview-body"}
        >
          <div className="overview-story">
            {paragraphs.map((text, i) => (
              <p key={i} className={i === 0 ? "overview-lead" : "copy"}>
                {text}
              </p>
            ))}
            {!hasMeta && <GithubLink github={work.github} />}
          </div>
          {hasMeta ? (
            <aside className="overview-meta" aria-label="Project details">
              <dl>
                {work.meta?.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="micro">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
                {work.stack?.length ? (
                  <div className="meta-stack">
                    <dt className="micro">Tech stack</dt>
                    <dd>
                      <ul className="tech-list">
                        {work.stack.map((tech) => (
                          <li key={tech.id} className="tech-item">
                            <span
                              className="tech-badge"
                              data-tech={tech.id}
                              tabIndex={0}
                              aria-label={tech.name}
                            >
                              <TechIcon id={tech.id} />
                              <span className="tech-tooltip" role="tooltip">
                                {tech.name}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
              </dl>
              <GithubLink github={work.github} />
            </aside>
          ) : null}
        </div>
      </section>

      {hasFeatures && (
        <section className="case-section">
          <h2 className="micro section-tag">02 / Features</h2>
          <ol className="feature-list">
            {work.features!.map((feature, i) => (
              <li key={feature.title} className="feature-item">
                <span className="micro feature-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p className="copy">{feature.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="case-section">
        <h2 className="micro section-tag">{screenshotsNum} / Screenshots</h2>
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
      </section>

      <PageLink href="/projects" label="All projects" className="big-link" />
    </main>
  );
}
