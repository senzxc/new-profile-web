# Deva Eka Satrio · Senza Serizawa

Install with `npm ci` and run `npm run dev`. Open [localhost:3000](http://localhost:3000).
Use `npm run typecheck` and `npm run build` to verify the site, then `npm start` to serve the build.
With the server running and Chrome installed, run `npm test` for the browser checks. Set `BASE_URL` to test a different local port.

## Content

- Edit descriptions, images, screenshots and repository URLs in [src/data/projects.ts](src/data/projects.ts). Set each project's `github` to its full repository URL to activate the link.
- Replace [public/ford-academy.svg](public/ford-academy.svg) by setting the Ford entry's `image` to the new public path. Add screenshot paths to its `screenshots` array.
- Replace [public/portrait.png](public/portrait.png) with a square cutout on a transparent background. For a similar composition, keep the top of the hair near the upper edge and the eyes around 30% down. Apply any redaction to the source image before putting it in `public`.
- Update gallery paths in [src/data/creative.ts](src/data/creative.ts) and contact links in [src/data/socials.ts](src/data/socials.ts).

## Temporary portrait

Generated with built-in Imagegen. This is a fictional model. The original generation prompt follows.

> Transparent PNG photographic cutout for a designer portfolio, square composition. A single stylish fictional young adult Indonesian male from the mid chest up. Edgy high-end Japanese streetwear fashion editorial photograph. Strong clean-shaven jaw, full tousled windswept messy wavy black hair with very detailed individual flyaway strands over his brow, one silver small hoop earring. He is standing centered in a thick black oversized technical glossy nylon jacket with tall angular folded standing collar, black t-shirt and a fine silver chain. Shoulders turned slightly to our left, face almost forward turned subtly to our left, chin slightly lowered, cool calm stoic expression. Both eyes completely hidden behind a solid jet BLACK horizontal strip of rough torn black gaffer tape with irregular ends, graphic collage censor bar over eyes from temple to temple. No text or symbols. Very high contrast cinematic black and white photograph, detailed luminous silver skin, inky shadows, strong cobalt blue rim lighting tracing left hair and jacket edge, vivid ultraviolet rim light on right shoulder and hair. Subtle analogue grain. Intimate tight bust portrait, whole top of hair visible with little margin, head occupies 46% of image width, broad shoulders, jacket reaching bottom edge, no hands. Isolated silhouette on fully transparent background. No scenery, no halo, no border, no typography, no logos.
