# Project: AIDEV-TEST

A small Express.js HTTP API to read/write directories in the file system	

## Purpose

It's just an API to
- read files from a directory
- write content to a file

## Tech stack

- **Language:** TypeScript
- **Runtime:** Node.js 
- **Web framework:** React
- **Testing:** Vitest + Supertest
- **Linting:** ESLint (flat config, `@typescript-eslint`)

## Project layout



## Testing conventions

- Use **Vitest** (`vitest run`) + **Supertest** for HTTP-level tests.
- `NODE_ENV=test` is set by Vitest; the server only auto-listens when it is
  not `test`, so tests import `app` and hit it via Supertest.
- For every new route or behaviour, add:
  - one happy-path test,
  - at least one error/edge case test.
- Test files live alongside source (`*.test.ts`).

## Scripts

```bash
npm run dev          # run with tsx watch
npm run build        # tsc compile to dist/
npm start            # node dist/index.js
npm test             # vitest run
npm run lint         # eslint src
```

## Out of scope (for this repo)

- Databases, ORMs, authentication — keep features self-contained unless the
  issue explicitly introduces them.
- Complex build pipelines — stick with `tsc` + `tsx`.
- Frontend code — this is a backend-only project.

