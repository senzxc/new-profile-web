"use client";
import { useEffect, useRef } from "react";

const labels = {
  about: ["01", "About me", "自己紹介"],
  selected: ["02", "Selected projects", "主な制作実績"],
  projects: ["02", "Projects", "制作実績"],
  creative: ["03", "Creative", "作品集"],
  contact: ["04", "Contact", "お問い合わせ"],
};
const glyphs = Array.from(
  "アイウエオカキクケコサシスセソナニヌネノマミムメモABCDE019%+?",
);
export function SectionTitle({
  name,
  space = false,
}: {
  name: keyof typeof labels;
  space?: boolean;
}) {
  const [num, english, japanese] = labels[name];
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0,
      tick = 0;
    const stop = () => {
      clearInterval(timer);
      clearInterval(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting) return;
      let jp = false;
      node.textContent = english;
      timer = window.setInterval(() => {
        jp = !jp;
        const target = jp ? japanese : english;
        let elapsed = 0;
        clearInterval(tick);
        tick = window.setInterval(() => {
          const count = Math.floor(target.length * (++elapsed / 16));
          node.textContent = Array.from(target, (letter, i) =>
            i < count
              ? letter
              : glyphs[Math.floor(Math.random() * glyphs.length)],
          ).join("");
          if (elapsed >= 16) clearInterval(tick);
        }, 48);
      }, 7000);
    });
    observer.observe(node.parentElement!);
    return () => {
      stop();
      observer.disconnect();
    };
  }, [english, japanese]);
  return (
    <h2
      className={"section-tag micro" + (space ? " mt-32" : "")}
      aria-label={num + " / " + english}
    >
      {num} /{" "}
      <span aria-hidden ref={ref}>
        {english}
      </span>
    </h2>
  );
}
