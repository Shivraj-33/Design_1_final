# Design System & Experience Architecture

## 1. Visual Identity & Color Tokens

This portfolio uses an architectural **Botanical Forest, Citron Lime & Mineral Porcelain** identity defined in `src/index.css` via CSS custom properties and Tailwind v4 `@theme` tokens.

### Color Palette (60-30-10 Discipline)
- **Canvas & Neutral Surfaces (60% Dominant Field)**:
  - `--bg-canvas` (`#F7F8F6`): Cool Mineral Porcelain primary page background.
  - `--bg-surface` (`#FFFFFF`): Pure Gallery White elevated content plates and cards.
  - `--bg-surface-tint` (`#F2F4F0`): Mineral Mist subtle alternating container surface.
  - `--bg-surface-alt` (`#ECEFE9`): Architectural Limestone for segmented filter tracks and image fallbacks.
- **Structural Dark Spotlights & Typography (30%)**:
  - `--bg-dark-abyss` (`#081712`): Abyssal Forest for the Quantitative Impact band and global footer.
  - `--bg-dark-primary` (`#0D221B`): Deep Forest Botanical for hero gradients, active tabs, and primary dark actions.
  - `--bg-dark-elevated` (`#15352B`): Forest Canopy for the Leadership & Governance spotlight band.
  - `--text-primary` (`#111916`): Obsidian Pine primary body ink.
  - `--text-muted` (`#4C5A54`): Muted Sage Slate for metadata, captions, and secondary prose.
- **High-Intent Accents (10% Budget)**:
  - `--accent-lime` (`#BFE84C`): Electric Botanical Lime for primary hero CTA surfaces (`#081712` ink), active dark-band indicators, and quantitative numerals.
  - `--accent-lime-bright` (`#D3F472`): Luminous Citron for italic display highlights and dark-surface kickers.
  - `--accent-moss` (`#2C6214`): Deep Botanical Moss ensuring >= 4.5:1 AA contrast for accent text, rules, and interactive links on light porcelain surfaces.

## 2. Typography System

Configured in `index.html` and `src/index.css` under the 2+1 font discipline:
- **Display & Headings (`--font-serif`)**: `Fraunces` (optical sizing `9..144`, weights `400..700` + optical italic emphasis). Headings use `text-wrap: balance` to prevent orphan trailing words.
- **Body Prose & Controls (`--font-sans`)**: `Plus Jakarta Sans` (`400..700`), comfortable `1.6` leading, and `max-w-2xl` prose measure.
- **Tabular Data & Indices (`--font-mono`)**: `IBM Plex Mono` paired with `tabular-nums` for dates, ISBNs, DOIs, registry codes, and chapter indices.

## 3. Component Styling Conventions

- **Zero-Pill Discipline**: Metadata (categories, years, ISBNs, research tags) renders as unboxed inline typography separated by `·` rather than pill enclosures.
- **Hairline Architecture**: Content separation relies on `1px` architectural hairlines (`rgba(13, 34, 27, 0.12)`), deliberate alternating section rhythms, and top-edge animated reveal rules on hover (never thick left accent bars).
- **Top Bar Contract**: Single-row 3-zone header (`Brand Wordmark` — `5 Single-Line Navigation Controls` — `1 Primary CTA` / Mobile Directory Drawer trigger), transitioning to frosted glassmorphic porcelain (`backdrop-blur-md`) on scroll while staying well below the 15% mobile sticky cap (`56px` height).
- **Distinctive Section Cadence**: Each band uses a distinct structural layout (Parallax Split Hero -> 4-Column KPI Strip -> Drop-Cap Editorial Spread -> Expandable Qualification Matrix -> Forest Canopy Mandate Dossier -> Abyssal Impact Counters -> Tabbed Research Matrix -> Dual Supervision Ledgers -> Monograph Shelf + Filterable Archive -> Lead Spotlight + Certificate Lightbox -> Asymmetric Bento Gallery -> Split Correspondence Form).

## 4. Motion Architecture

Shared animation primitives live in `src/utils/motion.ts` and `src/components/Reveal.tsx`:
- **Easing & Durations**: Custom editorial curve `cubic-bezier(0.16, 1, 0.3, 1)` (`EASE_EDITORIAL`) with `fast: 0.18s`, `base: 0.36s`, `slow: 0.58s`.
- **Route Transitions**: Coordinated `<AnimatePresence mode="wait">` + `<PageTransition>` in `src/App.tsx` providing smooth opacity + `translateY` route changes across `/`, `/about`, `/academic-journey`, `/leadership`, `/research`, `/publications`, `/achievements`, `/gallery`, and `/contact`, with scroll-to-top and `#hash` restoration.
- **Scroll-Linked Depth**: Continuous `ReadingProgress` hairline, restrained `useScroll`/`useTransform` parallax on the hero portrait frame, `AnimatedCounter` numerical interpolation on viewport entry, and `RuleReveal` / `EditorialMaskReveal` section entrances (`viewport={{ once: true, amount: 0.14 }}`).
- **Shared Layout Transitions**: `layoutId` active underlines in `SiteHeader`, `CareerTimeline`, `ResearchSection`, `PublicationList`, and `EventGallery`.

## 5. Accessibility & Performance Standards

- **Reduced Motion**: Wrapped in `<MotionConfig reducedMotion="user">` alongside `@media (prefers-reduced-motion: reduce)` CSS safeguards and explicit reduced-motion checks in `AnimatedCounter`, `BackToTop`, and `scrollToSection`.
- **Keyboard & Focus**: Visible `focus-visible` rings, `ESC` and `ArrowLeft`/`ArrowRight` navigation in lightboxes, `role="dialog" aria-modal="true"` on modals/drawers, and native semantic HTML controls throughout.
- **Zero-Latency Content**: Only compositor-safe properties (`transform`, `opacity`, `clip-path`) are animated, and pure logic (`formatApaCitation`, `formatBibtexCitation`, `filterPublications`, `validateContactForm`) is decoupled in `src/utils/citations.ts`.
