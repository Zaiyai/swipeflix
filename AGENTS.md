This is a Next.js web application. Prioritize responsive web patterns, performance, and accessibility on desktop, tablet and mobile browsers.

## Commands

Use `npm` (the project has a `package-lock.json`):

```bash
npm run dev        # start the dev server at http://localhost:3000
npm run build      # production build
npm run lint       # lint
npm run typecheck  # typecheck with tsc --noEmit
```

Run lint and typecheck before declaring any task done.

## Framework notes

- Check the `next` version in `package.json` and follow the matching docs at https://nextjs.org/docs. Do not rely on outdated API knowledge.
- Prefer Server Components by default. Add `"use client"` only where interactivity or browser APIs are needed (state, effects, event handlers, `window`/`document`).
- Docs: https://nextjs.org/docs/app

## Navigation & routing

- Use the App Router. Routes live in `src/app/` — every `page.tsx` is a route, and `layout.tsx` files define shared shells. Keep non-route code (components, hooks, utils, theme) outside `src/app/`.
- Navigate with `next/link` and `useRouter` from `next/navigation`; read query strings with `useSearchParams`.
- Docs: https://nextjs.org/docs/app/api-reference/file-conventions/page

## Styling & interaction

- Use Tailwind CSS with the centralized tokens in `src/theme/`, following [DESIGN.md](./DESIGN.md).
- Load fonts with `next/font` in `src/app/layout.tsx`; avoid extra font requests.
- Swipe and flip interactions use Pointer Events and CSS transforms. Keep them working with mouse, trackpad and touch.

## Rules

- Keep the UI responsive from narrow mobile widths up to desktop. This is a web app only; there are no platform-specific builds.
- Environment variables exposed to the browser must be prefixed with `NEXT_PUBLIC_`. Keep secrets (for example the TMDB API key) server-side.
- Keep the TMDB attribution visible wherever TMDB data or artwork appears.
