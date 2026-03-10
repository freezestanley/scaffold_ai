# Local Development Guide

## Install

```bash
pnpm install
```

## Start Individual Surfaces

Host shell:

```bash
pnpm --filter @apps/host dev
```

Remote app:

```bash
pnpm --filter @apps/micro-system dev
```

Storybook:

```bash
pnpm --filter @apps/storybook storybook
```

## Validation Commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm --filter @apps/storybook build-storybook
pnpm e2e
```

## Generator Examples

Generate a remote app skeleton:

```bash
pnpm --filter @tooling/create-module run create -- remote-app billing ./tmp/billing
```

Generate a local plugin skeleton:

```bash
pnpm --filter @tooling/create-module run create -- local-plugin alerts ./tmp/alerts
```

## Port Map

- host: `42173`
- remote: `42174`
- Storybook: `46006`

## Notes

- Playwright starts host, remote, and Storybook automatically through `playwright.config.ts`
- the host currently consumes the remote app through federated route loading
- menu pruning is controlled by the mock backend policy in [backend-policy.ts](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/apps/host/src/app/mocks/backend-policy.ts)
