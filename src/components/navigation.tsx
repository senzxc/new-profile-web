"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useId,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import Lenis from "lenis";
import { socials } from "@/data/socials";
import { projects } from "@/data/projects";
import { collections } from "@/data/creative";
import { Roll } from "./roll";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/projects", label: "Projects" },
  { href: "/creative", label: "Creative" },
];
function title(href: string) {
  return (
    pages.find((p) => p.href === href)?.label ??
    [...projects, ...collections].find((p) => href.endsWith("/" + p.slug))
      ?.title ??
    "Home"
  );
}

export function Socials() {
  return (
    <div className="social-links">
      {socials.map(({ label, url }) => (
        <a
          key={label}
          href={url}
          data-cursor={label}
          className="page-link"
          target="_blank"
          rel="noopener"
        >
          <Roll text={label} /> ↗
        </a>
      ))}
    </div>
  );
}

const Navigate = createContext<(href: string, label: string) => void>(() => {});
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function trackEdge(event: React.PointerEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  const bounds = button.getBoundingClientRect();
  button.style.setProperty("--x", event.clientX - bounds.left + "px");
  button.style.setProperty("--y", event.clientY - bounds.top + "px");
}

export function PageLink({
  href,
  label,
  children,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const go = useContext(Navigate);
  const path = usePathname();
  return (
    <Link
      href={href}
      className={`page-link ${className}`}
      data-cursor={label}
      aria-current={href === path ? "page" : undefined}
      onNavigate={(event) => {
        event.preventDefault();
        go(href, label);
      }}
    >
      {children}
      {className.includes("inline-link") ? label : <Roll text={label} />}
      <span className="arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    const node = ring.current!;
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        let current: HTMLElement | null = null;
        const x = gsap.quickTo(node, "x", {
          duration: 0.12,
          ease: "power3.out",
        });
        const y = gsap.quickTo(node, "y", {
          duration: 0.12,
          ease: "power3.out",
        });
        function hide() {
          current = null;
          node.classList.remove("show");
        }
        function follow(event: PointerEvent) {
          const target = (event.target as Element).closest<HTMLElement>(
            "[data-cursor]",
          );
          if (!target || target.closest("dialog") !== node.closest("dialog"))
            return hide();
          if (!current) gsap.set(node, { x: event.clientX, y: event.clientY });
          if (target !== current) {
            setLabel(target.dataset.cursor!.toUpperCase());
            current = target;
            node.classList.add("show");
          }
          x(event.clientX);
          y(event.clientY);
        }
        document.addEventListener("pointermove", follow);
        document.documentElement.addEventListener("pointerleave", hide);
        document.addEventListener("click", hide);
        window.addEventListener("scroll", hide);
        return () => {
          hide();
          document.removeEventListener("pointermove", follow);
          document.documentElement.removeEventListener("pointerleave", hide);
          document.removeEventListener("click", hide);
          window.removeEventListener("scroll", hide);
        };
      },
    );
    return () => media.revert();
  }, []);
  const id = useId();
  return (
    <div ref={ring} className="cursor-fx" aria-hidden="true">
      <div>
        <svg viewBox="0 0 100 100">
          <path
            id={id}
            d="M50,50 m-32,0 a32,32 0 1,1 64,0 a32,32 0 1,1 -64,0"
            fill="none"
          />
          <text>
            <textPath href={`#${id}`} textLength="199">
              {label} • {label} •{" "}
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}

