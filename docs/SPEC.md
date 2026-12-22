# Site spec: Hiya Trehan portfolio

Mockups in docs/design/ are VISUAL REFERENCE ONLY. This file wins wherever they differ.

## Stack
Astro, Tailwind CSS, Markdown content collections, remark-math + rehype-katex. Deploys via GitHub to Vercel.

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
   - NO leaf. On the right, a portrait slot (3:4) showing public/images/hiya-portrait.jpg if it exists. Until then, show a plain sand #ECE5D8 block of the same size, with no text in it. Small caption underneath, with the caption and alt text from src/data/site.ts. No CSS rectangles, no shadows, no gradients.
   - No stick figure or character animation anywhere on the site.
2. Work: placeholder heading "Research & Experience". Hairline-separated rows. Clicking a row opens a centered modal (~75% of viewport, scrollable) with full-screen toggle, close button, backdrop click, Esc key.
3. Projects: placeholder heading "Selected Systems & Products". Horizontal scroll with snap, ~3 cards visible on desktop, left/right buttons. Card images start grayscale and fade to color on hover, focus or click. Each card links to /projects/[slug] and shows GitHub / Live Demo links only if they exist.
4. Writing: placeholder heading "Essays & field notes". Note cards built from real HTML/CSS text (never images of text), styled as paper: index card, kraft scrap, sage slip. They tilt slightly and straighten + lift on hover. Posts come from src/content/writing/*.md.
5. Contact: its own calm section above a slim footer. Heading "Friends?". Warm, low-pressure copy. Links: email, GitHub, LinkedIn.
All headings live in src/data/site.ts so they are easy to change.

## Full-screen sections
Every landing-page section fills the full viewport width and at least the full viewport height below the sticky nav, with its content vertically centered. Clicking a nav link smooth-scrolls to that section. Use CSS scroll-snap with "proximity" (never "mandatory"), so a section taller than the screen can still be scrolled. Offset the scroll position for the sticky nav height. Respect prefers-reduced-motion: no smooth scrolling, no snapping. No new dependencies.


## Full pages (same paper look, "Back" link, readable width ~68ch)
- /projects/[slug]: overview, technical details, screenshots, GitHub, live demo
- /writing/[slug]: full note from Markdown, math rendered with KaTeX

## Editable content (no copy inside components)
- src/data/site.ts, src/data/experience.ts, src/data/projects.ts
- src/content/writing/*.md with frontmatter: title, date, summary, tag, paperStyle (index-card | kraft | sage-note), tiltDeg, draft
- public/images/ for potrait and project screenshots

## Placeholder content rules
All names, numbers and claims in the mockups are PLACEHOLDERS written by another AI. Do not treat them as fact. Use clearly marked placeholders, and I will fill in real details.
- KV-cache note: bytes per token = 2 x n_layers x n_kv_heads x d_head x bytes_per_element. FP16/BF16 is 2 bytes per element, not 4.
- Project name: "Credit Spread Monitor"

## Editorial touches (keep it quiet)
At most three: (1) body links get an underline that draws in on hover; (2) sections fade in gently once as they enter the viewport; (3) text selection uses the terracotta accent on paper. All must respect prefers-reduced-motion. No new dependencies. No new colors, fonts or dark mode.

## Editorial design pass (applies to the whole site)
- Layout: 12-column grid, max width ~1200px, generous but consistent outer margins. About uses an asymmetric split: text in the left ~7 columns, portrait in the right ~4, aligned to the same baseline as the headline.
- Type scale, strong contrast: heading in Newsreader at clamp(3.5rem, 8vw, 7rem), weight 400, line-height 0.95, letter-spacing -0.02em. Subtitle italic sage at about 1.5rem. The intro paragraph is a larger "lede" (about 1.25rem, line-height 1.5, max-width ~34em), and any further body text is smaller (1rem). Captions are small italic Newsreader (~0.875rem), muted.
- Hairline rules: one hairline under the nav (already there), one thin rule between the heading block and the lede, and one above the links row. Rules are rgba(36,34,31,0.12), never heavier.
- Spacing: tight inside a group, generous between groups. No more than two distinct vertical gaps in a section.
- Links: small, with an underline that draws in on hover; no buttons, no boxes.
- Nav: smaller text, slightly wider letter-spacing; keep the terracotta underline on the current section.
- Restraint: no shadows, no gradients, no rounded cards, no emoji, no extra colors. Only existing palette.

## Contact details
Email hiyatrehan@gmail.com, GitHub Heya28