---
name: brand-identity
description: Brand identity foundations for new products and sites. Use when creating or refreshing a brand, logo usage, color palette, typography pairing, voice and tone, favicon set, OG/social images or a brand guide page.
---

# Brand Identity

## Deliverables for a new brand
1. **Positioning line**: for [audience] who [need], [brand] is the [category] that [key benefit].
2. **Two-tone palette**: base (tone A) + accent (tone B) + neutrals scale (50 to 950) + semantic (success, warning, danger) tuned to sit next to the accent. Check contrast on both dark and light.
3. **Type pairing**: heading + body (max 2 families) with a type scale.
4. **Logo usage**: wordmark + symbol, SVG, clear space, minimum size, light/dark versions, monochrome version.
5. **Voice**: 3 traits with do/do not examples (for example "clear, not clever").
6. **Asset set**: `favicon.ico` (32), `icon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, maskable icon, OG image template 1200x630, social avatars 400x400, social banners (X 1500x500, LinkedIn 1584x396).

## Rules
- Brand tokens live in one file (`tokens.css` or Tailwind theme) and every component reads from them.
- Never stretch, recolor or add effects to logos. Third-party brand marks follow their own guidelines (simple-icons).
- OG images: brand mark, page title, one visual, accent color, readable at small size. Generate per page with `next/og` or Satori where possible.
- Keep the voice consistent across site, emails, errors and social.
