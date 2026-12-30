"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageLink, Socials } from "./navigation";
import { Roll } from "./roll";
import { SectionTitle } from "./section-title";
import { Media, useSelection } from "./media";

import { email } from "@/data/socials";

const paragraphs = [
  "I’m *Deva*, also known as *Senza*, a developer with a passion for building websites and applications, with a particular interest in design and interactive experiences.",
  "Currently a seventh-semester university student, I’m exploring mobile development through my internship at *PT Asuransi Jiwa Syariah Bumiputera*, where I’m developing | using *Flutter* and *Oracle Database*.",
  "Beyond coding, I enjoy creating GFX, AMVs, and Live2D animations. I’m always looking for new ways to combine *technology and creativity*.",
];

export function Bio() {
  return (
    <div className="bio reveal">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split("*").map((part, i) =>
            part.split(/(\s+|\|)/).map((word, j) => {
              const key = i + "-" + j;
              if (word === "|")
                return (
                  <PageLink
                    key={key}
                    href="/projects/agent-intelligence-tracker"
                    label="Agent Intelligence Tracker"
                    className="inline-link word"
                  />
                );
              return word.trim() ? (
                <span key={key} className={i % 2 ? "word highlight" : "word"}>
                  {word}
                </span>
              ) : (
                word
              );
            }),
          )}
        </p>
      ))}
      <PageLink href="/about" label="About me" className="text-link" />
    </div>
  );
}

export function Collage() {
  const [gfx, amv, live] = useSelection("collage");
  const [left, right] = amv.filter((asset) => asset.video);
  const works = [gfx[0], gfx[1], left, right ?? gfx[3], live[0], gfx[2]];
  return (
    <div className="collage">
      {works.map((asset, i) => (
        <div
          key={i}
          data-speed={[35, 15, 75, 65, 25, 50][i]}
          style={
            asset
              ? {
                  aspectRatio: `${asset.width} / ${asset.height}`,
                  maxWidth: `${(asset.width / asset.height) * 38}cqh`,
                }
              : undefined
          }
        >
          <Media asset={asset} />
        </div>
      ))}
      <img
        loading="lazy"
        className="programmer"
        src="/assets/improgrammer.png"
        alt="I am a programmer"
        data-speed="8"
      />
    </div>
  );
}

export function Contact() {
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const top = footer.current!.querySelector<HTMLElement>(".to-top")!;
    const lettering = footer.current!.querySelector(".connect")!;
    const update = () => {
      top.classList.toggle("visible", scrollY > innerHeight * 0.7);
      top.style.bottom =
        Math.max(24, innerHeight - lettering.getBoundingClientRect().top + 6) +
        "px";
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".reveal .word", {
        color: "#636471",
        stagger: 0.1,
        duration: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".reveal",
          start: "top 80%",
          end: "bottom 65%",
          scrub: true,
        },
      });
      document
        .querySelectorAll<HTMLElement>(".collage [data-speed]")
        .forEach((node) => {
          const y = Number(node.dataset.speed);
          gsap.fromTo(
            node,
            { yPercent: y },
            {
              yPercent: -y,
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: node.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55 + y / 140,
              },
            },
          );
        });
      gsap.from(".connect span", {
        yPercent: 110,
        stagger: 0.07,
        duration: 0.78,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".connect",
          start: "top 96%",
          toggleActions: "play none none reset",
        },
      });
    });
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.querySelector("#explore")!);
    return () => {
      resize.disconnect();
      media.revert();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <footer ref={footer} className="contact">
      <SectionTitle name="contact" />
      <div>
        <p>Let’s collaborate.</p>
        <a
          data-cursor="Email"
          href={"mailto:" + email}
          className="page-link mail"
        >
          ↳ <Roll text={email} />
        </a>
      </div>
      <Socials />
      <div className="connect" aria-label="Connect">
        {"Connect".split("").map((c, i) => (
          <span key={i} aria-hidden>
            {c}
          </span>
        ))}
      </div>
      <a href="#top" className="to-top" aria-label="Back to top">
        ↑
      </a>
    </footer>
  );
}
