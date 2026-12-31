"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap } from "gsap";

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
    label: "Frontend & Mobile",
    shortLabel: "Frontend & Mobile",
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
    label: "Backend & Database",
    shortLabel: "Backend & DB",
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
    label: "Utilities & Workflow",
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

const allTools = groups.flatMap((g) => g.items);
const totalCount = allTools.length;

interface PillBody {
  el: HTMLDivElement;
  w: number;
  h: number;
  r: number;
  halfLen: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  invMass: number;
  invInertia: number;
  entered: boolean;
  flash: number;
}

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Exact shortest distance points between two 2D line segments AB and CD.
 * Used for smooth, corner-free capsule (pill) rigid-body collisions.
 */
function closestPointsSegments(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
  out: [number, number, number, number],
) {
  const d1x = bx - ax;
  const d1y = by - ay;
  const d2x = dx - cx;
  const d2y = dy - cy;
  const rx = ax - cx;
  const ry = ay - cy;
  const a = d1x * d1x + d1y * d1y;
  const e = d2x * d2x + d2y * d2y;
  const f = d2x * rx + d2y * ry;

  let s = 0;
  let t = 0;

  if (a <= 1e-6 && e <= 1e-6) {
    s = 0;
    t = 0;
  } else if (a <= 1e-6) {
    s = 0;
    t = clamp(f / e, 0, 1);
  } else {
    const c = d1x * rx + d1y * ry;
    if (e <= 1e-6) {
      t = 0;
      s = clamp(-c / a, 0, 1);
    } else {
      const b = d1x * d2x + d1y * d2y;
      const denom = a * e - b * b;
      s = denom !== 0 ? clamp((b * f - c * e) / denom, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = clamp(-c / a, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = clamp((b - c) / a, 0, 1);
      }
    }
  }

  out[0] = ax + d1x * s;
  out[1] = ay + d1y * s;
  out[2] = cx + d2x * t;
  out[3] = cy + d2y * t;
}

export function TechStack() {
  const pitRef = useRef<HTMLDivElement>(null);
  const pillElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [filter, setFilter] = useState<"all" | CategoryId>("all");
  const [zeroG, setZeroG] = useState(false);

  const zeroGRef = useRef(false);
  const shakeRef = useRef<() => void>(() => {});
  const zeroGLiftRef = useRef<() => void>(() => {});

  const visibleTools = useMemo(
    () =>
      filter === "all"
        ? allTools
        : (groups.find((g) => g.id === filter)?.items ?? allTools),
    [filter],
  );

  useEffect(() => {
    zeroGRef.current = zeroG;
  }, [zeroG]);

  useEffect(() => {
    const pit = pitRef.current;
    if (!pit) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) {
      pit.dataset.static = "true";
      pillElsRef.current.forEach((el) => {
        if (el) el.style.removeProperty("transform");
      });
      return;
    }
    delete pit.dataset.static;

    let pitW = Math.max(260, pit.clientWidth);
    let pitH = Math.max(320, pit.clientHeight);
    let inViewport = false;
    let hasDropped = false;

    const bodies: PillBody[] = [];
    const els = pillElsRef.current.slice(0, visibleTools.length);

    // Measure actual rendered HTML pills for exact capsule bounds
    const cols = Math.max(2, Math.floor((pitW - 36) / 138));
    els.forEach((el, idx) => {
      if (!el) return;
      const w = Math.max(64, el.offsetWidth);
      const h = Math.max(32, el.offsetHeight);
      const r = h * 0.5;
      const halfLen = Math.max(0, w * 0.5 - r);
      const mass = Math.max(1, (w * h) / 2200);
      const inertia = (mass * (w * w + h * h)) / 12;

      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const cellW = (pitW - 32) / cols;
      const jitterX = (Math.random() - 0.5) * Math.min(34, cellW * 0.35);
      const startX = clamp(
        16 + cellW * (col + 0.5) + jitterX,
        w * 0.5 + 10,
        pitW - w * 0.5 - 10,
      );
      const startY = -r - 24 - row * (h + 26) - (col % 2) * 18;

      const body: PillBody = {
        el,
        w,
        h,
        r,
        halfLen,
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 110,
        vy: 40 + Math.random() * 80,
        angle: (Math.random() - 0.5) * 0.38,
        omega: (Math.random() - 0.5) * 1.4,
        invMass: 1 / mass,
        invInertia: 1 / inertia,
        entered: false,
        flash: 0,
      };
      bodies.push(body);
      el.style.transform = `translate3d(${(body.x - w * 0.5).toFixed(2)}px, ${(body.y - h * 0.5).toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
    });

    const ro = new ResizeObserver(() => {
      pitW = Math.max(260, pit.clientWidth);
      pitH = Math.max(320, pit.clientHeight);
      for (const b of bodies) {
        const w = Math.max(64, b.el.offsetWidth);
        const h = Math.max(32, b.el.offsetHeight);
        b.w = w;
        b.h = h;
        b.r = h * 0.5;
        b.halfLen = Math.max(0, w * 0.5 - b.r);
        b.x = clamp(b.x, b.r + 4, pitW - b.r - 4);
        if (b.entered) b.y = clamp(b.y, b.r + 4, pitH - b.r - 4);
      }
    });
    ro.observe(pit);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
        if (inViewport) hasDropped = true;
      },
      { threshold: 0.14 },
    );
    io.observe(pit);

    // Drag & throw + cursor wake state
    let grabbedIndex = -1;
    let activePointerId = -1;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let prevPtrX = 0;
    let prevPtrY = 0;
    let ptrInside = false;

    const toLocal = (clientX: number, clientY: number) => {
      const rect = pit.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLDivElement>(
        ".gravity-pill",
      );
      if (!target) return;
      const idx = bodies.findIndex((b) => b.el === target);
      if (idx === -1) return;
      hasDropped = true;
      const pos = toLocal(e.clientX, e.clientY);
      grabbedIndex = idx;
      activePointerId = e.pointerId;
      ptrX = prevPtrX = pos.x;
      ptrY = prevPtrY = pos.y;
      grabOffsetX = pos.x - bodies[idx].x;
      grabOffsetY = pos.y - bodies[idx].y;
      bodies[idx].el.dataset.grabbed = "true";
      try {
        target.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      const pos = toLocal(e.clientX, e.clientY);
      prevPtrX = ptrX;
      prevPtrY = ptrY;
      ptrX = pos.x;
      ptrY = pos.y;
      ptrInside = e.pointerType === "mouse";
    };

    const releaseGrab = (e: PointerEvent) => {
      if (grabbedIndex === -1 || e.pointerId !== activePointerId) return;
      const b = bodies[grabbedIndex];
      delete b.el.dataset.grabbed;
      try {
        b.el.releasePointerCapture(e.pointerId);
      } catch {}
      grabbedIndex = -1;
      activePointerId = -1;
    };

    const onPointerLeave = () => {
      ptrInside = false;
    };

    pit.addEventListener("pointerdown", onPointerDown);
    pit.addEventListener("pointermove", onPointerMove);
    pit.addEventListener("pointerup", releaseGrab);
    pit.addEventListener("pointercancel", releaseGrab);
    pit.addEventListener("pointerleave", onPointerLeave);

    shakeRef.current = () => {
      hasDropped = true;
      for (const b of bodies) {
        if (!b.entered) continue;
        b.vy -= 520 + Math.random() * 440;
        b.vx += (Math.random() - 0.5) * 680;
        b.omega += (Math.random() - 0.5) * 9;
        b.flash = 0.7;
      }
    };

    zeroGLiftRef.current = () => {
      hasDropped = true;
      for (const b of bodies) {
        b.vy -= 110 + Math.random() * 160;
        b.vx += (Math.random() - 0.5) * 190;
        b.omega += (Math.random() - 0.5) * 2.4;
      }
    };

    const segOut: [number, number, number, number] = [0, 0, 0, 0];

    const resolveWall = (
      b: PillBody,
      px: number,
      py: number,
      nx: number,
      ny: number,
      pen: number,
      effInvMass: number,
      effInvInertia: number,
    ) => {
      b.x += nx * pen * 0.88;
      b.y += ny * pen * 0.88;

      const rx = px - b.x;
      const ry = py - b.y;
      const vpx = b.vx - b.omega * ry;
      const vpy = b.vy + b.omega * rx;
      const vn = vpx * nx + vpy * ny;
      if (vn >= 0) return;

      const rnCrossN = rx * ny - ry * nx;
      const denom = effInvMass + rnCrossN * rnCrossN * effInvInertia;
      const e = Math.abs(vn) > 95 ? (zeroGRef.current ? 0.65 : 0.34) : 0;
      const jn = (-(1 + e) * vn) / denom;
      b.vx += jn * nx * effInvMass;
      b.vy += jn * ny * effInvMass;
      b.omega += rnCrossN * jn * effInvInertia;

      // Tangential friction
      const tx = -ny;
      const ty = nx;
      const vt = vpx * tx + vpy * ty;
      const rnCrossT = rx * ty - ry * tx;
      const tDenom = effInvMass + rnCrossT * rnCrossT * effInvInertia;
      const jt = clamp(-vt / tDenom, -jn * 0.34, jn * 0.34);
      b.vx += jt * tx * effInvMass;
      b.vy += jt * ty * effInvMass;
      b.omega += rnCrossT * jt * effInvInertia;

      if (Math.abs(vn) > 260) {
        b.flash = Math.max(b.flash, Math.min(1, Math.abs(vn) / 720));
      }
    };

    const tick = (_time: number, deltaMs: number) => {
      if (!inViewport || !hasDropped || document.hidden) return;
      const dt = Math.max(0.004, Math.min(deltaMs / 1000, 0.032));
      const isZeroG = zeroGRef.current;
      const gravity = isZeroG ? 0 : 1480;

      // Subtle mouse wake nudging nearby pills when moving ungrabbed cursor
      if (ptrInside && grabbedIndex === -1) {
        const mvx = ptrX - prevPtrX;
        const mvy = ptrY - prevPtrY;
        const speed = Math.hypot(mvx, mvy);
        if (speed > 2.5) {
          for (const b of bodies) {
            if (!b.entered) continue;
            const dx = b.x - ptrX;
            const dy = b.y - ptrY;
            const d = Math.hypot(dx, dy);
            const reach = b.w * 0.5 + 48;
            if (d < reach && d > 1) {
              const strength = (1 - d / reach) * Math.min(speed, 28) * 10;
              b.vx += (dx / d) * strength + mvx * 3.5;
              b.vy += (dy / d) * strength + mvy * 3.5;
              b.omega += ((dx * mvy - dy * mvx) / (d * 180)) * 0.8;
            }
          }
          prevPtrX = ptrX;
          prevPtrY = ptrY;
        }
      }

      const substeps = 8;
      const subDt = dt / substeps;
      const linDamp = Math.exp((isZeroG ? -0.18 : -0.42) * subDt);
      const angDamp = Math.exp((isZeroG ? -0.35 : -1.55) * subDt);

      for (let step = 0; step < substeps; step++) {
        // 1. Integrate velocities & positions
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (i === grabbedIndex) {
            const tx = clamp(ptrX - grabOffsetX, b.r + 4, pitW - b.r - 4);
            const ty = clamp(ptrY - grabOffsetY, b.r + 4, pitH - b.r - 4);
            b.vx = clamp((tx - b.x) * 24, -2200, 2200);
            b.vy = clamp((ty - b.y) * 24, -2200, 2200);
            b.omega *= 0.88;
            b.entered = true;
          } else {
            b.vy += gravity * subDt;
            b.vx *= linDamp;
            b.vy *= linDamp;
            b.omega = clamp(b.omega * angDamp, -11, 11);
          }
          b.x += b.vx * subDt;
          b.y += b.vy * subDt;
          b.angle += b.omega * subDt;
          if (!b.entered && b.y - b.r > 2) b.entered = true;
        }

        // 2. Capsule-vs-Capsule exact collisions
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          const ca = Math.cos(a.angle);
          const sa = Math.sin(a.angle);
          const a1x = a.x - ca * a.halfLen;
          const a1y = a.y - sa * a.halfLen;
          const a2x = a.x + ca * a.halfLen;
          const a2y = a.y + sa * a.halfLen;

          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            // Quick broadphase circle reject
            const maxSpan = a.halfLen + a.r + b.halfLen + b.r;
            const bdx = b.x - a.x;
            const bdy = b.y - a.y;
            if (bdx * bdx + bdy * bdy > maxSpan * maxSpan) continue;

            const cb = Math.cos(b.angle);
            const sb = Math.sin(b.angle);
            const b1x = b.x - cb * b.halfLen;
            const b1y = b.y - sb * b.halfLen;
            const b2x = b.x + cb * b.halfLen;
            const b2y = b.y + sb * b.halfLen;

            closestPointsSegments(a1x, a1y, a2x, a2y, b1x, b1y, b2x, b2y, segOut);
            const p1x = segOut[0];
            const p1y = segOut[1];
            const p2x = segOut[2];
            const p2y = segOut[3];

            const dx = p2x - p1x;
            const dy = p2y - p1y;
            const minDist = a.r + b.r;
            const distSq = dx * dx + dy * dy;
            if (distSq >= minDist * minDist) continue;

            const dist = Math.sqrt(distSq);
            const nx = dist > 1e-4 ? dx / dist : 0;
            const ny = dist > 1e-4 ? dy / dist : 1;
            const pen = minDist - dist;

            const invMA = i === grabbedIndex ? a.invMass * 0.12 : a.invMass;
            const invMB = j === grabbedIndex ? b.invMass * 0.12 : b.invMass;
            const invIA =
              i === grabbedIndex ? a.invInertia * 0.12 : a.invInertia;
            const invIB =
              j === grabbedIndex ? b.invInertia * 0.12 : b.invInertia;
            const invSum = invMA + invMB;
            if (invSum <= 0) continue;

            // Positional separation
            const corr = (pen * 0.82) / invSum;
            a.x -= nx * corr * invMA;
            a.y -= ny * corr * invMA;
            b.x += nx * corr * invMB;
            b.y += ny * corr * invMB;

            // Rigid-body rotational impulse
            const cx = (p1x + p2x) * 0.5;
            const cy = (p1y + p2y) * 0.5;
            const rax = cx - a.x;
            const ray = cy - a.y;
            const rbx = cx - b.x;
            const rby = cy - b.y;

            const vax = a.vx - a.omega * ray;
            const vay = a.vy + a.omega * rax;
            const vbx = b.vx - b.omega * rby;
            const vby = b.vy + b.omega * rbx;
            const rvx = vbx - vax;
            const rvy = vby - vay;
            const vn = rvx * nx + rvy * ny;
            if (vn >= 0) continue;

            const raCrossN = rax * ny - ray * nx;
            const rbCrossN = rbx * ny - rby * nx;
            const denom =
              invSum +
              raCrossN * raCrossN * invIA +
              rbCrossN * rbCrossN * invIB;
            const e = Math.abs(vn) > 105 ? (isZeroG ? 0.62 : 0.28) : 0;
            const jn = (-(1 + e) * vn) / denom;

            a.vx -= jn * nx * invMA;
            a.vy -= jn * ny * invMA;
            a.omega -= raCrossN * jn * invIA;
            b.vx += jn * nx * invMB;
            b.vy += jn * ny * invMB;
            b.omega += rbCrossN * jn * invIB;

            // Tangential friction
            const tx = -ny;
            const ty = nx;
            const vt = rvx * tx + rvy * ty;
            const raCrossT = rax * ty - ray * tx;
            const rbCrossT = rbx * ty - rby * tx;
            const tDenom =
              invSum +
              raCrossT * raCrossT * invIA +
              rbCrossT * rbCrossT * invIB;
            const jt = clamp(-vt / tDenom, -jn * 0.28, jn * 0.28);

            a.vx -= jt * tx * invMA;
            a.vy -= jt * ty * invMA;
            a.omega -= raCrossT * jt * invIA;
            b.vx += jt * tx * invMB;
            b.vy += jt * ty * invMB;
            b.omega += rbCrossT * jt * invIB;

            if (Math.abs(vn) > 190) {
              const bump = Math.min(1, Math.abs(vn) / 620);
              a.flash = Math.max(a.flash, bump);
              b.flash = Math.max(b.flash, bump);
            }
          }
        }

        // 3. Wall, floor, and ceiling constraints on both capsule endpoints
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const effM = i === grabbedIndex ? b.invMass * 0.15 : b.invMass;
          const effI = i === grabbedIndex ? b.invInertia * 0.15 : b.invInertia;
          const c = Math.cos(b.angle);
          const s = Math.sin(b.angle);

          for (const dir of [-1, 1]) {
            const px = b.x + c * dir * b.halfLen;
            const py = b.y + s * dir * b.halfLen;

            if (py > pitH - b.r) {
              resolveWall(b, px, py, 0, -1, py - (pitH - b.r), effM, effI);
            }
            if (px < b.r) {
              resolveWall(b, px, py, 1, 0, b.r - px, effM, effI);
            } else if (px > pitW - b.r) {
              resolveWall(b, px, py, -1, 0, px - (pitW - b.r), effM, effI);
            }
            if ((b.entered || isZeroG) && py < b.r) {
              resolveWall(b, px, py, 0, 1, b.r - py, effM, effI);
            }
          }
        }
      }

      // 4. Write DOM transforms & collision glow flash
      const flashDecay = Math.exp(-6.5 * dt);
      for (const b of bodies) {
        b.flash *= flashDecay;
        if (b.flash < 0.01) b.flash = 0;
        b.el.style.transform = `translate3d(${(b.x - b.w * 0.5).toFixed(2)}px, ${(b.y - b.h * 0.5).toFixed(2)}px, 0) rotate(${b.angle.toFixed(4)}rad)`;
        b.el.style.setProperty("--flash", b.flash.toFixed(2));
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      pit.removeEventListener("pointerdown", onPointerDown);
      pit.removeEventListener("pointermove", onPointerMove);
      pit.removeEventListener("pointerup", releaseGrab);
      pit.removeEventListener("pointercancel", releaseGrab);
      pit.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [visibleTools]);

  function handleZeroG() {
    setZeroG((prev) => {
      const next = !prev;
      zeroGRef.current = next;
      if (next) zeroGLiftRef.current();
      return next;
    });
  }

  return (
    <div className="tech-stack">
      <div className="stack-toolbar">
        <div className="stack-filters" role="group" aria-label="Filter tech stack">
          <button
            type="button"
            className="stack-filter micro"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All <span>{totalCount}</span>
          </button>
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              className="stack-filter micro"
              aria-pressed={filter === group.id}
              onClick={() => setFilter(group.id)}
            >
              {group.shortLabel} <span>{group.items.length}</span>
            </button>
          ))}
        </div>
        <div className="stack-actions">
          <button
            type="button"
            className="stack-filter stack-action micro"
            aria-pressed={zeroG}
            onClick={handleZeroG}
          >
            Zero-G
          </button>
          <button
            type="button"
            className="stack-filter stack-action micro"
            onClick={() => shakeRef.current()}
          >
            Shake ↻
          </button>
        </div>
      </div>

      <div
        ref={pitRef}
        className="gravity-pit"
        data-zero-g={zeroG || undefined}
        aria-label="Interactive tech stack gravity pit"
      >
        <span className="pit-hint micro" aria-hidden="true">
          {zeroG ? "ZERO GRAVITY · DRAG & BOUNCE" : "GRAVITY PIT · DRAG & THROW"}
        </span>
        {visibleTools.map((tool, index) => {
          const isWhite = tool.color === "#FFFFFF";
          return (
            <div
              key={tool.name}
              ref={(node) => {
                pillElsRef.current[index] = node;
              }}
              className="gravity-pill"
              data-pill={tool.name}
              style={
                {
                  "--brand": isWhite ? "#f6f6ff" : tool.color,
                  "--glow": isWhite ? "#b9b2ff" : tool.color,
                } as CSSProperties
              }
            >
              <span className="pill-icon" aria-hidden="true">
                {tool.icon}
              </span>
              <span className="pill-name">{tool.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
