"use client";

import { useRef } from "react";
import { PageLink } from "./navigation";
import { ScrambleText } from "./section-title";

export function NotFoundStage() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  function handleMove(event: React.PointerEvent<HTMLElement>) {
    if (
      event.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const node = headingRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 360);
    node.style.setProperty("--gx", `${((dx / 180) * pull * 6).toFixed(2)}px`);
    node.style.setProperty("--gy", `${((dy / 180) * pull * 2.5).toFixed(2)}px`);
    node.style.setProperty("--crt-boost", (pull * 0.28).toFixed(3));
  }

  function handleLeave() {
    const node = headingRef.current;
    if (!node) return;
    node.style.removeProperty("--gx");
    node.style.removeProperty("--gy");
    node.style.removeProperty("--crt-boost");
  }

  return (
    <main
      className="not-found"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="not-found-inner">
        <h1 ref={headingRef} className="crt-404" data-text="404">
          <span>404</span>
          <span className="crt-404-static" aria-hidden="true">
            404
          </span>
          <span className="crt-404-slice" aria-hidden="true">
            404
          </span>
        </h1>
        <p className="crt-copy">
          <ScrambleText
            en="Nothing here — just static and dead pixels."
            ja="ここにあるのは砂嵐だけ。"
          />
        </p>
        <PageLink href="/" label="Return home" className="text-link crt-return">
          <span aria-hidden="true">↳</span>
        </PageLink>
      </div>
    </main>
  );
}
