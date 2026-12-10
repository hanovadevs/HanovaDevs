# Image sources

`assets/source/` holds editable/original images outside the public web root. Published WebP/SVG/JPEG assets live in `public/`; their URLs stay unchanged when source masters are reorganized.

Run image preparation scripts from the repository root, for example:

```sh
node scripts/assets/prepare-hero-assets.mjs
node scripts/assets/prepare-stepsy-assets.mjs
node scripts/assets/prepare-hira-portrait.mjs
npm run optimize:images
```

The program generator requires the original local artwork in `assets/source/designs/program/`. That directory stays ignored, as the original `designs/` directory was. Published program images remain tracked, so a fresh clone can build without these optional masters.

Folders are grouped by brand, hero, people, products, projects, social and design originals. Historical unused originals are retained separately from published assets; do not reference them from pages. Avoid deleting a source master merely because its filename does not appear in JSX: preparation scripts may consume it.

The October 31 cleanup moved deleted code, obsolete generated assets and old build/test output into a recoverable backup outside this repository. Keep that backup private and do not deploy it.

## HIWA workshop image

Generated with the built-in image tool as a conceptual workshop illustration, not a photograph of an actual HIWA class. The public WebP sizes are 480, 800 and 1120 pixels wide.

> Use case: photorealistic-natural. Asset type: vertical 4:5 website hero photograph for Pakistan’s Hanova Industry & Workforce Academy, replacing a mock field guide card. Generate a candid editorial image in a contemporary professional training room in Pakistan. Three adult Pakistani colleagues, a woman in a muted sage shalwar kameez with dupatta seated with her laptop, a man in a light blue shirt beside her, a female facilitator in a navy tailored jacket standing and leaning slightly to point to something on their shared laptop, all naturally focused on a practical work exercise, no one looking at camera. Medium-wide eye-level shot, visible faces and laptop in central safe area for crops; soft natural side daylight, warm wooden table, restrained sage/teal and cream palette. A little quiet space at top-left above the people, for a brand label we will add in HTML. Photorealistic, natural facial and hand anatomy, no text, logos, watermarks, or visible screen writing; no staged stock-photo grins. No graphic container, borders, overlays, badges, or website UI.
