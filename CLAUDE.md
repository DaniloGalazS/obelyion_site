# Obelyon Site — Claude Code Context

## Project
Static landing page for obelyon.com. Vite + React, deployed to Cloudflare Pages.

## Stack
- **Framework:** Vite + React (SPA, static export)
- **Styling:** Plain CSS with custom properties — no CSS framework
- **Fonts:** Barlow Semi Condensed (headings) + DM Sans (body) via Google Fonts
- **Animations:** Native IntersectionObserver + CSS transitions — no animation libraries

## Structure
```
src/
  components/    # One .jsx + .css file per section
  hooks/         # useScrollReveal.js (IntersectionObserver helper)
  styles/        # global.css (CSS vars, reset, typography, reveal utilities)
```

## Design tokens
Defined in `src/styles/global.css` as CSS custom properties:
- `--prussian-blue: #0C1F36` — primary dark (hero, footer)
- `--ocean-mist: #1BC6B4` — accent / highlights
- `--vibrant-coral: #FF6F61` — CTAs only (max 2–3 per viewport)
- `--bone-light: #F5F1EB` — light section backgrounds

## Key decisions
- Coral is a scalpel — only on primary CTAs, never decorative
- No Inter, Roboto, Arial, or Space Grotesk
- Mobile nav is a full-screen overlay (not a dropdown)
- Hero background uses CSS-only animated gradient mesh (no JS)
- Services section uses alternating left/right blocks (not a card grid)
- No images in v1 — all visual interest from CSS, SVG, typography

## Placeholders to fill before deploy
- `[EMAIL_PLACEHOLDER]` in Contact.jsx and Footer.jsx
- `[LINKEDIN_PLACEHOLDER]` in Footer.jsx

## Future routes
- `/board-check` — existing React app on Vercel, will be added via React Router
