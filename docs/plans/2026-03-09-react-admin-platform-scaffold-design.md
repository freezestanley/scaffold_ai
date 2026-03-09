# React Admin Platform Scaffold Design

## Goal

Plan a React-based platform scaffold for admin systems with these constraints:

- Platform-grade architecture
- `pnpm monorepo`
- `TypeScript`
- `Ant Design`
- `Tailwind CSS`
- `Zustand`
- Host-level governance plus sub-app autonomy
- Support both unified release and independently deployed remote apps
- Include `Storybook` as a standard capability

## Non-Goals

- No micro-frontend framework migration plan for legacy `umi` or `qiankun` apps
- No SSR or public marketing site support
- No native mobile or desktop shell support
- No low-code runtime in the first version

## Constraints Confirmed

- Product type: admin platform
- Complexity target: platform-level
- Base architecture: `Monorepo + micro-frontend + pluginized host`
- Release model: support both unified release and independently deployed apps
- Priority: host governance and sub-app autonomy are both first-class
- Existing tech constraints: `TypeScript`, `pnpm`, `Ant Design`, `Tailwind CSS`, `Zustand`
- Menu and permission model: sub-app declares capabilities, host combines them with backend policy and performs final pruning
- Standalone dev support: sub-apps can run partially standalone, but shell capabilities still depend on host services

## Recommended Architecture

Choose a hybrid platform shell:

- A strong host app owns authentication, layout, menu assembly, permission pruning, theme, observability, and runtime orchestration
- Remote micro apps are loaded through Module Federation
- Lightweight extensions can stay inside the host as local plugins instead of becoming remote apps
- A shared SDK defines the manifest, lifecycle, and host context contract

This avoids two common failures:

- A fake platform where the host is just a loader with no governance
- Overusing micro-frontends for small features that should remain local plugins

## Repository Structure

```text
.
├─ apps/
│  ├─ host/
│  ├─ micro-dashboard/
│  ├─ micro-system/
│  └─ storybook/
├─ packages/
│  ├─ plugin-sdk/
│  ├─ ui/
│  ├─ request/
│  ├─ auth/
│  ├─ shared-types/
│  ├─ shared-utils/
│  ├─ tailwind-config/
│  ├─ tsconfig/
│  └─ eslint-config/
├─ tooling/
│  ├─ create-module/
│  ├─ manifest-validator/
│  └─ scripts/
├─ docs/
└─ pnpm-workspace.yaml
```

### Layer Responsibilities

`apps/host`

- Platform shell only
- Login, session bootstrap, layout, navigation, plugin registry, remote loader, monitoring, theme, and app-level exception handling
- Must not accumulate business-domain pages

`apps/micro-*`

- One bounded business domain per app
- Own their routes, pages, domain services, and local stores
- Depend only on stable shared packages and the plugin SDK contract

`apps/storybook`

- Visual documentation for `packages/ui`
- Contract playground for plugin SDK and mock host context
- Validation surface for theme tokens, permission states, and host-provided APIs

`packages/plugin-sdk`

- Defines manifest schema
- Defines host context interface
- Provides helpers for plugin registration, route declaration, capability typing, and host mocks

`packages/ui`

- Shared visual primitives and business compositions based on `Ant Design`
- Tailwind-enabled layout wrappers and design-token bridge
- Must expose platform-approved abstractions instead of raw component sprawl

`packages/request`

- Shared HTTP client, interceptors, token injection, error normalization, and mock adapters

`packages/auth`

- Session model, role/tenant helpers, permission predicates, and route-guard utilities

`tooling/*`

- Module generators
- Manifest validation
- Dependency-boundary enforcement
- CI and release scripts

## Runtime Contract

Each remote micro app exposes a `manifest.ts` and route entry module.

```ts
export type MicroAppManifest = {
  name: string
  version: string
  remoteEntry?: string
  exposes: {
    routes: string
    bootstrap?: string
  }
  capabilities: {
    menus: MenuCapability[]
    permissions: string[]
    features?: string[]
  }
  meta: {
    title: string
    order?: number
    icon?: string
  }
}
```

### Contract Rules

- Sub-apps declare capabilities, not final menu truth
- Host fetches backend policy and performs final pruning
- Host controls whether a sub-app is mounted, visible, and routable
- Business routes are namespaced under explicit prefixes such as `/system/*`
- Platform routes remain host-owned

## Host Context

The host injects a stable runtime context into sub-apps:

```ts
export type HostAppContext = {
  user: CurrentUser
  permissions: string[]
  getToken: () => string | null
  request: RequestInstance
  navigate: (to: string) => void
  eventBus: EventBus
  theme: ThemeTokens
}
```

### State Boundaries

- `Zustand` is app-local by default
- Cross-app state should use host context, event bus, or explicit query APIs
- No platform-wide mutable mega-store

## Engineering Stack

- Build: `Vite`
- Federation: `@module-federation/vite`
- UI base: `Ant Design`
- Utility styling: `Tailwind CSS`
- State: `Zustand`
- Routing: `react-router`
- Tests: `Vitest`, `React Testing Library`, `Playwright`
- Quality: `ESLint` or `Biome`
- Release: `Changesets`

### Styling Policy

- `Ant Design` owns dense business widgets such as forms, tables, trees, and modals
- `Tailwind CSS` is used for layout, spacing, and shell-level composition
- Theme tokens are owned by the host and shared through packages
- Sub-apps may extend locally but must not define competing global token systems

### Shared Dependency Policy

The host governs shared singleton versions for:

- `react`
- `react-dom`
- `react-router`
- `zustand`
- `antd`

This is required to avoid duplicate runtimes, context breakage, and bundle fragmentation.

## Development Modes

The scaffold should support three workflows:

1. Host-linked development
Run host plus selected remote apps for realistic platform integration.

2. Partial standalone development
Run a remote app with mocked host context for page and service work.

3. Full integration development
Run host plus all core apps for integration testing and regression verification.

## Storybook Role

`Storybook` is a required platform tool, not an optional component gallery.

It should support:

- `packages/ui` component documentation
- Permission and theme-state demos
- Mocked host context for plugin SDK validation
- Contract smoke tests for local plugins and shell-aware components

This gives the platform a fast validation surface without booting the full host every time.

## Governance and Tooling

The first scaffold version should include:

- A generator for new remote apps
- A generator for local host plugins
- A generator for new shared packages
- Manifest validation in CI
- Dependency-boundary linting
- `changesets` for shared package versioning
- Remote app registration strategy for mixed unified and independent release models
- Docs for architecture, contracts, and release flow

## Starter Templates

The scaffold should ship with four templates:

1. `host`
2. `micro-dashboard`
3. `micro-system`
4. `local-plugin-demo`

This makes the scaffold immediately usable instead of shipping an empty shell.

## Risks

- Shared dependency drift across remote apps
- Weak manifest governance leading to runtime breakage
- Host package becoming a dumping ground for domain code
- UI duplication if raw `antd` usage is not normalized through shared packages
- Overusing remote apps where local plugins would be simpler

## Acceptance Criteria

The scaffold is considered successful when it can:

- Run a host and at least two remote apps in local development
- Load a remote app through federation with host-controlled permissions
- Support a local plugin inside the host without federation
- Build shared packages and Storybook successfully
- Generate a new remote app from tooling with a valid manifest
- Enforce dependency and contract rules in CI

