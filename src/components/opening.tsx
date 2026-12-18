"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const captions = [
  "Please wait",
  "Senza Serizawa",
  "Frontend dev",
  "Backend dev",
  "Editor",
  "Creative coder",
  "Visual designer",
];

export function Bars() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i}>
          <i className="bright" />
          <i className="dark" />
        </div>
      ))}
    </>
  );
}

export function Opening({ onDone }: { onDone: (value: boolean) => void }) {
  const screen = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = screen.current!;
    document.documentElement.classList.add("starting");
    const label = node.querySelector<HTMLElement>(".loader-caption")!;
    const percent = node.querySelector<HTMLElement>("output")!;
    const meter = node.querySelector<HTMLElement>(".meter")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    const state = { value: 0 };
    const started = performance.now();
    let captionIndex = 0;
    const ctx = gsap.context(() => {});
    const update = () => {
      const progress = Math.round(state.value);
      meter.style.setProperty("--fill", progress + "%");
      percent.textContent = String(progress).padStart(3, "0") + "%";
    };
    const cycle = window.setInterval(() => {
      if (reduced) return;
      label.textContent = captions[++captionIndex % captions.length];
      label.animate(
        [
          { opacity: 0, transform: "translateY(5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 145 },
      );
    }, 3000);
    let timeout = 0;
    const frame = requestAnimationFrame(async () => {
      // Only wait for visible imagery and fonts. The gallery loads motion separately.
      const images = Array.from(
        document.querySelectorAll<HTMLImageElement>("main img"),
      ).filter((img) => {
        const rect = img.getBoundingClientRect();
        return (
          rect.top < innerHeight &&
          rect.bottom > 0 &&
          !img.closest("[inert],.preview")
        );
      });
      const jobs = [document.fonts.ready, ...images.map((img) => img.decode())];
      let settled = 0;
      const tasks = jobs.map((job) =>
        job
          .catch(() => {})
          .then(() => {
            if (cancelled) return;
            const value = (++settled / jobs.length) * 100;
            const elapsed = (performance.now() - started) / 1000;
            gsap.to(state, {
              value,
              duration: reduced ? 0 : Math.max(0.18, 2.05 - elapsed),
              ease: "power1.inOut",
              overwrite: true,
              onUpdate: update,
            });
          }),
      );
      await Promise.race([
        Promise.all(tasks),
        new Promise((r) => {
          timeout = window.setTimeout(r, 5000);
        }),
      ]);
      if (cancelled) return;
      cancelled = true;
      clearTimeout(timeout);
      gsap.killTweensOf(state);
      const remaining = Math.max(
        0.2,
        2.05 - (performance.now() - started) / 1000,
      );
      ctx.add(() => {
        const timeline = gsap
          .timeline({
            onComplete: () => {
              document.documentElement.classList.remove("starting");
              onDone(true);
            },
          })
          .to(state, {
            value: 100,
            duration: reduced ? 0 : remaining,
            ease: "power1.inOut",
            onUpdate: update,
          })
          .call(() => {
            clearInterval(cycle);
            label.textContent = "Deva Eka Satrio - Start";
            node.classList.add("ready");
          })
          .to(".loader-info", {
            opacity: 0,
            duration: reduced ? 0 : 0.18,
            delay: reduced ? 0.25 : 0.54,
          });
        if (reduced) return;
        const stagger = { each: 0.045, from: "edges" as const };
        timeline
          .to(".opening .dark", {
            "--closed": 0,
            duration: 0.4,
            ease: "power3.inOut",
            stagger,
          })
          .to(
            ".opening .bright",
            { "--closed": 0, duration: 0.4, ease: "power3.inOut", stagger },
            "<.085",
          );
        if (document.querySelector(".hero")) {
          timeline.from(
            ".stage h1 span span",
            {
              yPercent: 104,
              stagger: 0.08,
              duration: 0.68,
              ease: "power4.out",
            },
            "<.14",
          );
          const photo = document.querySelector(".hero-photo");
          if (photo)
            timeline.from(
              photo,
              {
                opacity: 0,
                scale: 0.55,
                rotation: -5,
                duration: 0.56,
                ease: "power3.out",
              },
              "<.54",
            );
          timeline.from(".marquee", { opacity: 0, duration: 0.4 }, "<.12");
        }
      });
    });
    return () => {
      document.documentElement.classList.remove("starting");
      cancelled = true;
      clearInterval(cycle);
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      gsap.killTweensOf(state);
      ctx.revert();
    };
  }, [onDone]);
  return (
    <div
      ref={screen}
      className="opening bars"
      data-lenis-prevent=""
      role="status"
      aria-label="Loading portfolio"
    >
      <Bars />
      <section className="loader-info" aria-hidden>
        <div className="loader-line">
          <span className="loader-caption">Please wait</span>
          <output>000%</output>
        </div>
        <div className="meter">
          <div />
        </div>
      </section>
    </div>
  );
}
