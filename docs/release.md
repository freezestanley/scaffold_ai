# Release Guide

## Versioning

Shared packages use Changesets.

Relevant commands:

```bash
pnpm changeset
pnpm version-packages
```

## Release Modes

This scaffold is designed for two release modes:

1. Unified release
   The host and selected remotes are built and shipped together.

2. Independent remote release
   A remote app can publish a new `remoteEntry.js` separately while the host remains stable.

## CI Expectations

CI should run:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm --filter @apps/storybook build-storybook`
- `pnpm validate:manifests`
- `pnpm e2e`

## Remote Publishing Notes

When independently releasing a remote app:

- keep the exposed module names stable
- keep shared dependency strategy aligned with the host
- avoid breaking `manifest` shape without coordinating host support

## Boundary Rules

The workspace enforces dependency boundaries through [dependency-cruiser.cjs](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/dependency-cruiser.cjs).

Current rules block:

- direct app-to-app source imports
- package or tooling imports from app internals
