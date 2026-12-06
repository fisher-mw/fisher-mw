# Portfolio Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the React portfolio on fishermw.com with a minimalist, greyscale, 1940s typewriter single page, delivered as eight PRs.

**Architecture:** A static `site/` folder (`index.html`, `css/`, `js/`, `assets/`) that Netlify publishes with no build. Behavior lives in small ES modules, one per concern (theme, typing, cursor, contact).

**Tech Stack:** HTML, CSS custom properties, vanilla ES modules, Google Fonts (Courier Prime), Formspree, Netlify, Lighthouse CI.

**Spec:** `docs/superpowers/specs/2026-12-06-portfolio-revamp-design.md`

## Global Constraints

- PRs 1–7 target `reactBuild`. PR 8 makes `main` the live branch. One branch per PR, `revamp/<n>-<slug>`, cut from the base after the previous PR merges.
- No build step, no test suite. Verification = Fisher checks each PR's Netlify deploy preview against the PR's checklist. Claude checks locally with `npx http-server site` before pushing.
- Greyscale only: colors come from the spec's token table; images get `grayscale(1)`.
- One font family: Courier Prime 400/400i/700, fallback `"Courier New", Courier, monospace`.
- No uppercase labels, no `A · B · C` metadata strings, no `→` appended to links.
- Formspree endpoint `https://formspree.io/f/mjgejrlk`, fields `name`, `email`, `message`, unchanged.
- External links: `target="_blank" rel="noopener noreferrer"`.
- All motion is off under `prefers-reduced-motion: reduce`.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`; PR bodies end with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- One review of the whole branch after PR 8 (fresh reviewer).

## Review Focus (each goes in the owning PR's preview checklist)

1. Old résumé links `/personal/Resume.pdf` redirect (301) to `/assets/personal/resume.pdf`. PR 1.
2. Contact form network failure shows the error and mailto fallback, keeps the typed message. PR 5.
3. Touch devices and reduced motion: no custom cursor, no typing animation. PRs 3 and 6.
4. Renamed files (screenshot, résumé) load; no broken image or link anywhere. PRs 1 and 4.
5. Theme follows the OS on first visit, persists after toggling, no wrong-theme flash. PR 2.

---

### PR 1: Deprecate the old site

No holding page. After this merges, fishermw.com serves `site/`, which has no `index.html` until PR 2, so the live site 404s in between. Merge PRs 1 and 2 together, or back to back, to avoid that gap.

- [ ] Move local work onto the base: `git stash push -u`, `git switch -c revamp/1-deprecate origin/reactBuild`, `git stash pop`. `git status` shows the 17 photo deletions and 2 new files.
- [ ] Delete `portfolio-react/`, `index.html`, `css/`, `js/`, `.github/workflows/deploy.yml` (stale GitHub Pages deploy).
- [ ] `git mv assets site/assets`, with renames `personal/Screenshot 2026-06-09 at 9.08.19 PM.JPEG` → `personal/portrait-sketch.jpeg` and `personal/Resume_Software Eng.pdf` → `personal/resume.pdf`. The photo deletions are committed.
- [ ] `netlify.toml`: `[build] publish = "site"`, remove `base` and `command`, keep the `[[headers]]` block. `site/_redirects`: `/personal/Resume.pdf  /assets/personal/resume.pdf  301`.
- [ ] `lighthouserc.js`: `staticDistDir: './site'`. `lighthouse.yml`: branches `[reactBuild]`. `README.md`: drop the React references.
- [ ] Commit, push, open PR "Deprecate React portfolio; serve static site/ folder".
- [ ] Preview checklist: the deploy succeeds with no build step; `/assets/personal/resume.pdf` opens; `/personal/Resume.pdf` redirects to it.

### PR 2: Foundation: tokens, type, page frame, theme

Files: `site/index.html`, `site/css/tokens.css`, `site/css/base.css`, `site/js/main.js`, `site/js/theme.js`.

- [ ] `tokens.css`: the spec's color table for `[data-theme="light"]` and `[data-theme="dark"]`, the type scale `--step--1 … --step-3`, spacing.
- [ ] `base.css`: reset, body (Courier Prime, 17px root, line-height 1.6), links (1px underline offset 3px, 2px on hover), focus ring (2px `--ink`, offset 3px), fixed paper-grain overlay (inline SVG `feTurbulence`, opacity .06 light / .04 dark, `pointer-events: none`), a 40rem centered column, and a `.row` grid (`10ch` label + `1fr`, stacked below 640px) used as `<div class="row"><h2 class="row__label">…</h2><div class="row__body">…</div></div>`.
- [ ] `index.html`: title "Fisher Munson-Warnken", meta description, favicon, Google Fonts with `preconnect` and `display=swap`. Header: name, nav Work / Projects / Contact, theme toggle. Empty sections `#work #projects #courses #notes #contact`. Footer: © 2026 Fisher Munson-Warnken, GitHub, LinkedIn, Résumé.
- [ ] Theme: a blocking inline `<head>` script sets `data-theme` from `localStorage.theme`, falling back to `prefers-color-scheme`. `theme.js` exports `initTheme()`; the toggle swaps the theme and saves it. Icons: `night-mode.png` in light theme; in dark theme `<picture><source srcset="/assets/website/UI_Elements_101-128.webp" type="image/webp"><img src="/assets/website/light-mode.png"></picture>`, 20×20, `filter: invert(1)`. `aria-label` "Switch to dark theme" / "Switch to light theme".
- [ ] Commit, push, PR "Foundation: greyscale tokens, typewriter type, theme toggle".
- [ ] Preview checklist: first visit matches the OS theme; the toggle persists across reloads; no flash on reload; works at 320px; Tab shows a visible focus ring.

