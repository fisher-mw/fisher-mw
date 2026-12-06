# Portfolio Revamp — Design Spec

Date: 2026-12-06 · Domain: fishermw.com (Netlify, production branch `reactBuild`)

## Decisions already made

- PRs merge into `reactBuild` (the branch Netlify deploys today). Hosting is not touched beyond `netlify.toml`.
- Stack: plain HTML/CSS/JS, no build step. Netlify publishes the `site/` folder.
- Assets: the local folder as it stands now. The 17 deleted personal photos stay deleted.
- Contact form keeps the existing Formspree endpoint `https://formspree.io/f/mjgejrlk` with fields `name`, `email`, `message`.

## Subject, audience, job

- **Subject:** Fisher Munson-Warnken, UBC CS + Statistics student and software engineer working on digital identity in fraud and cybersecurity, focused on how AI agents are identified, plus scaling agentic commerce (people using agents to buy things).
- **Audience:** recruiters and engineers at identity, fraud and payments companies; research collaborators.
- **Primary job:** in under 30 seconds, say what Fisher works on, show proof (work and projects), and offer one way to get in touch.

## Concept

A 1940s typed identification card. The hero is an ID card: the pencil-sketch self-portrait as the photo, with typed fields for name, occupation, location and interests. The rest of the page is typed paper, borrowing the jrhu.me structure: a short nav, one bio paragraph with footnote markers, short labeled facts, then link lists. Greyscale only. The card is the one bold element; everything else stays quiet.

## Tokens

### Color (neutral greys only, no hue)

| Name | Light ("paper") | Dark ("carbon") | Role |
|---|---|---|---|
| `--paper` | `#ECECEC` | `#1F1F1F` | page background |
| `--card` | `#F6F6F6` | `#2A2A2A` | ID card stock |
| `--ink` | `#1C1C1C` | `#DCDCDC` | body text |
| `--carbon` | `#4D4D4D` | `#A8A8A8` | secondary text, labels |
| `--graphite` | `#8A8A8A` | `#6E6E6E` | rules, footnote markers |
| `--rule` | `#C8C8C8` | `#3A3A3A` | hairlines, card border |

Contrast floor: `--ink` and `--carbon` on `--paper` must meet WCAG AA (4.5:1). `--graphite` is never used for text under 18px.

Images: `filter: grayscale(1) contrast(1.05)` everywhere.

Paper grain: one fixed full-viewport overlay, an inline SVG `feTurbulence` noise, `opacity: .06` (light) or `.04` (dark), `pointer-events: none`.

### Type

- One family: **Courier Prime** (Google Fonts, 400, 400 italic, 700), fallback `"Courier New", Courier, monospace`.
- Scale (major third, root 17px): `--step--1: .8rem`, `--step-0: 1rem`, `--step-1: 1.25rem`, `--step-2: 1.563rem`, `--step-3: 1.953rem`.
- Body line-height 1.6. Measure at most 64ch.
- Labels use sentence case and `--carbon`, never uppercase. Italic for emphasis inside prose, as on jrhu.me.
- Links: `--ink` with a 1px underline offset 3px. On hover the underline thickens to 2px. No arrows appended.

### Layout

Single column, left-aligned, `max-width: 40rem`, `margin-inline: auto`, padding `clamp(1.25rem, 5vw, 3rem)`.

```
 Fisher Munson-Warnken            Work  Projects  Contact   [sun]

 ┌────────────────────────────────────────────────┐
 │ ┌────────┐  Identification                     │
 │ │ sketch │  Name        Fisher Munson-Warnken  │
 │ │        │  Occupation  Software engineer      │
 │ └────────┘  Currently   Vancouver, BC          │
 │             Interests   Agent identity,        │
 │                         agentic commerce       │
 └────────────────────────────────────────────────┘

 Bio paragraph with typed footnote markers¹ ²

 Work        GeoComply, Software Engineer    Sept 2026 – Jan 2027
             ...
 Projects    Release                          2026
             (row expands to show greyscale figure + link)
 Courses     CPSC 330 Applied Machine Learning ...
 Notes       ¹ ...  ² ...
 Contact     typed form (name, email, message, Send message)

 © 2026 Fisher Munson-Warnken   GitHub  LinkedIn  Résumé
```

Labeled sections are a two-column grid on screens ≥ 640px (label column `10ch`, value column `1fr`) and stack on narrower screens.

### Motion

