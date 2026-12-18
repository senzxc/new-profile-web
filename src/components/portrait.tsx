"use client";

import Image from "next/image";
import {
  type CSSProperties,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Times in seconds. Each distance is a percentage of that layer's width.
const groups = [
  { name: "back", distances: [1, 2.5], fade: 0.82, peak: 0.4, decay: 1.3 },
  { name: "front", distances: [5], fade: 0.54, peak: 0.15, decay: 0.65 },
];

function createDistortion(
  stack: HTMLElement,
  filter: SVGFilterElement,
  { peak, decay }: (typeof groups)[number],
) {
  const grains = filter.querySelector("feDisplacementMap")!;
  const blur = filter.querySelector("feGaussianBlur")!;
  const intensity = { value: 0 };
  return gsap
    .timeline({
      paused: true,
      onStart() {
        stack.style.filter = `url("#${filter.id}")`;
      },
      onUpdate() {
        grains.setAttribute("scale", String(64 * intensity.value));
        blur.setAttribute("stdDeviation", String(1.6 * intensity.value));
      },
      onComplete() {
        stack.style.filter = "";
      },
    })
    .to(intensity, { value: 1, duration: peak, ease: "power2.out" })
    .to(intensity, { value: 0, duration: decay, ease: "sine.inOut" });
}

export function Portrait() {
  const frame = useRef<HTMLButtonElement>(null);
  const filter = useId();
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const alternate = hover || pinned;
  const distortions = useRef<gsap.core.Timeline[]>([]);
  const previous = useRef(alternate);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const node = frame.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stacks = node.querySelectorAll<HTMLElement>(".portrait-stack");
      const filters = node.querySelectorAll("filter");
      distortions.current = groups.map((group, i) =>
        createDistortion(stacks[i], filters[i], group),
      );
      const layers = node.querySelectorAll<HTMLElement>(".portrait-layer");
      layers.forEach((layer, i) => {
        const shift = 3 + i * 3;
        gsap.fromTo(
          layer,
          { "--scroll": `${shift}%` },
          {
            "--scroll": `-${shift}%`,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          },
        );
      });
      return () => {
        distortions.current = [];
        stacks.forEach((stack) => stack.style.removeProperty("filter"));
      };
    });
    return () => media.revert();
  }, [filter]);

  useLayoutEffect(() => {
    if (previous.current === alternate) return;
    previous.current = alternate;
    // Start each change from the current strength, including mid-hover reversals.
    for (const timeline of distortions.current) timeline.invalidate().restart();
  }, [alternate]);

  return (
    <button
      className="portrait-frame"
      ref={frame}
      aria-label="Show alternate portrait of Deva Eka Satrio"
      aria-pressed={alternate}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const node = e.currentTarget;
        const rect = node.getBoundingClientRect();
        node.style.setProperty(
          "--dx",
          String(((e.clientX - rect.left) / rect.width) * 2 - 1),
        );
        node.style.setProperty(
          "--dy",
          String(((e.clientY - rect.top) / rect.height) * 2 - 1),
        );
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setHover(false);
        setPinned(false);
        e.currentTarget.style.removeProperty("--dx");
        e.currentTarget.style.removeProperty("--dy");
      }}
      onClick={(e) => {
        if (!e.detail || !hover) setPinned((value) => !value);
      }}
    >
      <svg width="0" height="0" aria-hidden>
        <defs>
          {groups.map(({ name }) => (
            <filter
              key={name}
              id={`${filter}-${name}`}
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".38"
                numOctaves="1"
                result="noise"
              />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="0"
                result="soft"
              />
              <feDisplacementMap
                in="soft"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          ))}
        </defs>
      </svg>
      {groups.map(({ name, distances, fade }) => (
        <span
          key={name}
          className="portrait-stack"
          data-group={name}
          aria-hidden
          style={{ "--fade": `${fade}s` } as CSSProperties}
        >
          {distances.map((distance, i) => (
            <span
              className="portrait-layer"
              key={i}
              style={{ "--distance": `${distance}%` } as CSSProperties}
            >
              <span className="portrait-strip">
                {["main", "second"].map((photo) => (
                  <Image
                    key={photo}
                    src={`/assets/about/${photo}.jpeg`}
                    alt=""
                    width={750}
                    height={1000}
                    sizes="(max-width: 760px) 84vw, 660px"
                    loading="eager"
                    draggable={false}
                  />
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </button>
  );
}
