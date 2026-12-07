# Portfolio Revamp — Design Spec (v2: blue gradient)

Date: 2026-12-06 · revised same day · Domain: fishermw.com (Netlify, production branch `reactBuild`)

v1 (greyscale 1940s typewriter) shipped in PRs #4–#7 and is replaced by this spec, starting with PR #8.

## Decisions already made

- PRs merge into `reactBuild` until the last PR makes `main` the live branch again.
- Each substantial change is its own PR. Fisher checks each PR on its Netlify deploy preview; there is no test suite.
- Design follows jrhu.me's structure and mood: one blue gradient, white text, one yellow highlight.
- Pictures are shown in full colour.
- Media area: a folder plus a list file Fisher edits (no upload UI).
- Blog posts ("Notes"): Markdown files, turned into pages by a small static-site build (added in the Notes PR, not before).
- Recent reads and albums: a hand-picked list (no live API).
- Contact form keeps Formspree `https://formspree.io/f/mjgejrlk` with fields `name`, `email`, `message`.
- Work list keeps all seven roles, including line cook and REI.

## Subject, audience, job

- **Subject:** Fisher Munson-Warnken, UBC CS + Statistics student and software engineer working on digital identity in fraud and cybersecurity, focused on how AI agents are identified, plus scaling agentic commerce.
- **Audience:** recruiters and engineers at identity, fraud and payments companies; people who'd read his notes on books and music.
- **Job:** say what Fisher works on and thinks about; show work; show what he's reading and listening to; let people write to him.

## Concept

A clear evening sky: the page is a navy-to-periwinkle gradient, with writing set in white like a calm reading page. It's a blend of software engineering and philosophy: a literary serif for anything written, and a small monospace for labels, nav and dates. Yellow appears in exactly one place per page: wherever you are (the active nav item, or the name on the home page).

## Tokens

### Color

| Name | Value | Role |
|---|---|---|
| `--sky-top` | `#0A2552` | gradient top |
| `--sky-bottom` | `#43628F` | gradient bottom |
| `--text` | `#FFFFFF` | body text |
| `--muted` | `rgb(255 255 255 / .8)` | labels, nav, dates |
| `--rule` | `rgb(255 255 255 / .18)` | dividers |
| `--highlight` | `#F7E733` | the single yellow highlight |

The gradient is fixed to the viewport (`background-attachment: fixed`) so long pages don't stretch it. A faint noise layer (opacity .05) sits on top to prevent colour banding.

### Type

- **Writing:** Newsreader (Google Fonts, 400, 400 italic, 500), fallback `Georgia, serif`. Body 1.125rem, line-height 1.55, measure ≤ 34rem.
- **Labels, nav, dates, code:** IBM Plex Mono (400, 500), 0.8rem, `--muted`, sentence case.
- Italics in prose for emphasis and for linked topics, as on jrhu.me. Footnote markers are superscript numbers.
- Links in prose: white, 1px underline at 40% opacity, full opacity on hover. Nav links: `--muted`, white on hover, `--highlight` when current (`aria-current="page"`).

### Layout

Desktop (≥ 900px): three columns. The name sits on the left, the reading column (34rem) in the middle, and nav plus links on the right. The content starts at `28vh` from the top, leaving open sky above it.

```
 [name]           [content column, 34rem]              Work Notes Life   GitHub
                                                                          LinkedIn
                   bio paragraphs with footnotes¹                         Email
                   ─────────────────────                                  Résumé
                   Currently    …
                   Working on   …
                   ─────────────────────
                   Recently read / listened (later PR)
```

Below 900px: name and nav share a top row, links wrap under it, and the content follows. No top offset on phones beyond normal padding.

Images: full colour, 6px radius, a soft shadow (`0 8px 24px rgb(0 0 0 / .25)`) so they sit on the sky.

### Pages

| Page | URL | Content | PR |
|---|---|---|---|
| Home | `/` | bio, footnotes, facts, recent reads and albums (later), portrait sketch | #8 (reads/albums later) |
| Work | `/work` | projects with full-colour media; side index of project names; roles; courses | #8 |
| Notes | `/notes` | list of posts about media; each post its own page | Notes PR |
| Life | `/life` | media gallery from the media list file | Media PR |

Shared header and footer are duplicated per page until the Notes PR adds the build step, which templates them.

### Motion

Nothing animates on load. The only motion is the cursor accent (Cursor PR) and hover-state transitions on links (150ms).

## Content

As in v1: bio draft with two footnotes, seven work roles, six projects with links from the old React data, nine courses. The ID card is gone; its facts become a jrhu-style facts list on Home:

- Currently: Software engineer at GeoComply, Vancouver
- Studying: Computer science and statistics, UBC
- Interests: Agent identity, Fraud and security, Agentic commerce

## Assets

All project pictures are used on Work, in full colour (avif with png/svg/jpg fallbacks, as in PR #8). The portrait sketch appears on Home. `archive.zip` is linked from Work. The moon/sun icons (`night-mode.png`, `light-mode.png`, `UI_Elements_101-128.webp`) are no longer used, because a single gradient has no theme toggle; they stay in the repo unless Fisher says to delete them.

## Quality floor

Lighthouse performance ≥ 0.9, accessibility ≥ 0.9. Contrast at the lightest point of the gradient: white on `#43628F` ≈ 6.5:1, `--muted` ≈ 4.6:1. Visible focus ring (2px `--highlight`). Works at 320px. Respects reduced motion.
