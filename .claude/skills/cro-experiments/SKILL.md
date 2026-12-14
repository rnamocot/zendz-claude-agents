---
name: cro-experiments
description: Conversion rate optimization and A/B testing. Use when a page converts poorly, when reviewing a landing page, pricing page, signup or checkout funnel for conversion, or when planning and running experiments.
---

# Conversion Rate Optimization

## CRO audit (score each 1 to 5, fix lowest first)
1. **Clarity**: can a visitor say what it is, who it is for and why it is better in 5 seconds?
2. **Relevance**: does the page match the ad/keyword/email that brought them?
3. **Value**: outcome-focused headline, specific benefits, product visible.
4. **Proof**: real logos, testimonials with names and results, ratings, case studies, security badges near forms and payment.
5. **Friction**: fields count, steps, load speed, required account before value, confusing pricing.
6. **Anxiety**: guarantees, free trial terms, cancel anytime, privacy note under email fields.
7. **Action**: one primary CTA per view, verb + value text, visible on mobile without scrolling.

## Pricing page
3 plans max visible, recommended plan marked with a ribbon, monthly/annual toggle showing savings, feature comparison table, FAQ for objections, enterprise/contact option.

## Signup and checkout
Social sign-in options (branded buttons), email + password only, no credit card for trial when possible, progress indicator for multi-step, autofill and correct input types, inline errors.

## Experiments
- Hypothesis format: "Because [evidence], changing [element] for [audience] will improve [metric]."
- Test one meaningful change (headline, offer, layout, CTA), not button shades.
- Calculate sample size first; run full weeks; stop only at planned sample. Low traffic sites: make bold changes and compare periods instead of A/B tests.
- Tools: PostHog experiments, GrowthBook, Vercel/Edge middleware split.
- Log every test: hypothesis, variants, dates, result, decision.