1. **Cursor (the modern hint):** a 6px ink square, the typewriter caret, follows the pointer with easing (lerp factor 0.2 per frame). Over links and buttons it becomes a 28px outlined ring. The system cursor stays visible, so this is an accent rather than a replacement. Active only when `(hover: hover) and (pointer: fine)` and not `prefers-reduced-motion: reduce`.
2. **One load moment:** the card's Name field types itself out once, at 45ms per character. With reduced motion it renders immediately.
3. **Responsive motion:** project rows open with `<details>`. The figure fades in over 180ms.

Nothing else animates.

### Copy rules

- Plain verbs, sentence case, no filler.
- Buttons say what happens: "Send message" → status "Message sent." Errors say what happened and what to do: "Message didn't send. Check your connection and try again, or email fishermunsonwarnken@gmail.com."
- No ALL-CAPS labels, no `A · B · C` metadata strings, no `→` on links.

## Content

Source of truth: `site/assets/personal/resume.pdf` (formerly `Resume_Software Eng.pdf`) and the live site's data on `reactBuild`.

- **Bio (draft, Fisher to edit in PR 3):** "I work on identity: how a system knows who, or what, it is dealing with. Right now that means AI agents. When software acts for a person, fraud and security teams need a way to tell a sanctioned agent from an impersonator.¹ I'm also interested in agentic commerce, and in what it would take for people to trust agents to buy things for them at scale.² I study computer science and statistics at UBC."
  - ¹ "At GeoComply I build the deployment pipeline behind location and fraud checks."
  - ² "My work on explainable credit-risk models (eXAI) came from the same question: why should anyone trust an automated decision?"
- **Work:** GeoComply (Software Engineer, Sept 2026 – Jan 2027); UBC ThunderBikes (Development Coordinator, Sept 2026 – present); Across Indonesian Seas (Data Consultant, June – Sept 2026); UBC Mathematics (Research Assistant, May – Sept 2026); The Spot on the Dock (Line Cook, Summer 2024 & 2025); REI Co-op (Customer Service Representative, May 2023 – Aug 2024); Feldman's Bagels (Line Cook, Dec 2022 – May 2023). The last three are on the site but not the résumé, by design.
- **Projects:** Release, eXAI, Crash Tested, Anderson-Darling, Cribs, Minecraft Newsletter Model. Links are copied verbatim from `reactBuild:portfolio-react/src/data/projects.js`.
- **Courses:** the 9 courses with links from `reactBuild:portfolio-react/src/data/work.js`.
- **Links:** github.com/fisher-mw, linkedin.com/in/fishermw, mailto:fishermunsonwarnken@gmail.com, résumé.

## Asset map (every file in the local folder)

| Asset | Use |
|---|---|
| `personal/Screenshot 2026-06-09 at 9.08.19 PM.JPEG` | renamed `personal/portrait-sketch.jpeg` (filename has a non-breaking space); ID card photo |
| `personal/Resume_Software Eng.pdf` | renamed `personal/resume.pdf`; nav, footer |
| `projects/hnkmo1v014uclowljys2.avif` + `UX_UI_Main.png` | Cribs figure (avif) and its full-size link (png) |
| `projects/pe75somghtdbqijbjvyy.avif` + `business_vulnerability.png` | Crash Tested figure and full-size link |
| `projects/jns2wuqc0pmmassmgtef.avif` + `normality.png` | Anderson-Darling figure and full-size link |
| `projects/rzuqr92potztwat8tioz.avif` + `.jpg` | Minecraft figure: `<picture>` with avif source and jpg fallback |
| `projects/choose_k_img.svg` | Minecraft second figure (choosing k) |
| `projects/archive.zip` | zip of the four avifs above; offered as "Download project figures (zip)" under Projects |
| `website/favicon-96x96.png` | favicon, apple-touch-icon |
| `website/night-mode.png`, `light-mode.png` | theme toggle icons (shown in light and dark mode respectively) |
| `website/UI_Elements_101-128.webp` | sun icon, webp `<source>` for `light-mode.png` |

Release and eXAI have no figure in the local folder; they are text-only rows.

## Quality floor

Lighthouse on `site/`: performance ≥ 0.9, accessibility ≥ 0.9 (errors); best practices, SEO ≥ 0.9 (warnings). Visible keyboard focus (2px `--ink` outline, offset 3px). Works at 320px wide. Respects reduced motion.
