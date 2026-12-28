"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import manifest from "@/data/media.generated.json";
import type { Asset } from "@/data/creative";

function DeferredHero3D() {
  const [Comp, setComp] = useState<React.ComponentType | null>(null);
  useEffect(() => {
    let active = true;
    import("./hero-3d").then((mod) => {
      if (active) setComp(() => mod.Hero3D);
    });
    return () => {
      active = false;
    };
  }, []);
  return Comp ? <Comp /> : null;
}

const photos = (manifest.random as Asset[]).map((image) => image.poster);

function pickPhoto(current?: string) {
  const pool = photos.filter((photo) => photo !== current);
  return pool[Math.floor(Math.random() * pool.length)] ?? current;
}

function RandomPhoto() {
  const [photo, setPhoto] = useState<string>();
  const pending = useRef(false);
  useLayoutEffect(() => {
    setPhoto(pickPhoto());
  }, []);

  async function shuffle() {
    const next = pickPhoto(photo);
    if (pending.current || !next || next === photo) return;
    pending.current = true;
    const image = new Image();
    image.src = next;
    try {
      await image.decode();
      setPhoto(next);
    } catch {
      // Keep the current image if a file was removed during a refresh.
    } finally {
      pending.current = false;
    }
  }

  if (!photo) return null;
  return (
    <button
      className="hero-photo"
      aria-label="Shuffle photo"
      disabled={photos.length < 2}
      onClick={shuffle}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        button.style.setProperty(
          "--pull",
          `translate(${x * 46}%, ${y * 46}%) rotate(${x * 6}deg)`,
        );
      }}
      onPointerLeave={(event) =>
        event.currentTarget.style.removeProperty("--pull")
      }
    >
      <span>
        <img key={photo} src={photo} alt="" draggable={false} />
      </span>
    </button>
  );
}

function Marquee() {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = row.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let width = 0;
      let phase = 0.8;
      const measure = new ResizeObserver(([entry]) => {
        width = entry.borderBoxSize[0].inlineSize;
      });
      measure.observe(track.children[0]);
      let previous = window.scrollY;
      let velocity = 0;
      let multiplier = 1;
      let visible = true;
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(track.parentElement!);

      function animate(_: number, delta: number) {
        const dt = Math.max(0.001, Math.min(delta / 1000, 0.05));
        const change = window.scrollY - previous;
        previous = window.scrollY;
        if (!visible || !width) return;
        velocity += (change / dt - velocity) * (1 - Math.exp(-16 * dt));
        const speed = Math.min(Math.abs(velocity) / 160, 9);
        const target = (velocity < -4 ? -1 : 1) * (1 + speed);
        multiplier += (target - multiplier) * (1 - Math.exp(-13 * dt));
        const tilt = gsap.utils.clamp(-20, 20, -velocity / 80);
        phase = (phase - (35 * multiplier * dt) / width + 1) % 1;
        track.style.transform = `translate3d(${(phase - 1) * width}px,0,0) skewX(${tilt}deg)`;
      }
      gsap.ticker.add(animate);
      return () => {
        measure.disconnect();
        observer.disconnect();
        gsap.ticker.remove(animate);
        track.style.removeProperty("transform");
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div className="marquee" aria-hidden="true">
      <div className="track" ref={row}>
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i}>
            front end developer <i /> 
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="stage">
        <h1 aria-label="Deva Eka Satrio">
          {["Deva", "Eka", "Satrio"].map((word) => (
            <span key={word}>
              <span>{word}</span>
            </span>
          ))}
        </h1>
        <RandomPhoto />
      </div>
      <DeferredHero3D />
      <Marquee />
    </section>
  );
}
