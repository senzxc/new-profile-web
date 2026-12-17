# Deva Eka Satrio · Senza Serizawa

Install with `npm ci` and run `npm run dev`. Open [localhost:3000](http://localhost:3000).
Use `npm run typecheck` and `npm run build` to verify the site, then `npm start` to serve the build.
With the server running and Chrome installed, run `npm test` for the browser checks. Set `BASE_URL` to test a different local port.

## Content

- Edit descriptions, images, screenshots and repository URLs in [src/data/projects.ts](src/data/projects.ts). Set each project's `github` to its full repository URL to activate the link.
- Replace [public/ford-academy.svg](public/ford-academy.svg) by setting the Ford entry's `image` to the new public path. Add screenshot paths to its `screenshots` array.
- Replace [public/portrait.png](public/portrait.png) with a square cutout on a transparent background. For a similar composition, keep the top of the hair near the upper edge and the eyes around 30% down. Apply any redaction to the source image before putting it in `public`.
- Edit contact links in [src/data/socials.ts](src/data/socials.ts).

## Creative gallery

Add work to `public/assets/creative/gfx`, `amv` or `live2d`. Use PNG, JPEG, AVIF, WebP or MP4. Only include media intended for public access. The dev server watches these directories. Run `npm run media` for a manual refresh. Production builds regenerate the index before compiling.

[scripts/media.mjs](scripts/media.mjs) uses Sharp and the bundled FFmpeg binary to generate WebP thumbnails, posters and short silent loops. To use another FFmpeg executable, set `FFMPEG_PATH`. Generated files in `public/assets/generated` and the index in `src/data/media.generated.json` are rebuildable. Include the original assets in the build environment. Check for "Skipped" warnings if media is missing.

Optional metadata lives beside each asset. For example, `amv/let it go.json` configures `amv/let it go.mp4`.

```json
{
  "title": "Let It Go",
  "posterTime": 18,
  "previewStart": 16.5,
  "previewDuration": 3.5,
  "featured": true,
  "visible": true,
  "order": 1
}
```

Times are in seconds. Set `featured` to false to exclude a work from random covers. Set `visible` to false to hide it from the gallery. These settings do not prevent direct access to a public file. GFX descriptions can include `description`, `year` and `software`.

The viewer supports Space (play/pause), M (mute), F (fullscreen), arrow keys (previous/next), and Escape (exit). Original videos are loaded on selection only.

## Temporary portrait

Generated with built-in Imagegen. This is a fictional model. The original generation prompt follows.

> Transparent PNG photographic cutout for a designer portfolio, square composition. A single stylish fictional young adult Indonesian male from the mid chest up. Edgy high-end Japanese streetwear fashion editorial photograph. Strong clean-shaven jaw, full tousled windswept messy wavy black hair with very detailed individual flyaway strands over his brow, one silver small hoop earring. He is standing centered in a thick black oversized technical glossy nylon jacket with tall angular folded standing collar, black t-shirt and a fine silver chain. Shoulders turned slightly to our left, face almost forward turned subtly to our left, chin slightly lowered, cool calm stoic expression. Both eyes completely hidden behind a solid jet BLACK horizontal strip of rough torn black gaffer tape with irregular ends, graphic collage censor bar over eyes from temple to temple. No text or symbols. Very high contrast cinematic black and white photograph, detailed luminous silver skin, inky shadows, strong cobalt blue rim lighting tracing left hair and jacket edge, vivid ultraviolet rim light on right shoulder and hair. Subtle analogue grain. Intimate tight bust portrait, whole top of hair visible with little margin, head occupies 46% of image width, broad shoulders, jacket reaching bottom edge, no hands. Isolated silhouette on fully transparent background. No scenery, no halo, no border, no typography, no logos.