export function Navigation({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const drawer = useRef<gsap.core.Timeline>(null);
  const screen = useRef<HTMLDialogElement>(null);
  const cover = useRef<gsap.core.Timeline>(null);
  const scroller = useRef<Lenis>(null);
  const previous = useRef<{ path: string; y: number } | null>(null);
  const restore = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.085, anchors: true, syncTouch: false });
      scroller.current = lenis;
      const update = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(update);
      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
        scroller.current = null;
      };
    });
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const magnets = Array.from(
      document.querySelectorAll<HTMLElement>(".menu-button"),
    );
    function attract(event: PointerEvent) {
      if (event.pointerType !== "mouse" || reduced()) return;
      for (const button of magnets) {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2,
          dy = event.clientY - rect.top - rect.height / 2;
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 100);
        button.style.setProperty("--mx", dx * pull + "px");
        button.style.setProperty("--my", dy * pull + "px");
      }
    }
    document.addEventListener("pointermove", attract);
    const ctx = gsap.context(() => {
      drawer.current = gsap
        .timeline({
          paused: true,
          onReverseComplete: () => {
            modal.close();
            setMenuOpen(false);
          },
        })
        .fromTo(".shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
        .fromTo(
          "#edge",
          { attr: { d: "M1 0H1V1H1Q1 .5 1 0Z" } },
          {
            attr: { d: "M.62 0H1V1H.62Q-.38 .5 .62 0Z" },
            duration: 0.32,
            ease: "power2.in",
          },
          0,
        )
        .to(
          "#edge",
          {
            attr: { d: "M0 0H1V1H0Q0 .5 0 0Z" },
            duration: 0.36,
            ease: "power2.out",
          },
          0.32,
        )
        .fromTo(
          ".drawer nav > *, .socials",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.32,
            stagger: 0.045,
            ease: "power3.out",
          },
          0.33,
        );
    }, modal);
    return () => {
      document.removeEventListener("pointermove", attract);
      ctx.revert();
      cover.current?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    if (previous.current) {
      history.replaceState(
        { ...history.state, portfolioParent: previous.current },
        "",
      );
      previous.current = null;
    }
    if (!cover.current && !restore.current) return;
    const y = restore.current;
    restore.current = 0;
    scroller.current?.resize();
    scroller.current?.scrollTo(y, { immediate: true, force: true });
    window.scrollTo(0, y);
    cover.current?.reverse();
  }, [path]);

  function toggle(open: boolean) {
    const timeline = drawer.current!;
    if (open) {
      dialog.current!.showModal();
      setMenuOpen(true);
      timeline.play();
      if (reduced()) timeline.progress(1);
    } else {
      timeline.reverse();
      if (reduced()) timeline.progress(0);
    }
  }

  function back() {
    const parent = history.state?.portfolioParent;
    const fallback = path.slice(0, path.lastIndexOf("/")) || "/";
    restore.current = parent?.y ?? 0;
    navigate(parent?.path ?? fallback, "", parent ? "back" : "replace");
  }

  function navigate(href: string, _label: string, mode = "push") {
    if (cover.current) return;
    if (href === path) {
      if (menuOpen) toggle(false);
      scroller.current?.scrollTo(0);
      if (!scroller.current) window.scrollTo(0, 0);
      return;
    }
    function changeRoute() {
      if (menuOpen) {
        dialog.current!.close();
        drawer.current!.pause(0);
        setMenuOpen(false);
      }
      if (mode === "back") router.back();
      else if (mode === "replace") router.replace(href);
      else {
        previous.current = { path, y: window.scrollY };
        router.push(href);
      }
    }
    if (reduced()) return changeRoute();
    const panel = screen.current!;
    panel.querySelector("p")!.textContent = title(href);
    panel.showModal();
    scroller.current?.stop();
    const stagger = { each: 0.045, from: "center" as const };
    cover.current = gsap
      .timeline({
        onComplete: changeRoute,
        onReverseComplete: () => {
          panel.close();
          scroller.current?.start();
          cover.current = null;
        },
      })
      .to(
        panel.querySelectorAll(".bright"),
        { "--closed": 1, duration: 0.4, stagger, ease: "power3.inOut" },
        0,
      )
      .to(
        panel.querySelectorAll(".dark"),
        { "--closed": 1, duration: 0.4, stagger, ease: "power3.inOut" },
        0.085,
      )
      .fromTo(
        panel.querySelector("p"),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.18 },
      )
      .to({}, { duration: 0.27 });
  }

  return (
    <Navigate.Provider value={navigate}>
      {children}
      {path !== "/" && (
        <button className="back" aria-label="Back" onClick={back}>
          <svg
            viewBox="0 0 40 40"
            width="38"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="none"
          >
            <path d="M37 20H4M18 6L4 20l14 14" />
          </svg>
        </button>
      )}
      <button
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="navigation"
        className="menu-button"
        onPointerEnter={trackEdge}
        onPointerLeave={trackEdge}
        onClick={() => toggle(true)}
      >
        <span />
        <span />
        <span />
      </button>
      <Cursor />
      <dialog
        ref={dialog}
        id="navigation"
        aria-label="Site navigation"
        data-lenis-prevent=""
        onCancel={(event) => {
          event.preventDefault();
          toggle(false);
        }}
      >
        <div className="shade" onClick={() => toggle(false)} />
        <div className="drawer">
          <svg width="0" height="0" aria-hidden="true">
            <defs>
              <clipPath id="curve" clipPathUnits="objectBoundingBox">
                <path id="edge" d="M1 0H1V1H1Q1 .5 1 0Z" />
              </clipPath>
            </defs>
          </svg>
          <button
            className="menu-button close"
            aria-label="Close menu"
            onPointerEnter={trackEdge}
            onPointerLeave={trackEdge}
            onClick={() => toggle(false)}
          >
            <span />
            <span />
          </button>
          <div className="drawer-body">
            <div className="micro">Navigation / メニュー</div>
            <nav>
              {pages.map((page) => (
                <PageLink key={page.href} {...page} />
              ))}
            </nav>
            <div className="socials">
              <p className="micro mb-4">Socials</p>
              <Socials />
            </div>
          </div>
        </div>
        <Cursor />
      </dialog>
      <dialog
        className="shutter"
        ref={screen}
        aria-label="Changing page"
        onCancel={(e) => e.preventDefault()}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <i className="bright" />
            <i className="dark" />
          </div>
        ))}
        <p />
      </dialog>
    </Navigate.Provider>
  );
}
