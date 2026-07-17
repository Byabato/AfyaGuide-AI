# Contributing

AfyaGuide AI is currently a focused student portfolio project. Changes should
preserve the product contract in `docs/product-scope.md` and the accepted
architecture decisions in `docs/decisions/`.

## Local checks

Run these before proposing a change:

```text
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:python
```

End-to-end tests additionally install a Playwright browser with
`pnpm exec playwright install chromium` and run with `pnpm test:e2e`.

Do not commit `.env` files. Start from `.env.example` and use local secrets.
