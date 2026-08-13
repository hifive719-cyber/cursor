# cursor

A starter web app used to establish and verify the Cloud Agent development environment.

It is a small **Task Tracker** built with [Vite](https://vite.dev), [React](https://react.dev), and TypeScript. You can add, complete, and delete tasks — enough of a real flow to prove the environment works end to end.

## Requirements

- Node.js 22 (matches the Cloud Agent base image)
- npm 10+

## Getting started

```bash
npm ci        # install exact, locked dependencies
npm run dev   # start the dev server on http://localhost:5173
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (host `0.0.0.0`, port `5173`). |
| `npm run build` | Type-check and build the production bundle into `dist/`. |
| `npm run preview` | Preview the production build on port `4173`. |
| `npm run typecheck` | Run the TypeScript compiler without emitting output. |
| `npm run lint` | Lint the codebase with [oxlint](https://oxc.rs). |

## Cloud Agent environment

The environment is defined in [`.cursor/environment.json`](.cursor/environment.json):

- `install`: `npm ci` — installs locked dependencies after checkout.
- `terminals.dev`: `npm run dev` — runs the dev server as a visible, long-lived process.
- `ports`: exposes the Vite dev server on port `5173`.
