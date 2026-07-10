# Project 1 — Responsive Frontend Interface

**Chapters** — a mobile-first reading tracker built with plain HTML, CSS,
and JavaScript. No frameworks, per the project brief: the goal is mastering
the fundamentals of responsive layout before introducing tooling.

## Run it

Just open `index.html` in any browser. No build step, no server required.

## What it demonstrates

- **Semantic HTML5 landmarks** — `<header>`, `<nav>`, `<main>`, `<article>`
  per book card, `<footer>`.
- **Mobile-first responsive layout** — single column on mobile; CSS Grid
  expands the book shelf to 2 columns at 768px (tablet) and 3 at 1024px
  (desktop). Nav collapses to a hamburger below 768px.
- **CSS Grid for macro layout, Flexbox for components** (nav, stat row,
  card actions).
- **Fluid typography** via `clamp()`.
- **Vanilla JS interactivity** — add a book, filter by status, mark as
  reading/finished, remove a book, with live-updating stats. State lives in
  memory (no `localStorage`, since it's unreliable in sandboxed contexts —
  swap it in yourself for persistence across page reloads).
- **Accessibility** — `aria-live`, `aria-pressed`, `role="progressbar"`,
  visible keyboard focus states, `prefers-reduced-motion` support.

## Design tokens

| Role | Value |
|------|-------|
| Primary | `#A5876F` (Mocha Mousse) |
| Secondary | `#A0D4E0` (Ethereal Blue) |
| Background | `#F2F0EA` (Moonlit Grey) |
| Accent | `#C9784A` (Clay) |
| Display font | Montserrat |
| Body font | Open Sans |

Each book card has a folded-corner "page curl" as its signature visual
detail.

project photos => 
<img width="1920" height="1080" alt="Screenshot 2026-07-10 111442" src="https://github.com/user-attachments/assets/8759ddeb-4bd8-48ad-8d60-912b2d044fc0" />
<img width="1920" height="1080" alt="Screenshot 2026-07-10 111454" src="https://github.com/user-attachments/assets/1ec0ee17-cbeb-4b4b-9e8b-69c7149fe6b1" />