### PR 3: Hero ID card, bio, footnotes

Files: `site/index.html`, `site/css/card.css`, `site/js/typing.js`, `site/js/main.js`.

- [ ] `<section aria-label="Identification" class="card">`: `portrait-sketch.jpeg` (`width="1575" height="1211"`, about 9rem wide, alt "Pencil sketch of Fisher wearing a shark hood"), plus a `<dl>` with Name, Occupation (Software engineer), Currently (Vancouver, BC), Interests (Agent identity, agentic commerce). Card: `--card` stock, 1px `--rule` border, 2px radius, no shadow.
- [ ] Bio paragraph and `#notes` footnotes use the spec's draft copy. Markers: `<sup><a id="fnref1" href="#fn1">1</a></sup>`; notes link back with `<a href="#fnref1" aria-label="Back to text">↩</a>`.
- [ ] `typing.js`: `typeOut(el, text, msPerChar = 45)` and `initTyping()`, which retypes any `[data-type]` element once. The Name `<dd data-type>` keeps its full text in the HTML; under reduced motion it isn't touched.
- [ ] Commit, push, PR "Hero: typed identification card, bio, footnotes".
- [ ] Preview checklist: the name types once on load; with reduced motion turned on in the OS it shows instantly; footnotes jump down and back; Fisher edits the bio copy.

### PR 4: Work, projects, courses

Files: `site/index.html`, `site/css/lists.css`.

- [ ] Work: an `<ol>` of the spec's seven roles, newest first, dates right-aligned in `--carbon`.
- [ ] Projects: one `<details>` per project, newest first (Release, eXAI, Crash Tested, Cribs, Anderson-Darling, Minecraft). `<summary>` = title and year. The body has one description sentence (from `reactBuild:portfolio-react/src/data/projects.js`), the figure(s) from the spec's asset map (`loading="lazy"`, `width`/`height`, a descriptive `alt`), a "Full-size image" link to the png where the map lists one, and the project link named by destination ("Code on GitHub", "Devpost page", "TestFlight beta"). Links are copied verbatim from `projects.js`. Minecraft uses `<picture>` (avif source, jpg fallback) plus `choose_k_img.svg`. Under the list: "Download project figures (zip)" → `/assets/projects/archive.zip`.
- [ ] Opened figures fade in over 180ms (none under reduced motion).
- [ ] Courses: the 9 courses and links from `reactBuild:portfolio-react/src/data/work.js`, as `code name` links.
- [ ] Commit, push, PR "Work, projects and courses with greyscale figures".
- [ ] Preview checklist: every project opens and its link works; every figure loads in greyscale; full-size links open; the zip downloads; all 9 course links work.

### PR 5: Contact form

Files: `site/index.html`, `site/css/form.css`, `site/js/contact.js`, `site/js/main.js`.

- [ ] Inline form in `#contact` (no modal): `action="https://formspree.io/f/mjgejrlk" method="POST"`, so it still works without JS. Visible labels Name, Email, Message. Inputs look like typed blanks (no box, 1px `--carbon` bottom rule).
- [ ] `contact.js`: `initContact(form)` intercepts submit, `fetch`es with `Accept: application/json`, and sets `form.dataset.state` = `sending | sent | error`. Status goes in `<p role="status" aria-live="polite">`. Success: "Message sent. I'll reply by email.", form resets, "Send another" button. Non-2xx or a thrown request: the spec's error line with a mailto link, and the message is kept. While sending the button reads "Sending…" and is disabled.
- [ ] Commit, push, PR "Inline contact form (Formspree), honest error state".
- [ ] Preview checklist: send one real message and confirm it arrives; go offline in DevTools, send, and see the error with the text kept.

### PR 6: Cursor animation

Files: `site/js/cursor.js`, `site/css/cursor.css`, `site/js/main.js`.

