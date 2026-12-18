"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { projects } from "@/data/projects";
import { Roll } from "./roll";
import { Cover, View } from "./work";

export function ProjectList({ tints }: { tints: string[] }) {
  const badge = useRef<HTMLSpanElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  function follow(event: React.PointerEvent<HTMLButtonElement>) {
    if (
      event.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const x = event.clientX;
    const y = event.clientY;
    const frame = preview.current!;
    const circle = badge.current!;
    const initial =
      event.type === "pointerenter" &&
      Number(getComputedStyle(frame).opacity) < 0.1;
    if (initial) {
      gsap.set([frame, circle], { x, y, overwrite: true });
      return;
    }
    gsap.to(circle, {
      x,
      y,
      overwrite: true,
      duration: 0.1,
      ease: "power3.out",
    });
    gsap.to(frame, {
      x,
      y,
      overwrite: true,
      duration: 0.35,
      ease: "power3.out",
    });
  }
  return (
    <div className="project-list">
      {projects.map((project, i) => (
        <div className="project" key={project.title}>
          <button
            className="page-link"
            aria-expanded={expanded === i}
            onClick={() => setExpanded(expanded === i ? null : i)}
            onPointerEnter={(event) => {
              setActive(i);
              follow(event);
            }}
            onPointerMove={follow}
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
      <div
        className="preview"
        ref={preview}
        aria-hidden="true"
        style={{ backgroundColor: tints[active] }}
      >
        {projects.map((project, i) => (
          <img
            src={project.image}
            key={project.slug}
            alt=""
            loading="lazy"
            className={i === active ? "active" : ""}
          />
        ))}
      </div>
      <span className="preview-view" ref={badge} aria-hidden="true">
        View
      </span>
    </div>
  );
}
