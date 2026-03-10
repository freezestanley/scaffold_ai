# Manifest Contract Guide

## Purpose

Every remote app or host-local plugin declares capabilities through a `manifest.ts`.

The manifest is not the final source of truth for platform visibility. It is an ability declaration consumed and pruned by the host.

## Required Fields

```ts
type Manifest = {
  name: string
  version: string
  exposes: {
    routes: string
  }
  capabilities: {
    menus: Array<{
      key: string
      title: string
      path?: string
    }>
    permissions: string[]
  }
  meta: {
    title: string
  }
}
```

## Validation Rules

`tooling/manifest-validator` currently enforces:

- `name` is required
- `version` is required
- `exposes.routes` is required
- `meta.title` is required
- `capabilities.menus` must be an array
- `capabilities.permissions` must be an array
- each menu item must include `key` and `title`

Run:

- `pnpm validate:manifests`

## Remote App Example

See [apps/micro-system/src/manifest.ts](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/apps/micro-system/src/manifest.ts).

This remote declares both:

- `system.home`
- `system.roles`

The host policy currently prunes `system.roles`, so only `System Home` is shown.

## Local Plugin Example

See [apps/host/src/plugins/local-plugin-demo/manifest.ts](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/apps/host/src/plugins/local-plugin-demo/manifest.ts).

Local plugins use the same contract shape so the host can treat all extensions consistently.

## Host Responsibilities

The host decides:

- whether a declared menu is visible
- whether a declared route is mounted
- whether declared permissions are available to the current user

The manifest declares capabilities. The host decides runtime access.
