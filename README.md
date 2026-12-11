# Video Editing Portfolio

An Astro and TypeScript portfolio for video editing work. The project follows the execution plan in `PLAN.MD - Video Editing Portfolio.md`.

## Requirements

- Node.js 22.12.0 (see `.nvmrc`)
- pnpm 11.25.0

## Local development

```sh
pnpm install
pnpm dev
```

## Foundation checks

```sh
pnpm astro:check
pnpm typecheck
pnpm lint
pnpm build
```

Copy `.env.example` to `.env` and fill in credentials only after the corresponding Sanity and Cloudflare accounts are configured. Never commit `.env`.
