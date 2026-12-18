"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Portrait() {
  const frame = useRef<HTMLButtonElement>(null);
  const filter = useId();
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const alternate = hover || pinned;
  const slide = useRef<gsap.core.Timeline>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const node = frame.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stack = node.querySelector<HTMLElement>(".portrait-stack")!;
      const layers = node.querySelectorAll<HTMLElement>(".portrait-layer");
      layers.forEach((layer, i) => {
        const shift = 3 + i * 3;
        gsap.fromTo(
          layer,
          { yPercent: shift },
          {
            yPercent: -shift,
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
      const grains = node.querySelector("feDisplacementMap")!;
      const blur = node.querySelector("feGaussianBlur")!;
      // Apply the distortion once to the composite, only while sliding.
      const timeline = gsap
        .timeline({
          paused: true,
          onUpdate() {
            const moving = this.progress() > 0 && this.progress() < 1;
            stack.style.filter = moving ? `url("#${filter}")` : "";
          },
        })
        .to(
          node.querySelectorAll(".portrait-strip"),
          {
            xPercent: -50,
            duration: 0.78,
            ease: "power3.inOut",
            stagger: { each: 0.065, from: "end" },
          },
          0,
        )
        .to(
          grains,
          {
            attr: { scale: 42 },
            duration: 0.455,
            ease: "sine.inOut",
            repeat: 1,
            yoyo: true,
          },
          0,
        )
        .to(
          blur,
          {
            attr: { stdDeviation: 2.5 },
            duration: 0.455,
            ease: "sine.inOut",
            repeat: 1,
            yoyo: true,
          },
          0,
        );
      slide.current = timeline;
      if (node.getAttribute("aria-pressed") === "true") timeline.progress(1);
      return () => {
        slide.current = null;
        stack.style.filter = "";
      };
    });
    return () => media.revert();
  }, [filter]);

  useLayoutEffect(() => {
    if (alternate) slide.current?.play();
    else slide.current?.reverse();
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
          <filter id={filter} colorInterpolationFilters="sRGB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".38"
              numOctaves="1"
              result="noise"
            />
            <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="soft" />
            <feDisplacementMap
              in="soft"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <span className="portrait-stack" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span className="portrait-layer" key={i}>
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
    </button>
  );
}
