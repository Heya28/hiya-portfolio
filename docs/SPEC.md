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
1. About: heading "About Me". Sage italic subtitle. One intro paragraph. No links row (links live in Contact) and no caption under the portrait.
   - NO leaf. On the right, a portrait slot (3:4) showing public/images/hiya-portrait.jpg if it exists. Until then, show a plain sand #ECE5D8 block of the same size, with no text in it. No CSS rectangles, no shadows, no gradients.
   - No stick figure or character animation anywhere on the site.
2. Work: placeholder heading "Research & Experience". Hairline-separated rows. Clicking a row opens a centered modal (~75% of viewport, scrollable) with full-screen toggle, close button, backdrop click, Esc key.
3. Projects: placeholder heading "Selected Systems & Products". Horizontal scroll with snap, ~3 cards visible on desktop, left/right buttons. Card images start grayscale and fade to color on hover, focus or click. Each card links to /projects/[slug] and shows GitHub / Live Demo links only if they exist.
4. Writing: placeholder heading "Essays & field notes". Note cards built from real HTML/CSS text (never images of text), styled as paper: index card, kraft scrap, sage slip. They tilt slightly and straighten + lift on hover. Posts come from src/content/writing/*.md.
5. Contact: a full-width ink #24221F block with ivory text. The main element is the heading "Say hello" (from site.ts), set very large in the display serif (use --type-display or close to it, line-height 0.9, tight tracking, partly in italic). Under it, one or two lines of copy as a clearly marked [Placeholder] I will rewrite. Do NOT show the email address as text anywhere. At the bottom of the block, under a hairline rule, a single row of three links: Email (a mailto: link), GitHub, LinkedIn, all read from site.ts, with the underline-draw hover. Slim footer below with the site name and the year.

## Full-screen sections
Every landing-page section fills the full viewport width and at least the full viewport height below the sticky nav, with its content vertically centered. Clicking a nav link smooth-scrolls to that section. Use CSS scroll-snap with "proximity" (never "mandatory"), so a section taller than the screen can still be scrolled. Offset the scroll position for the sticky nav height. Respect prefers-reduced-motion: no smooth scrolling, no snapping. No new dependencies.

## About strip (marquee)
The About section is one full screen: a flex column where the heading/text/portrait area fills the available height and the strip is pinned to the bottom edge of the same screen (never pushed below the fold on desktop). The portrait's height is the available area, not the whole section.

The label (stripIntro from site.ts) reads "A list of things I'm curious about:" in sage italic Newsreader at about 1rem, normal case, left-aligned on the same left edge as the "About Me" heading (the page's content margin, not the screen edge), placed above the strip's top hairline. Order from top to bottom: label, hairline, moving row, hairline. The label is never right-aligned and is not part of the moving row.

The moving row sits below the label: a hairline above and below the strip, text in roman Newsreader at clamp(1.125rem, 1.8vw, 1.5rem), line-height 1.2, letter-spacing -0.01em, ink at 85% opacity. Struck-through "old" text is lighter (ink at 55%) with a terracotta line that draws once on first appearance. Items come from stripItems in site.ts (each item has text and an optional old version) and are separated by a small terracotta dot (about 4px). It scrolls slowly (about 60s per loop).

Pause only on hover, keyboard focus-visible, or while the pointer is held; it always resumes when the pointer leaves, is released, or focus moves away. Clicking must never leave it paused. The hovered item turns terracotta with the underline-draw. The strip is visible and moving immediately on page load, with no scroll needed.

Under prefers-reduced-motion: no scrolling or drawing, show a static wrapped list.

All sizes are CSS variables in global.css. No new dependencies. All text comes from site.ts. The old band between About and Work is removed.

## Full pages (same paper look, "Back" link, readable width ~68ch)
- /projects/[slug]: overview, technical details, GitHub, live demo. Project images are used in the carousel only.
- /writing/[slug]: full note from Markdown, math rendered with KaTeX

## Editable content (no copy inside components)
- src/data/site.ts, src/data/experience.ts
- src/content/projects/*.md with frontmatter: title, summary, image (optional), imageAlt (optional), githubUrl (optional), liveDemoUrl (optional), order (number), draft (boolean)
- src/content/writing/*.md with frontmatter: title, date, summary, tag, paperStyle (index-card | kraft | sage-note), tiltDeg, draft
- public/images/ for potrait and project screenshots

## Placeholder content rules
All names, numbers and claims in the mockups are PLACEHOLDERS written by another AI. Do not treat them as fact. Use clearly marked placeholders, and I will fill in real details.
- KV-cache note: bytes per token = 2 x n_layers x n_kv_heads x d_head x bytes_per_element. FP16/BF16 is 2 bytes per element, not 4.
- Project name: "Credit Spread Monitor"

## Motion (all CSS or tiny vanilla JS; no new dependencies; all disabled under prefers-reduced-motion)
1. Page load: the About heading words slide up from behind a clip mask, one after another (about 80ms apart, 600ms each).
2. Scroll reveal: each section's heading and content fade up 16px once, staggered, when entering the viewport (IntersectionObserver).
3. Portrait: on load, a clip-path reveal that wipes the image in from the bottom.
4. Section transitions: the nav underline slides between links instead of jumping.
5. Project cards: image scale 1.03 on hover with the existing grayscale fade.

## Projects as content files
Every project is one Markdown file at src/content/projects/<slug>.md. Frontmatter: title, summary, image (optional), imageAlt (optional), githubUrl (optional, valid URL when present), liveDemoUrl (optional, valid URL when present), order (number), draft (boolean). Project images are used in the carousel only; detail pages do not render the frontmatter image. The body is the case study, with a table of contents built from its ## headings. Headings in the body (## through ######) are collapsible sections: all start closed, child sections stay closed when a parent opens, and Contents links or URL hashes open the target section and its ancestors. No project text lives in TypeScript. The Projects carousel and /projects/[slug] read from the collection, sorted by order, skipping drafts. A project with an empty body shows only its header (title, summary, links). When an image is missing or its file does not exist, the carousel card shows a plain sand #ECE5D8 block of the same size instead of an <img>. When there are no published projects, the Projects section shows projectsEmpty from site.ts instead of an empty carousel. The content collection schema validates the fields. I write all project text myself; never invent content. No new dependencies.

## Editorial design pass (applies to the whole site)
The goal is a confident magazine feel, not a polite template. Take principles from the references in docs/design/reference/ (scale contrast, density, big imagery); never copy their layouts or content.
- Scale contrast: the About heading is huge (clamp(5rem, 16vw, 14rem)), line-height 0.85, letter-spacing -0.04em, and may be partly cropped or run edge to edge. Mix roman and italic inside the heading (for example one word in sage italic). Next to it, tiny metadata text and captions (about 0.75rem) so the size jump is dramatic.
- Imagery leads: the portrait is large and tall, spans the full height of the section, and bleeds to the right edge of the viewport (no frame, no rounded corners). Until the photo exists, use a full-height sand block.
- Dense grid: 12 columns, thin full-width hairline rules between groups, and a small row of real details in columns (for example where I study, what I work on, how to reach me), all text coming from site.ts.
- One bold move per section, for example a large pull quote in Work, an ink-colored block with ivory text for Contact.
- Keep the palette and fonts. Soft shadows are allowed only on Writing cards on hover.
- Respect prefers-reduced-motion. No new dependencies.

## Contact details
Email hiyatrehan@gmail.com, GitHub Heya28