"use client";
import { useState, useEffect, useRef } from "react";
import { collections, type Asset } from "@/data/creative";
import { PageLink } from "./navigation";

// Choose once after hydration. Keep a slot-based history so returning to a page
// can show a different work without changing layout on each render.
export function useSelection(scope: string) {
  const [groups, setGroups] = useState<Asset[][]>([[], [], []]);
  useEffect(() => {
    // Avoid committing a second selection during Strict Mode's setup check.
    let disposed = false;
    queueMicrotask(() => {
      if (disposed) return;
      setGroups(
        collections.map(({ slug, files }) => {
          const pool = files.filter((f) => f.featured);
          const key = scope + "-" + slug;
          let last: string[] = [];
          try {
            last = JSON.parse(sessionStorage.getItem(key) || "[]");
          } catch {}
          const chosen: Asset[] = [];
          while (pool.length) {
            const options = pool.filter(
              (f) => f.source !== last?.[chosen.length],
            );
            const picks = options.length ? options : pool;
            const item = picks[Math.floor(Math.random() * picks.length)];
            chosen.push(item);
            pool.splice(pool.indexOf(item), 1);
          }
          try {
            sessionStorage.setItem(
              key,
              JSON.stringify(chosen.map((f) => f.source)),
            );
          } catch {}
          return chosen;
        }),
      );
    });
    return () => {
      disposed = true;
    };
  }, [scope]);
  return groups;
}

export function Media({ asset }: { asset?: Asset }) {
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const node = image.current;
    if (!node || !asset?.video) return;
    const { poster, preview } = asset;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let nearby = false;
    const update = () => {
      const src =
        nearby && !motion.matches && !document.hidden ? preview : poster;
      if (node.getAttribute("src") !== src) node.src = src;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        nearby = entry.isIntersecting;
        update();
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [asset]);
  if (!asset) return null;
  return (
    <img
      ref={image}
      width={asset.width}
      height={asset.height}
      src={asset.poster}
      loading="lazy"
      alt=""
      onError={(e) => {
        if (e.currentTarget.getAttribute("src") !== asset.poster)
          e.currentTarget.src = asset.poster;
      }}
    />
  );
}

export function CreativeLinks() {
  const groups = useSelection("covers");
  return (
    <div className="creative">
      {collections.map(({ slug, title }, i) => (
        <PageLink key={slug} label={title} href={"/creative/" + slug}>
          <Media asset={groups[i][0]} />
        </PageLink>
      ))}
    </div>
  );
}
