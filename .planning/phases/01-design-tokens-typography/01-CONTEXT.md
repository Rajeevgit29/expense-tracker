# Phase 1: Design Tokens & Typography - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Establish the shared CSS custom property system for spacing, surface hierarchy, and typography scale in `src/index.css`. This is the foundation layer — every subsequent phase builds on these tokens. No component JSX changes in this phase.

</domain>

<decisions>
## Implementation Decisions

### Spacing & Layout
- Spacing token scale: 4px base — `--space-1` (4px) through `--space-12` (48px)
- Major section gap between dashboard sections: `--section-gap: 32px`
- Main content max-width: keep at 1060px + sidebar width
- Page content padding: 40px top, 40px sides (minor bump from current 36px)

### Surface Hierarchy
- Three surface levels: `--surface-hero`, `--surface-card`, `--surface-control`
- Hero surface: bg2 background + subtle top-edge gradient (accent at ~4% opacity) for elevated feel
- Control/utility panels: bg3 background — clearly recessed from cards
- Add `--surface-hero-border` slightly brighter than `--border` for hero panel edges

### Typography Scale
- Page title: `2rem`, weight 700, letter-spacing -0.03em (up from 1.6rem)
- Metric/KPI values: `2.2rem` monospace — visual heroes of overview screens (up from 1.45rem)
- Section headings (uppercase labels): keep treatment, elevate to `var(--text2)` not `var(--text3)`
- Add Google Fonts `@import` for DM Sans + DM Mono at top of index.css (currently missing, silently falling back to system fonts)

### Claude's Discretion
- Specific `--space-*` values: map to 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px, 44px, 48px
- Whether to keep existing hardcoded values alongside tokens or replace inline (prefer replace in global styles, leave component-level for subsequent phases)
- Exact gradient for hero surface: keep very subtle (2-4% opacity max)

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/index.css` — single global stylesheet with CSS custom properties already defined for colors, radii, sidebar width
- Existing color tokens: `--bg` through `--bg4`, `--border`/`--border2`, `--accent`/`--accent2`/`--accent-dim`, semantic `--green`/`--red`/`--yellow`/`--blue` with `-dim` variants, `--text`/`--text2`/`--text3`
- Existing component classes: `.card`, `.kpi-card`, `.kpi-grid`, `.chart-card`, `.charts-grid`, `.toolbar`, `.transaction-card`, `.btn`, form classes

### Established Patterns
- CSS custom properties on `:root`, consumed throughout via `var(--*)`
- Font references already set: `'DM Sans'` in body, `'DM Mono'` in `.mono` and `.kpi-value` — but no `@import` exists
- Typography currently scattered: no tokenized scale; sizes range from 0.7rem to 1.6rem inline
- Spacing: all hardcoded (20px, 28px, 36px, etc.) — no spacing tokens

### Integration Points
- All component CSS lives in `src/index.css` (single file) — changes here are global
- Component JSX files reference CSS class names — token additions here don't require JSX changes
- `.kpi-value` class drives metric display — needs size update here
- `.page-header h1` drives page titles — needs size update here

</code_context>

<specifics>
## Specific Ideas

- Add spacing tokens as new `:root` variables, keep existing non-token vars for backward compat during transition
- New surface token vars: `--surface-hero`, `--surface-card`, `--surface-control`, `--surface-hero-border`
- Update `.card` class to use `--surface-card`
- Update `.kpi-card`, `.chart-card` to use `--surface-hero` for differentiation
- Update `.toolbar`, `.form-control`, `.search-box input` to use `--surface-control`
- Update `.page-header h1` font-size to `2rem`
- Update `.kpi-value` font-size to `2.2rem`
- Update `.section-label`, `.recent-header h2`, `.chart-card h3` color to `var(--text2)`

</specifics>

<deferred>
## Deferred Ideas

None — scope is well-bounded to CSS tokens and global styles only.

</deferred>
