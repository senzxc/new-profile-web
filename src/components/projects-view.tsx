"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import { Cover, View } from "./work";

function projectBadgeTint(badge: string): string {
  const key = badge.trim().toLowerCase();
  if (key.includes("intern")) return "#c49bff";
  if (key.includes("work") || key.includes("freelance")) return "#5ce6c4";
  if (key.includes("education") || key.includes("school")) return "#6eb8ff";
  if (key.includes("student") || key.includes("personal")) return "#ff9ec7";
  return "#9890ff";
}

function ProjectBadges({ badges }: { badges?: string[] }) {
  if (!badges?.length) return null;
  return (
    <div className="project-badges">
      {badges.map((badge) => (
        <span
          key={badge}
          className="project-badge"
          style={{ "--tag-tint": projectBadgeTint(badge) } as CSSProperties}
        >
          {badge}
        </span>
      ))}
    </div>
  );
}

export function ProjectTimeline() {
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const line = list.querySelector<HTMLElement>(".timeline-progress");
        const endDot = list.querySelector<HTMLElement>(".timeline-end-dot");
        const items = Array.from(
          list.querySelectorAll<HTMLElement>(".timeline-item"),
        );

        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: list,
                start: "top 50%",
                end: "bottom 50%",
                scrub: 0.35,
              },
            },
          );
        }

        items.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 51%",
            onEnter: () => {
              item.dataset.active = "true";
            },
            onLeaveBack: () => {
              delete item.dataset.active;
            },
          });
        });

        if (endDot) {
          ScrollTrigger.create({
            trigger: list,
            start: "bottom 51%",
            onEnter: () => {
              endDot.dataset.active = "true";
            },
            onLeaveBack: () => {
              delete endDot.dataset.active;
            },
          });
        }
      }, list);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      list
        .querySelectorAll<HTMLElement>(".timeline-item")
        .forEach((item) => {
          item.dataset.active = "true";
        });
      const line = list.querySelector<HTMLElement>(".timeline-progress");
      if (line) line.style.transform = "scaleY(1)";
      const endDot = list.querySelector<HTMLElement>(".timeline-end-dot");
      if (endDot) endDot.dataset.active = "true";
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={listRef} className="timeline">
      <div className="timeline-rail" aria-hidden="true">
        <span className="timeline-progress" />
      </div>
      {projects.map((work, i) => (
        <article className="timeline-item" key={work.slug}>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="timeline-milestone">
            <span className="timeline-year">{work.year}</span>
            <p className="micro timeline-index">
              {String(i + 1).padStart(2, "0")} / {work.category}
            </p>
          </div>
          <div className="timeline-body">
            <div className="timeline-header">
              <div className="timeline-thumb">
                <Cover work={work} />
              </div>
              <div className="timeline-info">
                <h2>{work.title}</h2>
                <ProjectBadges badges={work.badges} />
                <p className="micro timeline-date">{work.date}</p>
              </div>
            </div>
            <p className="timeline-desc">{work.description}</p>
            {work.achievements?.length ? (
              <div className="timeline-achievements">
                <h3 className="micro achievements-title">Key Achievements</h3>
                <ul className="achievements-list">
                  {work.achievements.map((point) => (
                    <li key={point}>
                      <i className="star-bullet" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <View work={work} />
          </div>
        </article>
      ))}
      <span className="timeline-end-dot" aria-hidden="true" />
    </div>
  );
}

export function ProjectGrid() {
  return (
    <div className="cards">
      {projects.map((work) => (
        <article key={work.slug}>
          <div className="card-top">
            <p className="micro card-meta">
              {work.date} · {work.category}
            </p>
            <ProjectBadges badges={work.badges} />
          </div>
          <h2>{work.title}</h2>
          <Cover work={work} />
          <p>{work.description}</p>
          <View work={work} />
        </article>
      ))}
    </div>
  );
}
