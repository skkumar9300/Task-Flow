# TaskFlow — Landing Page (UI Developer Assignment)

A single-page, responsive landing page for **TaskFlow**, built for the Sarvika
Technologies UI Developer Assignment. Recreates the **Navbar**, **Hero**, and
**Pricing** sections from the design reference.

## Tech stack

| Piece | Choice |
|---|---|
| Markup | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS Framework | **Tailwind CSS v3** (compiled via CLI, not CDN) |
| Custom styling | **SCSS** (`src/scss/*.scss`) compiled to `dist/css/main.css`, layered on top of Tailwind for component-level details (gradients, the sprint-board mockup, pricing card states) |
| Icons | [Lucide](https://lucide.dev) (via CDN script, tree-shaken at runtime) |
| JS | Small vanilla JS file for the mobile nav toggle + icon init — no framework needed for this scope |

### Why Tailwind over Bootstrap
Tailwind's utility classes map directly onto the reference's spacing/layout system
and made it fast to match the reference's proportions without fighting
component defaults. Custom visual details that Tailwind utilities don't cover
well (the sprint-board task-card mockup, the dark featured pricing card, the
hand-drawn underline accent) live in hand-written SCSS partials instead of
`@apply` soup, so the two layers stay clearly separated.

### Visual direction
Kept close to the original clean SaaS look (the reference's own violet/indigo
palette, gradient headline highlight, gradient Pro card) and layered in a
light polish pass rather than a big redesign:
- **Palette:** same indigo/violet family as the reference, with a small amber
  accent reserved for the "Most Popular" badge so it still pops.
- **Type:** one clean font family (`Inter`) — no serif mixing, easy to scan.
- **Extra content (optional, light-touch):** a compact 3-item feature strip
  ("Visual task boards" / "Built for small teams" / "Track real progress")
  between the hero and pricing, styled as small cards so it doesn't compete
  with the two main sections. Easy to delete if you'd rather keep the page to
  exactly Navbar → Hero → Pricing.
- **Interaction details:** every pricing card lifts and deepens its shadow on
  hover; Basic tints its price blue and Team tints its price teal on hover so
  each plan feels distinct, while the Pro card (already the visual anchor)
  just lifts a bit further. Buttons get a subtle brightness/shadow change on
  hover — no extra motion beyond that, to keep things calm and fast.

## Project structure

```
taskflow/
├── index.html                 # single page: navbar + hero + pricing
├── tailwind.config.js         # Tailwind theme tokens (brand colors, shadows)
├── src/
│   ├── input.css              # Tailwind entry (@tailwind base/components/utilities)
│   ├── js/
│   │   └── main.js            # mobile nav toggle, lucide.createIcons()
│   └── scss/
│       ├── _variables.scss    # design tokens (colors, radii, shadows)
│       ├── _mixins.scss       # card-surface, focus-ring, task-pill mixins
│       ├── _base.scss         # resets, reduced-motion support
│       ├── _navbar.scss       # nav links, buttons, mobile drawer
│       ├── _hero.scss         # hero copy, sprint-board mockup, velocity chip
│       ├── _pricing.scss      # pricing cards incl. featured "Pro" state
│       └── main.scss          # forwards all partials
└── dist/css/
    ├── tailwind.css           # compiled Tailwind output (generated)
    └── main.css                # compiled SCSS output (generated)
```

## How to run

The compiled CSS is already committed in `dist/css/`, so you can just open
the page directly:

```bash
# option 1: just open it
open index.html          # macOS
# or double-click index.html in a file browser

# option 2: serve it (recommended, avoids any local file:// quirks)
npx serve .
# or
python3 -m http.server 8080
```

### Rebuilding the CSS after making changes

```bash
npm install

# Tailwind (rebuild after editing index.html or tailwind.config.js)
npx tailwindcss -i src/input.css -o dist/css/tailwind.css --minify

# SCSS (rebuild after editing anything in src/scss/)
npx sass src/scss/main.scss dist/css/main.css --style=compressed

# or watch both while developing, in two terminals:
npx tailwindcss -i src/input.css -o dist/css/tailwind.css --watch
npx sass src/scss/main.scss dist/css/main.css --watch
```

## Responsiveness

- **Desktop (lg, ≥1024px):** full nav, two-column hero, three-column pricing
  with the Pro card raised slightly to match the reference.
- **Tablet (sm–md):** nav collapses into the hamburger menu at `md`; hero
  stacks earlier where needed; pricing cards remain comfortable at 2–3 per row
  depending on width.
- **Mobile (<640px):** hamburger-driven nav drawer (animated height/opacity,
  closes on link click), single-column hero (copy above the sprint-board
  mockup), pricing cards stack to one column.

## Accessibility & SEO notes (bonus)

- Landmarks: `header`, `nav[aria-label]`, `main`, `section[aria-labelledby]`,
  `footer`.
- One `<h1>` for the hero, `<h2>` for the pricing heading, `<h3>` per pricing
  card — logical heading order, not just font-size choices.
- Mobile menu button uses `aria-controls` + `aria-expanded`, toggled in JS.
- Visible focus states on every interactive element via a shared
  `focus-ring` mixin (`:focus-visible`, not `:focus`, so mouse clicks stay quiet).
- `prefers-reduced-motion` respected (smooth-scroll and transitions are
  disabled for users who ask for it).
- Decorative icons (`i[data-lucide]`, status dots) are `aria-hidden`;
  informative icons keep their accompanying text label instead of relying on
  the icon alone.
- `<meta name="description">` and basic Open Graph tags included for SEO/link
  previews.

## What I simplified / skipped

- Only the three requested sections (Navbar, Hero, Pricing) are built —
  no Features/Testimonials/Footer-nav sections, per the assignment's
  "short, focused assignment" note.
- The sprint-board "screenshot" in the hero is recreated with real HTML/CSS
  (divs styled as task cards) rather than a stock photo — it stays crisp at
  any size and was quicker to make responsive than cropping a placeholder
  image.
- No backend/form submission — CTA buttons and login link are placeholders
  (`href="#"`), since the assignment scope is UI only.
- Company "logos" in the trust strip are styled text rather than actual SVG
  logos, since the reference just shows wordmarks and no real client logos
  were provided.
- Lucide is loaded from a CDN `<script>` tag rather than bundled, to keep the
  build simple for a static, no-bundler page; everything else (Tailwind,
  SCSS) is compiled locally, not CDN'd.
