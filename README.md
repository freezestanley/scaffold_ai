# React Admin Platform Scaffold

Platform-grade React admin scaffold for a host shell, remote micro apps, local plugins, shared packages, and Storybook.

## Quick Start

- `pnpm install`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm e2e`
- `pnpm --filter @apps/storybook storybook`
- `pnpm --filter @apps/storybook build-storybook`

## CI Gates

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm e2e`
- `pnpm --filter @apps/storybook build-storybook`
- `pnpm validate:manifests`

## Local Dev Ports

- Host shell: `http://127.0.0.1:42173`
- System remote: `http://127.0.0.1:42174`
- Storybook: `http://127.0.0.1:46006`

## Workspace Commands

- `pnpm --filter @apps/host dev`
- `pnpm --filter @apps/micro-system dev`
- `pnpm --filter @apps/storybook storybook`
- `pnpm validate:manifests`
- `pnpm check:boundaries`
- `pnpm --filter @tooling/create-module run create -- remote-app my-module ./tmp/my-module`

## Workspace Layout

```text
apps/
packages/
tooling/
docs/
```

## Guides

- Architecture guide: [docs/architecture.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/architecture.md)
- Manifest contract guide: [docs/plugin-manifest.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/plugin-manifest.md)
- Local development guide: [docs/development.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/development.md)
- Release guide: [docs/release.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/release.md)

## Chinese Guides

- Chinese index: [docs/zh-CN/README.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/zh-CN/README.md)
- 项目说明: [docs/zh-CN/项目说明.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/zh-CN/项目说明.md)
- 使用手册: [docs/zh-CN/使用手册.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/zh-CN/使用手册.md)
- 发布指南: [docs/zh-CN/发布指南.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/zh-CN/发布指南.md)
- 使用案例: [docs/zh-CN/使用案例.md](/Users/za-stanlexu/Documents/work/za-aigc-platform-admin-static-rebuild/refactor/docs/zh-CN/使用案例.md)
