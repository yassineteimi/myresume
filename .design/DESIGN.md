# Design system: yassineteimi.github.io/myresume (v2)

Written from the built site (`index.html`, `assets/site.css`), 15 Nov 2026. This folder is not published: GitHub Pages runs Jekyll here (no `.nojekyll`), and Jekyll skips dot-folders.

## World

One face, two layers. A dark hero holds the split portrait, the body of the page is warm paper, and a dark footer closes it. Editorial and calm, with one green accent shared with the CV.

## Tokens

| Token | Light | Dark (prefers-color-scheme) | Use |
|---|---|---|---|
| `--night` | #121212 | same | hero and footer ground, matches the portrait background |
| `--night-ink` | #ECEBE6 | same | text on night |
| `--night-soft` | #C9C9C3 | same | hero bio |
| `--night-mute` | #8E918C | same | nav, labels on night (6.1:1) |
| `--night-rule` | #2A2C2A | same | footer rule |
| `--signal` | #8FC4A2 | same | accent on night, focus ring, selection |
| `--paper` | #F5F4EF | #1A1B19 | body ground |
| `--paper-sunk` | #ECEBE4 | #222421 | row hover layer |
| `--ink` | #16181A | #ECEBE6 | body text |
| `--mute` | #5F625E | #A3A69F | secondary text (5.9:1 light, 7.3:1 dark) |
| `--rule` | #DCDAD2 | #30322F | hairlines |
| `--accent` | #2E4A3B | #8FC4A2 | numbers, in-progress tags, focus on paper |

Spacing: gutter `clamp(20px, 4.4vw, 56px)`, section rhythm `clamp(72px, 9vw, 120px)`, max width 1280 px.

## Type

| Role | Face | Size |
|---|---|---|
| Hero split words | Instrument Serif 400, second word italic | clamp(40px, 5vw, 72px), lh .95 |
| Section heading | Instrument Serif 400 | clamp(32px, 3.6vw, 48px) |
| Row title | Instrument Serif 400 | 30 px (24 px under 820) |
| Card and column heading | Instrument Serif 400 | 24 to 26 px |
| Body | Geist 400/500 | 15 to 18 px, lh 1.55 to 1.6 |
| Data, dates, lanes, nav | Geist Mono 400/500 | 11 to 13 px; row numbers 24 px 500, tabular |

Fonts are self-hosted woff2 subsets (Basic Latin, Latin-1, curly quotes, arrows) in `assets/fonts/`, OFL licences beside them. No Google Fonts requests.

## Components

- **Split face.** `<img>` portrait (no-JS fallback) with a canvas on top. Left half redrawn as Sobel line art over a halftone field and a 32 px grid in `--signal`; a 2 px split line with ticks. Three mono labels with leader lines on desktop; a three-column strip under the face below 820 px.
- **Ruled rows.** Number, title (serif) and one-line description, lane tag (mono), and either one number in `--accent` or a link word with an arrow. The whole row is the link (stretched `::after`); a secondary link such as "Watch the video" sits above it at z-index 2.
- **Client grid.** Hairline grid (1 px gaps over `--rule`), serif heading, short paragraph, mono meta line pinned to the bottom. Three columns, two at 1100 px, one at 820 px.
- **Run-in labels.** Mono words that open a line ("Underneath.", "On top.", "Also", "now", "next"). No kickers above headings.
- **Copy email.** Ink button, scale .97 on press, "Copied" state on `--signal` for 2 s, `aria-live` status, visible mailto link beside it.

## Motion

- One-time hero entrance: canvas wipe outward from the split line, 700 ms ease-out cubic, starting 150 ms after the portrait loads; side text and bio rise 8 px over 400 ms (staggered 60 ms); labels slide in from 750 ms. CSS keyframes, so content is visible when animations are off.
- Hover: row background layer fades in (opacity) and the title moves 4 px (transform), 160 ms `cubic-bezier(.23,1,.32,1)`. Press: button scale .97, 120 ms.
- Transform and opacity only. `prefers-reduced-motion` turns all of it off and draws the finished portrait. `?static` does the same, for review captures.

## Rules kept

No icons, no shadows, no cards with depth, no gradients beyond the portrait's own edge fade, no side stripes, no kickers. Mono only for numbers, dates, tags and code-like metadata.