- [ ] `initCursor()` runs only when `(hover: hover) and (pointer: fine)` matches and reduced motion is off. It appends one `<div class="caret" aria-hidden="true">`; a `requestAnimationFrame` loop eases it toward the pointer (lerp 0.2, `translate3d`) and stops when settled. The caret is a 6px `--ink` square. `.caret--ring` over `a, button, summary, input, textarea` makes it a 28px transparent ring with a 1px `--ink` border (150ms). It hides when the pointer leaves the page and uses `mix-blend-mode: difference`. The system cursor stays visible.
- [ ] Commit, push, PR "Typewriter caret cursor".
- [ ] Preview checklist: it feels light, not laggy; it rings on links; it's absent on a phone and with reduced motion on. The knobs are lerp and ring size.

### PR 7: Polish: SEO, 404, caching, Lighthouse

Files: `site/index.html`, `site/404.html`, `site/robots.txt`, `netlify.toml`, `README.md`.

- [ ] Canonical `https://fishermw.com/`, Open Graph title, description and image (`portrait-sketch.jpeg`). `404.html`: typed "Page not found" with a link home. `robots.txt` allows all.
- [ ] `netlify.toml` headers: `/assets/*` → `Cache-Control: public, max-age=31536000, immutable`; `/css/*`, `/js/*` → `public, max-age=3600`.
- [ ] Run `npx @lhci/cli autorun` locally. Performance and accessibility ≥ 0.9. If the portrait is flagged, add an avif `<source>`.
- [ ] Commit, push, PR "Polish: SEO, 404, caching, Lighthouse".
- [ ] Preview checklist: a link preview (paste the URL into a chat app) shows the portrait; `/nope` shows the 404 page.

### PR 8: Make `main` the live branch

- [ ] Branch `revamp/8-main` from `origin/main`, merge `origin/reactBuild` into it (resolve by taking `reactBuild`'s tree), push, PR into `main`. Point `lighthouse.yml` back at `[main]`.
- [ ] After merge, Fisher changes Netlify → Site configuration → Build & deploy → Production branch to `main`. Claude checks fishermw.com still serves the new site.
- [ ] Optionally Fisher deletes `reactBuild`, and disables GitHub Pages on the repo (it serves the old truncated page at fisher-mw.github.io/fisher-mw).

### Final review

- [ ] One fresh reviewer (superpowers:requesting-code-review) over `main` after PR 8: spec coverage, accessibility, broken links.

---

## v2 revision (2026-12-06): blue gradient redesign

Supersedes PRs 4–7 above. PRs 1–3 shipped the v1 look and are restyled by PR 8 (the existing PR #8 branch, `revamp/4-lists`). Spec v2 is authoritative.

### PR 8 (#8): Restyle to the blue gradient; Work page
- Replace `tokens.css`/`base.css` with spec v2 tokens: gradient, Newsreader + IBM Plex Mono, jrhu three-column layout, `aria-current` yellow nav.
- Remove v1-only pieces: ID card (`card.css`), typing (`typing.js`), theme toggle (`theme.js`, head theme script), greyscale filter.
- `index.html` (Home): bio + footnotes, facts list, portrait sketch.
- `work.html` (Work): projects with full-colour media (moved from Home), roles, courses, zip link.
- Preview checklist: gradient and colours match; yellow only on the current page; Work page lists everything; pictures in colour; phone layout.

### PR 9 (#9): Contact form, restyled to v2
Rebase onto the merged PR 8; restyle `form.css` to the white-on-blue look; the form lives on Home under the facts.

### PR 10: Notes (Markdown posts)
Add Eleventy (`package.json` at the repo root, `netlify.toml` `command = "npx @11ty/eleventy"`, publish `_site`). Move pages into templates with a shared layout (header, nav, footer). `notes/*.md` with front matter `title`, `date`, `media` (book | album), `subject` (e.g. "Thinking, Fast and Slow by Daniel Kahneman"). `/notes` lists posts as jrhu does: title, then the opening lines. Two placeholder posts for Fisher to replace.

### PR 11: Recent reads and albums
`site/_data/recent.json` (or `_data/recent.json` under Eleventy): `[{ type: "book"|"album", title, by, cover, note? }]` with `note` linking to a post. Shown on Home under "Recently": two short rows of covers with title and author/artist in mono.

### PR 12: Life (media)
`media/` folder + `_data/media.json`: `[{ src, alt, caption?, kind: "image"|"video" }]`. `/life` shows them in one centred column (jrhu Life). README section on how to add an item.

### PR 13: Cursor accent
As old PR 6, recoloured: a small yellow dot that eases toward the pointer and becomes a ring over links. Only with a fine pointer and motion allowed.

### PR 14: Polish
SEO and Open Graph meta, 404 page, cache headers, Lighthouse ≥ 0.9.

### PR 15: Make `main` the live branch
As old PR 8.
