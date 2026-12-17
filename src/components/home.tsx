"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageLink, Socials } from "./navigation";
import { Roll } from "./roll";
import { Media } from "./media";
import { collections } from "@/data/creative";
import { email } from "@/data/socials";

const paragraphs = [
  "I’m *Deva*, also known as *Senza*, a developer focused on building websites and applications. My interest in design began with the very first website I built. As I learned CSS, I discovered how much I enjoyed experimenting with layouts, typography, and the small visual details that shape a digital experience.",
  "I’m currently a seventh-semester university student and an intern at *PT Asuransi Jiwa Syariah Bumiputera*, where I’ve been exploring mobile application development. During my internship, I worked with *Oracle Database* for the first time and deepened my understanding of *Flutter* while developing |, a mobile application for tracking agents.",
  "Beyond coding, I enjoy expressing my creativity through *graphic design and video editing*, particularly GFX and AMVs. My curiosity has also led me to experiment with augmented reality cameras in Unity, 3D motion tracking in Blender, and character animation in Live2D.",
  "Whether I’m writing code, refining a design, or bringing an animation to life, I’m always looking for new ways to combine *technology and creativity*.",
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

const [gfx, amv, live] = collections.map((c) => c.files);
const works = [gfx[0], gfx[5], amv[4], gfx[2], live[0], gfx[4]];
export function Collage() {
  return (
    <div className="collage">
      {works.map((src, i) => (
        <div key={src} data-speed={[12, 21, 38, 19, 29, 13][i]}>
          <Media src={src} />
        </div>
      ))}
      <PageLink href="/creative" label="Creative" className="collage-link" />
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
      document.querySelectorAll(".reveal p").forEach((p) => {
        gsap.from(p.querySelectorAll(".word"), {
          color: "#636471",
          stagger: 0.04,
          duration: 0.22,
          scrollTrigger: {
            trigger: p,
            start: "top 85%",
            end: "bottom 53%",
            scrub: true,
          },
        });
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
              ease: "none",
              scrollTrigger: {
                trigger: node.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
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
      <h2 className="micro section-tag">04 / Contact</h2>
      <div>
        <p>Let’s collaborate.</p>
        <a href={"mailto:" + email} className="page-link mail">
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
