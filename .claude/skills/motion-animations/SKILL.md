---
name: motion-animations
description: Tasteful, performant animation and micro-interaction rules. Use whenever building any page or component, since every site should include animations: scroll reveals, hover states, hero background motion, page transitions, loading states. Covers timing, easing, reduced motion and GPU-safe properties.
---

# Motion and Animations

Always add animation, but make it **purposeful, fast and quiet**. Motion should guide attention, confirm actions and add depth, never delay content.

## Defaults
```css
:root {
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --dur-1: 150ms;  /* hover, press */
  --dur-2: 250ms;  /* toggles, menus */
  --dur-3: 500ms;  /* reveals */
  --dur-4: 800ms;  /* hero entrance */
}
```
- Animate only `transform`, `opacity`, `filter` (sparingly), `clip-path`. Never `width`, `height`, `top`, `left`, `margin`.
- Max 8 to 16px travel on reveals. Stagger children 60 to 80ms, max 6 items.
- Everything wrapped in `@media (prefers-reduced-motion: no-preference)` or disabled under `reduce`.

## Required animation set for a site
1. **Hero entrance**: heading, sub, CTAs fade-up in sequence; visual scales from .98.
2. **Hero background**: animated grid drift, slow gradient mesh, or particle/line field (canvas, paused when off-screen via IntersectionObserver).
3. **Scroll reveals**: sections fade-up once when 15% visible.
4. **Hover**: buttons lift 1px + accent glow; cards border shifts to accent and image scales 1.03; links underline grows from left.
5. **Press**: `transform: scale(.98)` on `:active`.
6. **Nav**: sticky header gets border + blur after scroll; mobile bottom sheet slides up with spring easing.
7. **Counters / numbers** count up when visible (only for real data).
8. **Loading**: skeleton shimmer, never spinners for content areas.

## Scroll reveal (no library)
```html
<style>
@media (prefers-reduced-motion: no-preference) {
  [data-reveal] { opacity: 0; transform: translateY(12px); transition: opacity var(--dur-3) var(--ease-out), transform var(--dur-3) var(--ease-out); transition-delay: calc(var(--i, 0) * 70ms); }
  [data-reveal].is-in { opacity: 1; transform: none; }
}
</style>
<script>
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
</script>
```
React: prefer `motion` (Framer Motion) with `whileInView` + `viewport={{ once: true }}` and `useReducedMotion()`. Lazy load heavy animation libs (GSAP, Lottie, three.js) only on the sections that need them.

## Do not
- Do not animate content above the fold so slowly that LCP suffers (entrance under 800ms, content visible without JS).
- No infinite bouncing arrows, pulsing badges or blinking dots.
- No parallax that causes jank on mobile. No scroll-jacking.
- Do not hide content with `opacity: 0` if JS fails: add the `.js` class to `<html>` first and scope reveal styles to `.js [data-reveal]`.
