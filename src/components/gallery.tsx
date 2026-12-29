"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Asset } from "@/data/creative";
import { Media } from "./media";

function tagTint(tag: string): string {
  const key = tag.trim().toLowerCase();
  if (key.includes("after effects") || key === "ae") return "#c49bff";
  if (key.includes("premiere") || key === "pr") return "#9890ff";
  if (key.includes("alight") || key === "am") return "#5ce6c4";
  if (key.includes("photoshop") || key === "ps") return "#6eb8ff";
  if (key.includes("lightroom") || key === "lr") return "#7fd4ff";
  if (key.includes("blender")) return "#ffb86c";
  if (key.includes("live2d")) return "#ff8ec6";
  return "#9890ff";
}

const clock = (seconds: number) =>
  [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden
      width="23"
      height="23"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

function Viewer({
  files,
  index,
  select,
  close,
}: {
  files: Asset[];
  index: number;
  select: (index: number) => void;
  close: () => void;
}) {
  const item = files[index];
  const screen = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [idle, setIdle] = useState(false);
  const timer = useRef<number>(0);

  function wake() {
    clearTimeout(timer.current);
    setIdle(false);
    timer.current = window.setTimeout(() => {
      if (player.current && !player.current.paused) setIdle(true);
    }, 2600);
  }
  function step(by: number) {
    if (files.length < 2) return;
    player.current?.pause();
    setPlaying(false);
    setTime(0);
    setDuration(0);
    setFailed(false);
    select((index + by + files.length) % files.length);
    wake();
  }
  function toggle() {
    const node = player.current;
    if (!node) return;
    if (node.paused) node.play().catch(() => setPlaying(false));
    else node.pause();
    wake();
  }
  async function full() {
    const node = screen.current?.querySelector<HTMLElement>(".theater");
    if (!node) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (node.requestFullscreen) await node.requestFullscreen();
      else
        (
          player.current as
            (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
        )?.webkitEnterFullscreen?.();
    } catch {
      setFullscreen(false);
    }
  }

  useEffect(() => {
    const node = screen.current!;
    node.showModal();
    node.querySelector<HTMLElement>(".theater")?.focus();
    const sync = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("fullscreenchange", sync);
      node.close();
    };
  }, []);

  return (
    <dialog
      ref={screen}
      data-lenis-prevent=""
      aria-label={item.title}
      className="viewer"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement && e.key.startsWith("Arrow"))
          return;
        if (e.key === " " && e.target instanceof HTMLButtonElement) return;
        switch (e.key.toLowerCase()) {
          case "arrowleft":
            step(-1);
            break;
          case "arrowright":
            step(1);
            break;
          case " ":
            toggle();
            break;
          case "f":
            void full();
            break;
          case "m":
            setMuted(!muted);
            break;
          default:
            return;
        }
        wake();
        e.preventDefault();
      }}
    >
      <div
        tabIndex={-1}
        className={"theater" + (playing && idle ? " idle" : "")}
        onPointerMove={wake}
        onFocus={wake}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <header>
          <div>
            <span className="micro">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(files.length).padStart(2, "0")}
            </span>
            <h2>{item.title}</h2>
          </div>
          <button aria-label="Close viewer" onClick={close}>
            <Icon path="M4 4l16 16M4 20L20 4" />
          </button>
        </header>
        {files.length > 1 && (
          <>
            <button
              aria-label="Previous"
              className="prev"
              onClick={() => step(-1)}
            >
              <Icon path="M15 4l-8 8 8 8" />
            </button>
            <button aria-label="Next" className="next" onClick={() => step(1)}>
              <Icon path="M9 4l8 8-8 8" />
            </button>
          </>
        )}
        {failed ? (
          <p role="alert">Couldn’t load this work. Please try again.</p>
        ) : item.video ? (
          <video
            key={item.source}
            ref={player}
            src={item.source}
            playsInline
            autoPlay
            loop
            muted={muted}
            poster={item.poster}
            onClick={(e) => {
              e.currentTarget.parentElement?.focus();
              if (playing && idle) wake();
              else toggle();
            }}
            onPlay={() => {
              setPlaying(true);
              wake();
            }}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            key={item.source}
            src={item.source}
            alt={item.title}
            onError={() => setFailed(true)}
          />
        )}
        <div className="transport">
          {item.video && !failed ? (
            <>
              <button aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
                <Icon path={playing ? "M8 4v16M16 4v16" : "M6 3v18l14-9Z"} />
              </button>
              <span>{clock(time)}</span>
              <input
                aria-label="Seek"
                type="range"
                min={0}
                max={duration || 0}
                value={time}
                step={0.05}
                onChange={(e) => {
                  if (player.current)
                    player.current.currentTime = e.target.valueAsNumber;
                  setTime(e.target.valueAsNumber);
                  wake();
                }}
              />
              <span>{clock(duration)}</span>
              <button
                aria-label={muted ? "Unmute" : "Mute"}
                onClick={() => setMuted(!muted)}
              >
                <Icon
                  path={
                    "M3 9h4l6-5v16l-6-5H3Z " +
                    (muted
                      ? "M16 9l6 6M16 15l6-6"
                      : "M16 8q4 4 0 8M19 5q6 7 0 14")
                  }
                />
              </button>
            </>
          ) : (
            <span className="caption">
              {[item.description, item.year].filter(Boolean).join(" · ")}
            </span>
          )}
          <button
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            onClick={full}
          >
            <Icon
              path={
                fullscreen
                  ? "M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"
                  : "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"
              }
            />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function GalleryGrid({ files }: { files: Asset[] }) {
  const [selected, select] = useState<number | null>(null);
  return (
    <>
      <div className="gallery">
        {files.map((item, index) => (
          <button
            key={item.source}
            onClick={() => select(index)}
            aria-label={"Open " + item.title}
          >
            <Media asset={item} />
            <span className="gallery-meta">
              <span className="gallery-info">
                <span className="gallery-title">{item.title}</span>
                {item.tags && item.tags.length > 0 && (
                  <span className="gallery-tags">
                    {item.tags.map((tag) => (
                      <i
                        key={tag}
                        className="gallery-tag"
                        style={
                          { "--tag-tint": tagTint(tag) } as CSSProperties
                        }
                      >
                        {tag}
                      </i>
                    ))}
                  </span>
                )}
              </span>
              <span className="gallery-icon" aria-hidden>
                {item.video ? "▷" : "↗"}
              </span>
            </span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <Viewer
          files={files}
          index={selected}
          select={select}
          close={() => select(null)}
        />
      )}
    </>
  );
}
