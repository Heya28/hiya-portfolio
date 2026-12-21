# Site spec: Hiya Trehan portfolio

Mockups in docs/design/ are VISUAL REFERENCE ONLY. This file wins wherever they differ.

## Stack
Astro, Tailwind CSS, GSAP (MotionPathPlugin), Markdown content collections, remark-math + rehype-katex. Deploys via GitHub to Vercel.

## Look and feel
Calm, warm, literary editorial. Paper-like, lots of whitespace, hairline dividers. No neon, no heavy shadows, no dark mode.
- Backgrounds: #FAF7F2 (about, projects, contact), #F0ECE3 (work), #ECE5D8 (writing)
- Ink #24221F, sage italic accent #4E6151, terracotta accent #A96248 (active nav underline, links)
- Hairlines: rgba(36,34,31,0.12)
- Fonts: Newsreader (headings), Plus Jakarta Sans (body), IBM Plex Mono (only for dates and tags)

## Navigation
Sticky top bar. Left: "hiya trehan" (lowercase serif). Right: About, Work, Projects, Writing, Contact. The current section gets a terracotta underline.

## No section labels (overrides the mockups)
Do NOT render numbered or uppercase labels such as "01 / ABOUT" anywhere. Each section shows only its heading. The first heading is exactly "About Me" in normal capitalization, with nothing above it.

## Sections of the single landing page
1. About: heading "About Me". Sage italic subtitle. One intro paragraph. Links row: GitHub, LinkedIn, Email.
   - ONE faint ginkgo leaf, About section only, never repeated below. Quiet caption: resilience, slow steady growth.
   - Stick figure with circular face photo (public/images/hiya-avatar.jpg, SVG fallback if missing).
2. Work: placeholder heading "Research & Experience". Hairline-separated rows. Clicking a row opens a centered modal (~75% of viewport, scrollable) with full-screen toggle, close button, backdrop click, Esc key.
3. Projects: placeholder heading "Selected Systems & Products". Horizontal scroll with snap, ~3 cards visible on desktop, left/right buttons. Card images start grayscale and fade to color on hover, focus or click. Each card links to /projects/[slug] and shows GitHub / Live Demo links only if they exist.
4. Writing: placeholder heading "Essays & field notes". Note cards built from real HTML/CSS text (never images of text), styled as paper: index card, kraft scrap, sage slip. They tilt slightly and straighten + lift on hover. Posts come from src/content/writing/*.md.
5. Contact: its own calm section above a slim footer. Heading "Friends?". Warm, low-pressure copy. Links: email, GitHub, LinkedIn.
All headings live in src/data/site.ts so they are easy to change.

## Full-screen sections
Every landing-page section fills the full viewport width and at least the full viewport height below the sticky nav, with its content vertically centered. Clicking a nav link smooth-scrolls to that section. Use CSS scroll-snap with "proximity" (never "mandatory"), so a section taller than the screen can still be scrolled. Offset the scroll position for the sticky nav height. Respect prefers-reduced-motion: no smooth scrolling, no snapping. No new dependencies.

## Stick figure animation (build LAST)
After ~0.5s on load a small stick figure appears next to the nav wordmark at nav scale. It travels along a smooth curve to land right beside the END of the About paragraph, with a light jog and a smooth scale-up. It waves for ~2 seconds, then settles into a two-finger V-sign (peace sign) rest pose. Clicking the figure or face toggles a small speech bubble (text from src/data/site.ts, default "hi."). Respect prefers-reduced-motion: skip the walk and place it at rest. On mobile it sits below the paragraph.

## Full pages (same paper look, "Back" link, readable width ~68ch)
- /projects/[slug]: overview, technical details, screenshots, GitHub, live demo
- /writing/[slug]: full note from Markdown, math rendered with KaTeX

## Editable content (no copy inside components)
- src/data/site.ts, src/data/experience.ts, src/data/projects.ts
- src/content/writing/*.md with frontmatter: title, date, summary, tag, paperStyle (index-card | kraft | sage-note), tiltDeg, draft
- public/images/ for avatar and project screenshots

## Placeholder content rules
All names, numbers and claims in the mockups are PLACEHOLDERS written by another AI. Do not treat them as fact. Use clearly marked placeholders, and I will fill in real details.
- KV-cache note: bytes per token = 2 x n_layers x n_kv_heads x d_head x bytes_per_element. FP16/BF16 is 2 bytes per element, not 4.
- Project name: "Credit Spread Monitor"

## Contact details
Email hiyatrehan@gmail.com, GitHub Heya28