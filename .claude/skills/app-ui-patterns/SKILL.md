---
name: app-ui-patterns
description: Product UI patterns for web apps, dashboards and admin panels. Use when designing or building app screens, dashboards, settings, data tables, forms, onboarding, modals, toasts, empty/loading/error states or dark/light themes. Complements design-system for in-app UI.
---

# App UI Patterns

App UI is denser and calmer than marketing pages. Same tokens, smaller type, less motion: 150 to 250ms transitions for menus, sheets, toasts and hover; no hero backgrounds or scroll reveals inside the app. For state, data fetching, component library, real-time and i18n, see `frontend-architecture`.

## Layout
- Desktop: collapsible left sidebar (240px, icons-only 64px) + top bar (search, notifications, account). Content max 1440px.
- Mobile: bottom tab bar for the 4 to 5 main areas, top bar with page title + one action, secondary nav in a bottom sheet.
- Page header: title (h1), short description optional, primary action right aligned. No eyebrow labels.

## Type and density
- Body 14px, table text 13px, labels 12px, page title 20 to 24px. Tabular numbers (`font-variant-numeric: tabular-nums`) for data.
- Comfortable and compact density toggle for tables.

## Data tables
Sticky header, sortable columns with indicators, row hover, row actions in a menu, bulk select, pagination or infinite scroll, column visibility, empty and loading (skeleton rows) states. Mobile: stacked cards.

## Forms
- Single column, labels above inputs, helper text below, inline validation on blur, error summary at top for long forms.
- Primary action bottom right (desktop) or full-width sticky bottom (mobile). Disable while submitting with a spinner inside the button.
- Autosave for settings where possible, with "Saved" feedback.

## Feedback
- Toasts bottom right (desktop) or above tab bar (mobile), auto dismiss 4 to 6s, undo for destructive actions.
- Confirm dialogs only for irreversible actions; type-to-confirm for deletes of important data.
- Every async view has loading (skeleton), empty (what + first action), error (what happened + retry) states.

## Dashboards
- Top: 3 to 4 KPI tiles with value, change and period. Then one main chart, then tables/lists.
- Use the `dataviz` approach for charts: one accent for the main series, muted for comparison.

## Theme
- Dark and light via tokens on `[data-theme]`, respect `prefers-color-scheme`, persist choice, no flash (inline script in `<head>`).
- Neon accent is for primary actions, active nav, focus and key data only.

## Onboarding
Checklist of 3 to 5 steps, progress shown, each step deep links to the action, dismissible.
