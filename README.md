# Hostinty gate fixture

A small pnpm + Turborepo monorepo used to test Hostinty's monorepo app picker.

- `apps/web`: Next.js app that uses the shared `@fixture/greeting` package
- `apps/api`: Node HTTP server (port 8080) that uses the same package
- `apps/standalone`: self-contained Node app with its own `package-lock.json` and no workspace dependencies (port 3000)
- `packages/greeting`: shared library (hidden in the picker by default)
