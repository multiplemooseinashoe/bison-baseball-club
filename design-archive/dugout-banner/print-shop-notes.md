# Bison dugout banner: print shop notes

> **Current version: SLATE (15 Dec 2026).** The files to print are in `slate/`. They are named `bison-dugout-banner-slate-...`. The cream files in the main folder are the earlier draft and are kept for reference only.

## Files

| Version | Print file (send this) | With bleed | Full-res image | Preview |
|---|---|---|---|---|
| A, main (wide header, 4 sponsors across) | `slate/bison-dugout-banner-slate-A-main-72x36in-print.pdf` | `...-slate-A-main-73x37in-with-0.5in-bleed.pdf` | `...-slate-A-main-10800x5400-150ppi.png` | `...-slate-A-main-preview-1800x900.png` |
| B, alternate (bison column left, 2x2 sponsors) | `slate/bison-dugout-banner-slate-B-alt-72x36in-print.pdf` | `...-slate-B-alt-73x37in-with-0.5in-bleed.pdf` | `...-slate-B-alt-10800x5400-150ppi.png` | `...-slate-B-alt-preview-1800x900.png` |

The `grommet-guides-preview` PNGs show trim, safe zone and grommet spots. They are for reference only and are not part of the print.

## Specs for the shop

- **Finished size:** 72 x 36 in (6 ft x 3 ft), landscape, 2:1.
- **PDFs:** text and rules are vector. Logos are embedded images. Fonts are embedded (Open Sans, Graduate).
- **Bleed:** the trim PDF has no bleed. The bleed PDF adds 0.5 in on every side (73 x 37 in). The background is one flat color, so the shop can extend it further if their hem needs more.
- **Safe zone:** all text and logos sit at least 2.5 in inside the trim. Nothing important is within 2 in of an edge, so hems and grommets won't cut into anything.
- **Grommets:** brass grommets 1 in in from each edge. Put them at the 4 corners, every 24 in along the top and bottom (4 per long edge), and at the midpoint of each short edge. That's 10 total. Hem all four edges. For a chain-link dugout fence, ask for 13 oz vinyl, or mesh vinyl if it's windy.
- **Colors (match the website):**
  - **Background:** charcoal slate `#1F282F`, full bleed.
  - **Type:** cream `#F5F1E8` for the club name and labels, and tan `#F4D8B3` for the small kicker and URL lines.
  - **Accents:** copper `#C86A2C` for the rules, the divider, "BASEBALL CLUB" in version B, and the kicker in version A.
  - **Logo cards:** every sponsor and supporter slot is a solid cream `#F5F1E8` card, so any logo stays readable, including dark logos and Stoney's black ribbon. Placeholders are marked with a dashed slate `#4D596F` outline inside the card.
- **Dark background printing:** large dark fields can band or look uneven on some printers. Ask for a printed proof, or at least a strip, before the full run, and check that the charcoal reads as dark blue-gray rather than flat black. Copper and cream shift the most on vinyl.
- **Hem:** the background goes all the way to the edge, so ask for a hem in the same charcoal, not a white edge.
- **No gradients, no effects.** Everything is a flat fill.

## Readability

- **Version A:** "BISON BASEBALL CLUB" capitals are about 3.2 in tall, which reads at about 30 ft or more.
- **Version B:** "BISON" capitals are about 4.9 in tall, which reads at about 50 ft. "BASEBALL CLUB" capitals are about 1.7 in.
- Sponsor and supporter labels are secondary, about 0.6 in caps.

## Logo slot sizes

| | Version A | Version B |
|---|---|---|
| Large sponsor slot (x4) | 15.25 x 9.6 in | 19.7 x 9.2 in |
| Logo area inside slot | 14.45 x 8.8 in | 18.7 x 8.2 in |
| Supporter slot (x5) | 12.2 x 5.3 in | 7.4 x 6.8 in |

The cream card fills the whole slot. Logos sit about 0.7 in inside the card edge (0.8 in in B). Logos are scaled to fit without any distortion and centered. All four large slots are the same size.

## Before you print: two resolution warnings

1. **Stoney's logo.** The file we have is only 398 x 182 px. In the sponsor slot that works out to about 28 ppi in A and 21 ppi in B, so it will look soft up close. From the stands it's fine. **Ask Stoney's for a vector file** (AI, EPS, SVG or PDF) and drop it into slot 1 before printing.
2. **Bison patch.** As requested, I used the embroidered patch art you attached. The background was removed, and nothing else changed. It prints at about 75 ppi in A and 56 ppi in B. This is fine at fence distance, but stitch texture shows up close. Note that the Brand Guidelines (01 Logo) say the patch image is for screens and social only, and say to use the flat vector `bison-logo-full-color` for print. The vector is a one-step swap if you want it.

## What to ask future sponsors for

- **Best:** a vector logo, AI, EPS, SVG or PDF, with fonts outlined.
- **Otherwise:** a PNG with a transparent background, at least **2200 px wide** for a large sponsor (about 150 ppi in the slot), or at least **1100 px wide** for a supporter.
- **Version needed:** full color, plus a one-color or dark version if they have one. Logos sit on a cream card, so the logo must read on a light background. Most logos do.
- **Not usable:** JPGs pulled from a website, screenshots, or social avatars. They print blurry.
- **Supporters without a logo:** we'll set their name in the banner's type on the cream card (Open Sans ExtraBold, charcoal).

To fill a slot, swap the placeholder in `source-art/build_banner_slate.py`, or hand the logo to whoever updates the file. The layout doesn't change.
