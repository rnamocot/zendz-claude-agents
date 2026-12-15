---
name: frontend-architecture
description: Front-end architecture for large web apps: rendering strategy, server state and data fetching, client state, component library and design tokens, Storybook, forms, error boundaries, real-time updates, large lists, internationalization (i18n) and file uploads. Use when structuring a React/Next.js/Vue/Svelte app beyond a few pages or when the UI codebase is growing.
---

# Front-End Architecture

## Rendering
- Marketing and content: static/ISR. App shell: server components for data loading, client components only where interactive.
- Push `"use client"` to the leaves. Keep heavy libraries out of shared layouts.
- Route-level code splitting; lazy load modals, editors, charts, maps.

## State: pick the right home
| State | Home |
|---|---|
| Server data (lists, records) | TanStack Query / SWR, or server components + server actions |
| URL state (filters, tabs, pagination, search) | search params (`nuqs`) so it is shareable and survives reload |
| Form state | React Hook Form + zod resolver (shared schema with server) |
| Global UI state (sidebar, theme, command palette) | Zustand or context, small |
| Real-time shared state | server events into the query cache |
Never copy server data into a global store. Use query keys with tenant + params, optimistic updates with rollback, and invalidate on mutation.

## Component library
- `packages/ui` (or `components/ui`): primitives built on Radix / React Aria (or shadcn/ui as a starting point), styled with design tokens from `design-system`.
- Tokens as CSS variables (color, space, radius, type, motion), themed via `[data-theme]`.
- Every component: variants via `cva`/props, accessible by default, documented in **Storybook** with states (default, hover, focus, disabled, loading, error, long text, RTL).
- Visual regression on Storybook (Chromatic or Playwright screenshots) for the UI package.

## Errors and loading
- Error boundaries per route segment and around risky widgets; friendly fallback + retry + error reported to Sentry.
- Suspense boundaries with skeletons matching final layout (no CLS).

## Large data
- Virtualize long lists and tables (TanStack Virtual) over ~200 rows.
- Server-side pagination, sorting and filtering; debounce search input 250ms.
- Web Workers for heavy client computation.

## Real-time
- Choose by need: polling (simple, low frequency), Server-Sent Events (server to client updates), WebSockets (two-way, presence, collaboration). Managed options: Pusher, Ably, Supabase Realtime, Liveblocks, PartyKit.
- Authenticate channels per tenant, reconnect with backoff, merge events into the query cache, show connection status only when offline.

## Internationalization (i18n)
- `next-intl`, `react-i18next` or framework equivalent. Message keys, never string concatenation; ICU plurals and selects.
- Locale in URL (`/en`, `/fil`) for public pages with `hreflang`; user preference for app.
- Format dates, numbers and currency with `Intl` per locale; store UTC, display in user timezone.
- Support text expansion (+30%) and RTL with logical CSS properties (`margin-inline-start`).

## Uploads and media
Direct-to-storage uploads with presigned URLs (S3, R2, Supabase Storage), progress UI, type and size validation on both sides, images served through an image CDN with resizing.

## Folder conventions
`features/<name>/{components,hooks,api,schema}` for feature code, `components/ui` for primitives. No feature imports another feature's internals.
