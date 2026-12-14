---
name: accessibility
description: WCAG 2.2 AA accessibility rules for websites and apps. Use whenever building or reviewing UI components, forms, navigation, modals, colors, animations or images. Accessibility also feeds SEO and Lighthouse scores.
---

# Accessibility (WCAG 2.2 AA)

- **Semantic HTML first**: `button` for actions, `a href` for navigation, landmarks (`header nav main footer`), lists for lists.
- **Keyboard**: everything reachable and operable with Tab/Shift+Tab/Enter/Space/Escape. Logical order. Skip link "Skip to content" as first focusable element.
- **Focus**: visible `:focus-visible` ring (accent, 2px, offset 2px). Never `outline: none` without replacement. Focus not obscured by sticky header or bottom tab bar (`scroll-padding-top`, `scroll-padding-bottom`).
- **Contrast**: 4.5:1 text, 3:1 large text, icons and UI borders. Check neon accent on dark backgrounds and dark ink on accent buttons.
- **Images**: meaningful `alt`; decorative `alt=""` and icons `aria-hidden="true"`. Icon-only buttons need `aria-label`.
- **Forms**: visible `<label>` for every input, errors linked with `aria-describedby`, `aria-invalid`, correct `type`, `autocomplete` and `inputmode`. Inputs at least 16px to avoid iOS zoom.
- **Modals / bottom sheets**: `role="dialog"`, `aria-modal="true"`, labelled, focus trapped, Escape closes, focus returns to trigger. Prefer native `<dialog>`.
- **Menus / tabs / accordions**: correct ARIA pattern or native `<details>`. `aria-expanded`, `aria-controls`, `aria-current="page"` on active nav.
- **Motion**: honor `prefers-reduced-motion`. No flashing more than 3 per second. Auto-playing carousels have pause.
- **Target size**: 24x24 minimum (WCAG 2.2), aim 44x44.
- **Language**: `lang` on `<html>`, page `<title>` unique.
- Test: keyboard walkthrough, Lighthouse a11y 95+, axe DevTools, zoom to 200%, screen reader spot check.
