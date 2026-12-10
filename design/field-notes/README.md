# Field Notes: design handoff

The visual direction for prazwal.xyz, exported from the Claude Design canvas.

Open the live canvas: https://claude.ai/artifact/NoKTQi1BEWj4mok82wGxRD

## What's in here

| Path | What it is |
| --- | --- |
| `canvas.json` | Canvas index: artboard sizes and layout |
| `artboards/Main.dc.html` | Homepage: header, hero with Fig. 0, upstream strip, 01 Selected work, 05 About, 07 Contact |
| `artboards/Identity.dc.html` | Identity sheet: colour, type, graphic language |
| `artboards/plates/*.dc.html` | Project plates, 1200 × 630, for project headers and OG images |
| `assets/portrait.webp` | Your speaker cutout, resized. Same image as `public/prazwal-speaker-cutout.png` |
| `tokens.css` | Token additions and changes for `app/globals.css` and `tailwind.config.ts` |

The `.dc.html` files are design source. They need the canvas runtime (`support.js`), so they won't render on their own in a browser. Read them for markup, inline styles, SVG geometry and copy, then rebuild them as React components. In `Main.dc.html`, `/_blob/ad16daff540d7d6000ba9a20cfb8682a` is `/prazwal-speaker-cutout.png`.

## Where each piece goes

| Design | Repo |
| --- | --- |
| New tokens and sharper radii | `app/globals.css` and `tailwind.config.ts`, see `tokens.css` |
| Instrument Serif | `app/layout.tsx`, `next/font/google`, weight 400, normal + italic |
| Hero: text column + Fig. 0 SVG | `components/sections/hero.tsx`. Replaces `SpeakerPortrait` and `HeroBackground` (smoke field, glow) |
| Upstream strip, static | `components/sections/upstream-marquee.tsx`. Same `contributions` + `additionalContributions` data |
| Project rows + per-project figure | `components/sections/featured-projects.tsx`. Add a `figure` component per project, keyed by `name` |
| Field photo in About | `components/sections/about.tsx`. Takes the portrait moved out of the hero |
| Section labels, headings | `components/ui/section-heading.tsx`. Title moves to `font-serif`, weight 400 |
| Plates | `app/opengraph-image.tsx` or per-project images. Same 1200 × 630 size |

## Rules the design depends on

- Signal blue (`--accent`) is the system. Amber (`--adversary`) is only for what the system defends against.
- Every graphic gets a numbered caption (`Fig. 1.1 · …`) in Space Mono.
- The hero's amber dashes drift slowly. Turn that off under `prefers-reduced-motion`, as the artboard does.
- Not designed yet: 02 Open Source, 03 Experience, 04 Skills, 06 Blog. Give them the same section labels and ruled rows.

## Check before you ship

- Assay test count: `content/projects.ts` says 193, `content/achievements.ts` says 201.
- The LiqX figure is marked illustrative. Its repo wasn't available, so check it against the code.
