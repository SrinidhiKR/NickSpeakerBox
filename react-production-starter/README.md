# react-production-starter

React, TypeScript, Vite, React Router, Redux Toolkit (with RTK Query), Vitest.

Requires Node 22.22 or later.

## Commands

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm install`       | Install dependencies                           |
| `npm run dev`       | Development server                             |
| `npm test`          | Run tests once                                 |
| `npm run format`    | Format the code                                |
| `npm run check`     | Format check, lint, tests and production build |
| `npm run build`     | Type-check and build into `dist/`              |
| `npm run preview`   | Serve the built `dist/` locally                |

## Structure

```
src/
  app/         store, API base, typed hooks, routes
  components/  shared UI
  config/      environment variables
  lib/         utilities (error reporting)
  pages/       one component per route
  test/        test setup
```

Put each business feature in `src/features/<name>/`.

## Configuration

Copy `.env.example` to `.env.local`. `VITE_` variables are fixed at build time
and visible to anyone who loads the app, so never store secrets in them.

## Deploying

`npm run build` produces static files in `dist/`. On your host:

- Serve `index.html` for any unknown path, or reloading a route returns 404.
- Cache `assets/*` for a long time (file names are hashed); do not cache `index.html`.
- Set security headers, including a Content-Security-Policy.

## Before going live

- Replace "My App" and the page title in `index.html`.
- Connect `src/lib/reportError.ts` to an error monitoring service.
- Point `VITE_API_URL` at your API.
