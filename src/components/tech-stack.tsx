"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type CategoryId = "frontend" | "backend" | "utilities" | "visual";

interface ToolItem {
  name: string;
  color: string;
  icon: ReactNode;
}

interface ToolGroup {
  id: CategoryId;
  label: string;
  shortLabel: string;
  items: ToolItem[];
}

function MonogramIcon({
  text,
  rounded = true,
  fontSize = 9.2,
}: {
  text: string;
  rounded?: boolean;
  fontSize?: number;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx={rounded ? 4.5 : 2}
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <text
        x="12"
        y="15.3"
        textAnchor="middle"
        fill="currentColor"
        fontSize={fontSize}
        fontWeight="700"
        fontFamily="var(--mono), sans-serif"
        letterSpacing="-0.4"
      >
        {text}
      </text>
    </svg>
  );
}

const groups: ToolGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    items: [
      {
        name: "HTML5",
        color: "#E34F26",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3zm14.3 5.9H8.85l.2 2.25h8.05l-.62 6.85-4.48 1.24-4.48-1.24-.3-3.42h2.25l.15 1.74 2.38.64 2.38-.64.26-2.88H6.98L6.37 5.7h11.16l-.23 2.2z" />
          </svg>
        ),
      },
      {
        name: "CSS3",
        color: "#264DE4",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3zm14.2 5.9l-.22 2.25-.6 6.85-4.38 1.24-4.38-1.24-.3-3.42h2.23l.16 1.74 2.29.62 2.3-.62.25-2.67H7.3l-.19-2.18h7.64l.2-2.25H6.9L6.7 5.7h10.72l-.22 2.2z" />
          </svg>
        ),
      },
      {
        name: "JavaScript",
        color: "#F7DF1E",
        icon: <MonogramIcon text="JS" rounded={false} fontSize={9.6} />,
      },
      {
        name: "React",
        color: "#61DAFB",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="2.1" fill="currentColor" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.1"
              stroke="currentColor"
              strokeWidth="1.45"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.1"
              transform="rotate(60 12 12)"
              stroke="currentColor"
              strokeWidth="1.45"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.1"
              transform="rotate(120 12 12)"
              stroke="currentColor"
              strokeWidth="1.45"
            />
          </svg>
        ),
      },
      {
        name: "Next.js",
        color: "#FFFFFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9.6" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M8.5 16V8l9.2 11.4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.5 8v5.2"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        name: "Tailwind CSS",
        color: "#38BDF8",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
          </svg>
        ),
      },
      {
        name: "Flutter",
        color: "#54C5F8",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.3 2L4.2 12.1l3.1 3.1L20.5 2h-6.2zm0 9.4l-5.5 5.5 3.1 3.1 2.4-2.4L19.8 22h-5.5l-2.4-2.4 8.6-8.2h-6.2z" />
          </svg>
        ),
      },
      {
        name: "Three.js",
        color: "#FFFFFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4.2 4.5L19.8 9.2 8.9 20.1 4.2 4.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 6.85L14.35 14.65 6.55 12.3 12 6.85Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        name: "GSAP",
        color: "#0AE448",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M13.6 2.5L5.2 13h6l-1.1 8.5 8.7-10.8h-6.1l.9-8.2Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        name: "Framer Motion",
        color: "#BB4BFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5 3h14v6.5h-7L5 3zm0 6.5h7l7 6.5H5V9.5zm0 6.5h7v5l-7-5z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    items: [
      {
        name: "Node.js",
        color: "#5FA04E",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4Z"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 14.8V9.2l5 5.6V9.2"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        name: "Laravel",
        color: "#FF2D20",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M3.5 6.8L7.5 4.5l4 2.3v8.4l4-2.3V8.4l4-2.3 1 .6v6.2l-5 2.9v4l-8-4.6V6.8Z"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <path
              d="M7.5 9.1v6.1l4 2.3M15.5 15.8l-4-2.3"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        name: "PHP",
        color: "#8892BF",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="5.8"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <text
              x="12"
              y="14.5"
              textAnchor="middle"
              fill="currentColor"
              fontSize="7.4"
              fontWeight="700"
              fontFamily="var(--mono), sans-serif"
            >
              php
            </text>
          </svg>
        ),
      },
      {
        name: "Python",
        color: "#3776AB",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M11.8 3C8.5 3 8.7 4.4 8.7 4.4V7h3.8v1H7.2S4.5 7.7 4.5 11.4c0 3.7 2.4 3.6 2.4 3.6h1.4v-2.1s-.1-2.4 2.3-2.4h4.1s2.2 0 2.2-2.2V5.1S17.2 3 11.8 3Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 21c3.3 0 3.1-1.4 3.1-1.4V17h-3.8v-1h5.3s2.7.3 2.7-3.4c0-3.7-2.4-3.6-2.4-3.6h-1.4v2.1s.1 2.4-2.3 2.4H9.3s-2.2 0-2.2 2.2v3.2S6.8 21 12.2 21Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="10.2" cy="5.4" r="0.8" fill="currentColor" />
            <circle cx="13.8" cy="18.6" r="0.8" fill="currentColor" />
          </svg>
        ),
      },
      {
        name: "Java",
        color: "#F89820",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.5 10.5h9.5v4.5a4.5 4.5 0 0 1-4.5 4.5H11a4.5 4.5 0 0 1-4.5-4.5v-4.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M16 11.5h1.8a2.2 2.2 0 0 1 0 4.4H16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M9.5 7.5c0-1.4 1.3-1.6 1.3-3M13.2 7.5c0-1.4 1.3-1.6 1.3-3M5.5 21h11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        name: "MySQL",
        color: "#00758F",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <ellipse
              cx="12"
              cy="6"
              rx="7.5"
              ry="3"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        ),
      },
      {
        name: "Oracle",
        color: "#F80000",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
              x="2.2"
              y="7.2"
              width="19.6"
              height="9.6"
              rx="4.8"
              stroke="currentColor"
              strokeWidth="2.3"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "utilities",
    label: "Utilities",
    shortLabel: "Utilities",
    items: [
      {
        name: "GitHub",
        color: "#FFFFFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z" />
          </svg>
        ),
      },
      {
        name: "Vercel",
        color: "#FFFFFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3.4L21.6 20H2.4L12 3.4Z" />
          </svg>
        ),
      },
      {
        name: "Postman",
        color: "#FF6C37",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9.4" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M8.4 15.6l6.7-6.7M11.6 8.9h3.5v3.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10.4" cy="13.6" r="1.4" fill="currentColor" />
          </svg>
        ),
      },
      {
        name: "Figma",
        color: "#A259FF",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm0 6h3v3a3 3 0 1 1-3-3Z"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <circle cx="15" cy="12" r="3" stroke="currentColor" strokeWidth="1.55" />
          </svg>
        ),
      },
      {
        name: "Notion",
        color: "#FFFFFF",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4.5 5.4l11.2-.9 3.8 2.6v11.7l-12 .8-3-2.7V5.4Z"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <path
              d="M9.6 15.6V9.2l4.8 6.4V9.2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "visual",
    label: "Visual & Motion",
    shortLabel: "Visual & Motion",
    items: [
      {
        name: "Photoshop",
        color: "#31A8FF",
        icon: <MonogramIcon text="Ps" />,
      },
      {
        name: "Premiere Pro",
        color: "#9999FF",
        icon: <MonogramIcon text="Pr" />,
      },
      {
        name: "After Effects",
        color: "#CF96FD",
        icon: <MonogramIcon text="Ae" />,
      },
      {
        name: "Lightroom",
        color: "#31A8FF",
        icon: <MonogramIcon text="Lr" />,
      },
      {
        name: "Alight Motion",
        color: "#00E5A3",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M12 5.4l5.2 11.4H6.8L12 5.4Z"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="13.2" r="2" fill="currentColor" />
          </svg>
        ),
      },
    ],
  },
];

