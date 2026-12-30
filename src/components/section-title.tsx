"use client";
import { createContext, useContext, useEffect, useState } from "react";

const labels = {
  about: ["01", "About me", "自己紹介"],
  selected: ["02", "Selected projects", "主な制作実績"],
  projects: ["02", "Projects", "制作実績"],
  stack: ["03", "Tech stack", "技術スタック"],
  creative: ["04", "Creative", "作品集"],
  contact: ["05", "Contact", "お問い合わせ"],
};
const glyphs = Array.from(
  "アイウエオカキクケコサシスセソナニヌネノマミムメモABCDE019%+?",
);
const Clock = createContext({ jp: false, step: 16 });

export function TitleClock({
  ready,
  children,
}: {
  ready: boolean;
  children: React.ReactNode;
}) {
  const [clock, setClock] = useState({ jp: false, step: 16 });
  useEffect(() => {
    if (!ready) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let tick = 0;
    let jp = false;
    const cycle = window.setInterval(() => {
      jp = !jp;
      clearInterval(tick);
      let step = motion.matches ? 16 : 0;
      setClock({ jp, step });
      if (step === 16) return;
      tick = window.setInterval(() => {
        setClock({ jp, step: ++step });
        if (step >= 16) clearInterval(tick);
      }, 48);
    }, 5000);
    return () => {
      clearInterval(cycle);
      clearInterval(tick);
    };
  }, [ready]);
  return <Clock.Provider value={clock}>{children}</Clock.Provider>;
}

export function SectionTitle({
  name,
  space = false,
}: {
  name: keyof typeof labels;
  space?: boolean;
}) {
  const [num, english, japanese] = labels[name];
  const { jp, step } = useContext(Clock);
  const target = jp ? japanese : english;
  const count = Math.floor((target.length * step) / 16);
  const text = Array.from(target, (letter, i) =>
    i < count || letter === " "
      ? letter
      : glyphs[(step * 17 + i * 7 + Number(num)) % glyphs.length],
  ).join("");
  return (
    <h2
      className={"section-tag micro" + (space ? " mt-32" : "")}
      aria-label={num + " / " + english}
    >
      {num} /{" "}
      <span aria-hidden lang={jp ? "ja" : "en"}>
        {text}
      </span>
    </h2>
  );
}

export function ScrambleText({ en, ja }: { en: string; ja: string }) {
  const { jp, step } = useContext(Clock);
  const target = jp ? ja : en;
  const count = Math.floor((target.length * step) / 16);
  const text = Array.from(target, (letter, i) =>
    i < count || letter === " " || letter === "—" || letter === "."
      ? letter
      : glyphs[(step * 17 + i * 7 + 4) % glyphs.length],
  ).join("");
  return (
    <span aria-label={en}>
      <span aria-hidden lang={jp ? "ja" : "en"}>
        {text}
      </span>
    </span>
  );
}
