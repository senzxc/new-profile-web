"use client";
import { useRef, useEffect } from "react";

export function Media({
  src,
  controls = false,
}: {
  src: string;
  controls?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (
      !node ||
      controls ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) node.play().catch(() => {});
      else node.pause();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [controls]);
  return src.endsWith(".mp4") ? (
    <video
      ref={video}
      muted={!controls}
      playsInline
      controls={controls}
      loop={!controls}
      preload="metadata"
      src={controls ? src : src + "#t=2"}
    />
  ) : (
    <img
      src={src}
      loading="lazy"
      alt={controls ? "Graphic artwork " + src.split("/").pop() : ""}
    />
  );
}
