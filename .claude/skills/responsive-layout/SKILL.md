---
name: responsive-layout
description: Device-responsive layout rules for desktop, long/tall screens, ultrawide, tablet and mobile, including a mobile-app style bottom navigation. Use whenever building or reviewing any page layout, navigation, grid, header or section that must work on every device.
---

# Responsive Layout

Every page must look designed on **mobile, tablet, laptop, desktop, ultrawide and long (tall) screens**. Build mobile first.

## Breakpoints
```css
/* mobile first */
@media (min-width: 480px)  { /* large phones */ }
@media (min-width: 768px)  { /* tablet portrait */ }
@media (min-width: 1024px) { /* tablet landscape, small laptop */ }
@media (min-width: 1280px) { /* desktop */ }
@media (min-width: 1536px) { /* large desktop */ }
@media (min-width: 1920px) { /* ultrawide: cap content, scale whitespace */ }
/* long screens (tall phones, portrait monitors) */
@media (min-aspect-ratio: 9/19), (min-height: 1100px) { /* let hero breathe, avoid huge empty gaps */ }
@media (max-height: 640px) and (orientation: landscape) { /* phone landscape: compact hero, hide bottom nav labels */ }
```
Tailwind equivalents: `sm md lg xl 2xl` plus custom `tall: { raw: '(min-height: 1100px)' }`.

## Rules
- Container: `width: min(100% - 2rem, 1280px); margin-inline: auto;` Increase side padding with `clamp()`.
- Use `100dvh` / `100svh`, never `100vh` alone (mobile URL bar jump).
- Hero height: `min-height: min(100svh, 900px)` so it does not stretch absurdly on long screens; content vertically centered.
- Fluid type and spacing with `clamp()`. No fixed pixel widths on content.
- Grids collapse: 12 col desktop, 8 col tablet, 4 col mobile. Bento grids reflow to one column with preserved visual order.
- Images: `max-width: 100%; height: auto;` with `width`/`height` attributes and `srcset`/`sizes`.
- Tables: wrap in `overflow-x: auto` or convert to stacked cards under 768px.
- No horizontal scroll at 320px width. Test 320, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920, 2560 and a 390x1000 tall viewport.
- Respect safe areas: `padding-bottom: env(safe-area-inset-bottom)`.
- Hover effects wrapped in `@media (hover: hover)` so touch devices do not get stuck states.

## Mobile navigation: app style
On screens under 768px the nav becomes a **mobile app layout**:
- **Compact top bar** (56px): logo left, one action right (search, account or CTA). Hides on scroll down, shows on scroll up.
- **Bottom tab bar** fixed to the bottom with 4 to 5 primary destinations, icon + short label (11px), active tab in the accent color with an indicator line.
- Secondary links go into a "More" tab that opens a **bottom sheet** (slides up, drag handle, backdrop, closes on swipe down/Escape/backdrop tap), not a full-screen hamburger overlay.
- Body gets `padding-bottom` equal to tab bar height + safe area so content is never hidden.

```html
<nav class="tabbar" aria-label="Primary">
  <a href="/" aria-current="page"><svg aria-hidden="true">...</svg><span>Home</span></a>
  <a href="/features"><svg aria-hidden="true">...</svg><span>Features</span></a>
  <a href="/pricing"><svg aria-hidden="true">...</svg><span>Pricing</span></a>
  <a href="/blog"><svg aria-hidden="true">...</svg><span>Blog</span></a>
  <button type="button" aria-haspopup="dialog" aria-controls="more-sheet"><svg aria-hidden="true">...</svg><span>More</span></button>
</nav>
```
```css
.tabbar { display: none; }
@media (max-width: 767px) {
  .site-nav-desktop { display: none; }
  .tabbar {
    position: fixed; inset: auto 0 0 0; z-index: 50;
    display: grid; grid-template-columns: repeat(5, 1fr);
    height: calc(64px + env(safe-area-inset-bottom));
    padding-bottom: env(safe-area-inset-bottom);
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(14px);
    border-top: 1px solid var(--line);
  }
  .tabbar a, .tabbar button {
    display: grid; place-items: center; gap: 2px; cursor: pointer;
    font-size: 11px; color: var(--muted); position: relative;
    background: none; border: 0;
  }
  .tabbar [aria-current="page"] { color: var(--accent); }
  .tabbar [aria-current="page"]::before {
    content: ""; position: absolute; top: 0; width: 24px; height: 2px; background: var(--accent);
  }
  body { padding-bottom: calc(64px + env(safe-area-inset-bottom)); }
}
```
Desktop nav: logo left, links center or right, one primary CTA button. Sticky with a subtle border/blur once scrolled.
