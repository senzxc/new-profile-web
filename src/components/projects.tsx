"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { projects } from "@/data/projects";
import { Roll } from "./roll";
import { Cover, View } from "./work";

export function ProjectList() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="project-list">
      {projects.map((project, i) => (
        <div className="project" key={project.title}>
          <button
            className="page-link"
            aria-expanded={expanded === i}
            onClick={() => setExpanded(expanded === i ? null : i)}
            onPointerEnter={() => setActive(i)}
            onPointerMove={(event) => {
              if (
                event.pointerType !== "mouse" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const node = preview.current!;
              const x = Math.min(
                window.innerWidth - node.offsetWidth - 16,
                event.clientX + 28,
              );
              const y = Math.min(
                window.innerHeight - node.offsetHeight - 16,
                Math.max(16, event.clientY - node.offsetHeight / 2),
              );
              gsap.to(node, {
                x,
                y,
                overwrite: true,
                duration: 0.29,
                ease: "power3.out",
              });
            }}
          >
            <span className="micro">0{i + 1}</span>
            <Roll text={project.title} />
            <span className="micro">{project.category}</span>
            <span className="arrow" aria-hidden="true">
              {expanded === i ? "−" : "+"}
            </span>
          </button>
          <div className="expand" inert={expanded !== i}>
            <div>
              <div className="project-detail">
                <Cover work={project} />
                <section>
                  <p>{project.description}</p>
                  <View work={project} />
                </section>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="preview" ref={preview} aria-hidden="true">
        {projects.map((project, i) => (
          <div key={project.title} className={i === active ? "active" : ""}>
            <Cover work={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
