"use client";

import { Roll } from "./roll";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Marquee({ text }: { text: string }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i}>
            {text}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const frame = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = frame.current!;
    const tracks = Array.from(hero.querySelectorAll<HTMLElement>(".track"));
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Measure one repeat so wrapping is seamless even after a font swap.
      const widths = [0, 0];
      const phases = [0.67, 0.2];
      const measure = new ResizeObserver(() => {
        tracks.forEach(
          (t, i) => (widths[i] = t.children[0].getBoundingClientRect().width),
        );
      });
      tracks.forEach((track) => measure.observe(track.children[0]));
      let previous = window.scrollY;
      let velocity = 0;
      let multiplier = 1;
      let visible = true;
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(hero);

      function animate(_: number, delta: number) {
        const dt = Math.max(0.001, Math.min(delta / 1000, 0.05));
        const change = window.scrollY - previous;
        previous = window.scrollY;
        if (!visible) return;
        velocity += (change / dt - velocity) * (1 - Math.exp(-16 * dt));
        const speed = Math.min(Math.abs(velocity) / 160, 9);
        const target = (velocity < -4 ? -1 : 1) * (1 + speed);
        multiplier += (target - multiplier) * (1 - Math.exp(-13 * dt));
        const tilt = gsap.utils.clamp(-20, 20, velocity / 80);
        tracks.forEach((track, i) => {
          if (!widths[i]) return;
          const direction = i === 0 ? 1 : -1;
          phases[i] =
            (phases[i] + (direction * 35 * multiplier * dt) / widths[i] + 1) %
            1;
          const x = (phases[i] - 1) * widths[i];
          track.style.transform = `translate3d(${x}px,0,0) skewX(${tilt * direction}deg)`;
        });
        hero.style.setProperty(
          "--drift",
          Math.min(120, previous * 0.15) + "px",
        );
      }
      gsap.ticker.add(animate);
      return () => {
        measure.disconnect();
        observer.disconnect();
        gsap.ticker.remove(animate);
        tracks.forEach((t) => t.style.removeProperty("transform"));
        hero.style.removeProperty("--drift");
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section className="hero" ref={frame} aria-label="Introduction">
      <Marquee text="Deva Eka Satrio" />
      <div className="stage">
        <div className="sky" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="orbit" aria-hidden="true">
          <i />
          <i />
        </div>
        <h1>
          <span className="welcome">Welcome to my</span>{" "}
          <span className="headline">
            <span>Digital</span> <span>World</span>
          </span>
        </h1>
        <div className="portrait">
          <Image
            src="/portrait.png"
            width={1254}
            height={1254}
            sizes="(max-width: 760px) 88vw, 44vw"
            alt=""
            preload
          />
        </div>
        <div className="identity">
          <p className="name">Deva Eka Satrio</p>
          <p className="alias">
            Also known as <strong>Senza Serizawa</strong>
          </p>
          <p className="tagline">Developer by profession. Editor by passion.</p>
        </div>
        <a href="#explore" className="explore micro group">
          <svg
            width="17"
            height="22"
            viewBox="0 0 17 22"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M8.5 1v19M2 13l6.5 7 6.5-7" />
          </svg>
          <Roll text="Scroll to explore" />
        </a>
        <span className="signature" lang="ja">
          センザ・セリザワ
        </span>
      </div>
      <Marquee text="Senza Serizawa" />
    </section>
  );
}
