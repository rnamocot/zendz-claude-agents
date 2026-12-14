---
name: marketing-homepage
description: Structure and copy for a marketing-ready, conversion-focused homepage or landing page. Use whenever building or redesigning a homepage, landing page, product page or pricing page. Covers section order, hero, social proof, CTAs, copywriting rules and conversion tracking hooks.
---

# Marketing-Ready Homepage

The homepage must be ready to send paid traffic to on day one: clear offer, proof, and one obvious action.

## Section blueprint (adapt, do not copy blindly)
1. **Nav**: logo, 4 to 5 links, one primary CTA. Mobile: app-style bottom tab bar (see `responsive-layout`).
2. **Hero**: h1 with the outcome the customer gets (not the feature), one supporting sentence (max 25 words), primary CTA + secondary CTA, real product visual, animated grid/motion background, small trust line under CTAs (for example "No credit card required").
3. **Social proof strip**: real customer logos (branded, monochrome) or a rating with source.
4. **Problem to outcome**: what changes for the customer, in their words.
5. **Features as benefits**: bento grid with varied tile sizes, each tile shows the product doing the thing (screenshot, mini demo, animation). Not three identical icon cards.
6. **How it works**: 3 steps, numbered, with visuals.
7. **Testimonials**: name, role, company, photo, specific result. No fake quotes.
8. **Pricing preview or plans**: highlighted plan uses a ribbon label ("Most popular"), not a pill.
9. **FAQ**: 5 to 8 real objections, accordion with `<details>`, `FAQPage` schema.
10. **Final CTA band**: tone-B (accent) background, one heading, one button.
11. **Footer**: current year (dynamic), sitemap links, legal, branded social icons, newsletter optional.

## Copy rules
- Headline formula: outcome + for whom + without pain. Under 10 words when possible.
- Specific beats clever: numbers, time saved, named integrations.
- CTA text is a verb + value: "Start free trial", "Get the template", "Book a demo". Never "Submit" or "Learn more" alone.
- No em dashes. No "unlock, elevate, seamless, supercharge, revolutionize, game-changer, cutting-edge, in today's fast-paced world".
- Read level grade 7 to 9. Short paragraphs (max 3 lines on desktop).
- Use placeholder content clearly marked `[TODO: real testimonial]` instead of inventing customers, stats or logos.

## Conversion essentials
- Primary CTA visible above the fold on every device and repeated every 2 to 3 sections.
- Forms: minimum fields, inline validation, clear success state, rate limited server side, honeypot.
- Analytics hooks: `data-track="hero_cta"` attributes on CTAs; events for signup start/complete. Privacy-friendly analytics by default (Plausible, Umami, Vercel Analytics) unless told otherwise; cookie consent if using tracking cookies.
- Legal pages linked in footer: Privacy, Terms, Cookies (if applicable).
- OG image designed for sharing (brand, headline, product visual).
