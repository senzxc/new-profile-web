import { createHash } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import {
  mkdir,
  readdir,
  readFile,
  writeFile,
  rename,
  stat,
} from "node:fs/promises";
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import path from "node:path";
import installer from "@ffmpeg-installer/ffmpeg";
import sharp from "sharp";
import chokidar from "chokidar";

const root = "public/assets/creative";
const random = "public/assets/random";
const output = "public/assets/generated";
const manifest = "src/data/media.generated.json";
const ffmpeg = process.env.FFMPEG_PATH || installer.path;
const run = promisify(execFile);
const options = { windowsHide: true, timeout: 90000 };
const groups = ["gfx", "amv", "live2d", "random"];

async function videoPreview(input, poster, preview, meta) {
  const info = await run(ffmpeg, ["-hide_banner", "-i", input], options).catch(
    (e) => e,
  );
  const duration = info.stderr?.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!duration) throw new Error("Could not read video duration");
  const seconds = +duration[1] * 3600 + +duration[2] * 60 + +duration[3];
  const start = Math.max(
    0,
    Math.min(meta.previewStart ?? seconds * 0.25, seconds - 0.2),
  );
  const length = Math.max(0.25, Math.min(6, meta.previewDuration ?? 3.5));
  const convert = (time, args, out) =>
    run(
      ffmpeg,
      [
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-ss",
        String(time),
        "-i",
        input,
        "-an",
        "-vf",
        ...args,
        out,
      ],
      options,
    );
  await convert(
    meta.posterTime ?? start,
    [
      "scale=900:900:force_original_aspect_ratio=decrease",
      "-vframes",
      "1",
      "-quality",
      "82",
    ],
    poster,
  );
  for (const size of [540, 400]) {
    await convert(
      start,
      [
        "fps=16,scale=" +
          size +
          ":" +
          size +
          ":force_original_aspect_ratio=decrease",
        "-t",
        String(length),
        "-quality",
        "64",
        "-loop",
        "0",
      ],
      preview,
    );
    const { size: bytes } = await stat(preview);
    if (bytes < 2_000_000) break;
  }
  if (seconds > 1 && !(await sharp(preview).metadata()).pages)
    throw new Error("Preview has no animation");
}

async function scan() {
  await mkdir(output, { recursive: true });
  const cache = JSON.parse(await readFile(manifest, "utf8").catch(() => "{}"));
  const result = {};
  let cached = 0,
    created = 0;
  for (const group of groups) {
    const dir = group === "random" ? random : path.join(root, group);
    await mkdir(dir, { recursive: true });
    const files = await readdir(dir, { recursive: true, withFileTypes: true });
    const list = (result[group] = []);
    for (const entry of files
      .filter((f) => f.isFile())
      .sort((a, b) => a.name.localeCompare(b.name))) {
      const input = path.join(entry.parentPath, entry.name);
      const relative = path.relative("public", input).split(path.sep);
      if (relative.some((s) => s.startsWith(".") || s.startsWith("_")))
        continue;
      const video = /\.mp4$/i.test(input);
      if (video && group === "random") continue;
      if (!video && !/\.(png|webp|jpe?g|avif)$/i.test(input)) continue;
      const source = "/" + relative.map(encodeURIComponent).join("/");
      const stem = path.basename(input, path.extname(input));
      try {
        const sidecar = path.join(entry.parentPath, stem + ".json");
        const meta = existsSync(sidecar)
          ? JSON.parse(await readFile(sidecar, "utf8"))
          : {};
        if (meta.visible === false) continue;
        const hash = createHash("sha256").update(
          "preview-v1" +
            source +
            JSON.stringify([
              meta.previewStart,
              meta.previewDuration,
              meta.posterTime,
            ]),
        );
        for await (const chunk of createReadStream(input)) hash.update(chunk);
        const id = hash.digest("hex").slice(0, 16);
        const poster = "/assets/generated/" + id + ".webp";
        const preview = video ? poster.replace(".webp", "-loop.webp") : poster;
        const old = cache[group]?.find((item) => item.poster === poster);
        if (
          old &&
          existsSync("public" + preview) &&
          existsSync("public" + poster)
        )
          cached++;
        else {
          if (video)
            await videoPreview(
              input,
              "public" + poster,
              "public" + preview,
              meta,
            );
          else
            await sharp(input)
              .rotate()
              .resize({
                width: group === "random" ? 540 : 1000,
                height: group === "random" ? 540 : 1200,
                fit: "inside",
                withoutEnlargement: true,
              })
              .webp({ quality: 86 })
              .toFile("public" + poster);
          console.log("Generated", entry.name);
          created++;
        }
        const { width, height } = await sharp("public" + poster).metadata();
        list.push({
          source,
          video,
          poster,
          preview,
          width,
          height,
          title:
            meta.title ??
            stem
              .replace(/[-_]+/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()),
          order: meta.order ?? 999,
          featured: meta.featured !== false,
          description: meta.description ?? "",
          year: meta.year ?? "",
          software: meta.software ?? "",
        });
      } catch (error) {
        console.warn("Skipped", input, error.message);
      }
    }
    list.sort((a, b) => a.order - b.order);
  }
  if (JSON.stringify(result) !== JSON.stringify(cache)) {
    const tmp = manifest + "." + process.pid + ".tmp";
    await writeFile(tmp, JSON.stringify(result, null, 2) + "\n");
    await rename(tmp, manifest);
  }
  console.log("Portfolio assets:", created, "generated,", cached, "cached");
}

await scan();
if (process.argv.includes("--dev")) {
  let queue = Promise.resolve(),
    timer;
  const watcher = chokidar.watch([root, random], {
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 700 },
  });
  watcher.on("all", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      queue = queue.then(scan).catch(console.error);
    }, 250);
  });
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [next, "dev", ...process.argv.slice(3)],
    { stdio: "inherit" },
  );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, () => server.kill(signal));
  server.on("exit", async (code) => {
    await watcher.close();
    process.exitCode = code ?? 0;
  });
}