const totalCount = groups.reduce((acc, g) => acc + g.items.length, 0);

export function TechStack() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | CategoryId>("all");
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const visibleGroups =
    filter === "all" ? groups : groups.filter((g) => g.id === filter);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(node.querySelectorAll(".stack-group"), {
        opacity: 0,
        y: 22,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: node,
          start: "top 86%",
          once: true,
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={rootRef} className="tech-stack">
      <div className="stack-filters" role="group" aria-label="Filter tech stack">
        <button
          type="button"
          className="stack-filter micro"
          aria-pressed={filter === "all"}
          onClick={() => {
            setFilter("all");
            setActiveTool(null);
          }}
        >
          All <span>{totalCount}</span>
        </button>
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            className="stack-filter micro"
            aria-pressed={filter === group.id}
            onClick={() => {
              setFilter(group.id);
              setActiveTool(null);
            }}
          >
            {group.shortLabel} <span>{group.items.length}</span>
          </button>
        ))}
      </div>

      <div className="stack-groups">
        {visibleGroups.map((group) => (
          <section key={group.id} className="stack-group" aria-label={group.label}>
            <h3 className="micro stack-heading">{group.label}</h3>
            <div className="stack-grid">
              {group.items.map((tool) => {
                const isActive = activeTool === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    className="stack-tile"
                    aria-label={tool.name}
                    data-active={isActive || undefined}
                    onClick={() => setActiveTool(isActive ? null : tool.name)}
                    style={
                      {
                        "--brand": tool.color,
                        "--glow":
                          tool.color === "#FFFFFF" ? "#9890ff" : tool.color,
                      } as CSSProperties
                    }
                  >
                    {tool.icon}
                    <span className="stack-tip micro" aria-hidden="true">
                      {tool.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
