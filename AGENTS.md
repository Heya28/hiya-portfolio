# AGENTS.md

Project instructions for AI coding agents working on the Hiya Trehan portfolio.

## Source of truth

- `docs/SPEC.md` is the authoritative spec. Where it differs from the mockups in
  `docs/design/`, **the spec wins**.
- Images in `docs/design/` are **visual reference only**. Do not copy text,
  numbers, claims, or layout labels from them.
- `docs/design/` does not override the "No section labels" rule, the content
  locations below, or any other rule in `docs/SPEC.md`.
- For design, content, placeholder, and section requirements, follow
  `docs/SPEC.md`.

## Working rules

1. **All copy lives in data/content files — never inside components.**
   - Site copy, headings, nav labels, section text, speech-bubble text, and
     link labels: `src/data/*.ts` (`site.ts`, `experience.ts`, `projects.ts`).
   - Essays and notes: `src/content/writing/*.md` with frontmatter
     `title`, `date`, `summary`, `tag`, `paperStyle`
     (`index-card | kraft | sage-note`), `tiltDeg`, `draft`.
   - Components may contain markup, classes, and behavior only — no prose,
     headings, or repeated strings. Headings must be read from
     `src/data/site.ts` so they are easy to change.
2. **Make small changes and explain each one.** Keep diffs focused; after each
   change, state what changed and why. Don't bundle unrelated edits.
3. **Do one task at a time, then stop and summarize.** Don't roll straight into
   the next task without reporting back.
4. **If the spec is ambiguous, ask the user instead of guessing.**
5. **Do not add dependencies without asking the user first.** Everything the
   spec lists (Astro, Tailwind CSS, GSAP + MotionPathPlugin, Markdown content
   collections, remark-math, rehype-katex) is already planned; anything else
   requires explicit approval.
6. **Run `npm run build` before claiming a task is done.** Fix build errors
   before reporting completion. Never report success without a passing build.
7. **Build the stick-figure animation last.** Implement and verify all other
   sections, pages, and content first. The animated stick figure (nav → About
   paragraph travel, wave, V-sign rest pose, speech-bubble toggle,
   `prefers-reduced-motion` fallback, mobile placement) is the final step.

## Project shape

- Framework: Astro + Tailwind CSS. Single landing page with sections
  About, Work, Projects, Writing, Contact, plus full pages
  `/projects/[slug]` and `/writing/[slug]`.
- Content collections from `src/content/writing/*.md`; math rendered with
  remark-math + rehype-katex.
- Assets: `public/images/` (avatar `hiya-avatar.jpg` with SVG fallback, project
  screenshots).
- Planned data files: `src/data/site.ts`, `src/data/experience.ts`,
  `src/data/projects.ts`.

## Definition of done

- All copy lives in `src/data/*.ts` or `src/content/writing/*.md`; grep
  components for stray prose before finishing.
- `npm run build` passes.
- The change is small, explained, and respects the section order (stick-figure
  animation last).
- No dependencies added without approval.
