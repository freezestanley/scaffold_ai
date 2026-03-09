# React Admin Platform Scaffold Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a platform-grade React admin scaffold with a host shell, remote micro apps, local plugins, shared packages, Storybook, and release/governance tooling.

**Architecture:** Use a `pnpm` monorepo with a strong host app, federated remote apps, a shared plugin SDK, and platform-owned UI/auth/request packages. Keep host governance centralized while preserving remote app autonomy through manifest-driven contracts and namespaced routing.

**Tech Stack:** `TypeScript`, `pnpm`, `Vite`, `@module-federation/vite`, `React`, `react-router`, `Ant Design`, `Tailwind CSS`, `Zustand`, `Vitest`, `React Testing Library`, `Playwright`, `Storybook`, `Changesets`

---

### Task 1: Initialize Workspace Foundation

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `tsconfig.base.json`
- Create: `.gitignore`
- Create: `.editorconfig`
- Create: `.npmrc`
- Create: `README.md`
- Create: `packages/tsconfig/package.json`
- Create: `packages/tsconfig/base.json`
- Create: `packages/eslint-config/package.json`
- Create: `packages/eslint-config/base.js`

**Step 1: Write the failing test**

Create `README.md` acceptance section with these initial checks:

```md
- `pnpm install`
- `pnpm lint`
- `pnpm typecheck`
```

**Step 2: Run test to verify it fails**

Run: `pnpm lint`
Expected: FAIL because workspace and scripts do not exist yet.

**Step 3: Write minimal implementation**

Create a workspace root with scripts:

```json
{
  "name": "react-admin-platform-scaffold",
  "private": true,
  "packageManager": "pnpm@10",
  "scripts": {
    "lint": "pnpm -r lint",
    "typecheck": "pnpm -r typecheck",
    "test": "pnpm -r test",
    "build": "pnpm -r build"
  }
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm install`
Expected: workspace installs without package-manager or workspace resolution errors.

**Step 5: Commit**

```bash
git add package.json pnpm-workspace.yaml tsconfig.base.json .gitignore .editorconfig .npmrc README.md packages/tsconfig packages/eslint-config
git commit -m "chore: initialize monorepo foundation"
```

### Task 2: Add Shared Contracts and Utility Packages

**Files:**
- Create: `packages/shared-types/package.json`
- Create: `packages/shared-types/src/index.ts`
- Create: `packages/shared-utils/package.json`
- Create: `packages/shared-utils/src/index.ts`
- Create: `packages/plugin-sdk/package.json`
- Create: `packages/plugin-sdk/src/manifest.ts`
- Create: `packages/plugin-sdk/src/host-context.ts`
- Create: `packages/plugin-sdk/src/index.ts`
- Create: `packages/plugin-sdk/src/__tests__/manifest.test.ts`

**Step 1: Write the failing test**

Add `packages/plugin-sdk/src/__tests__/manifest.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { defineManifest } from "../manifest"

describe("defineManifest", () => {
  it("returns the manifest unchanged for a valid config", () => {
    const manifest = defineManifest({
      name: "micro-system",
      version: "0.0.1",
      exposes: { routes: "./routes" },
      capabilities: { menus: [], permissions: [] },
      meta: { title: "System" }
    })

    expect(manifest.name).toBe("micro-system")
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @platform/plugin-sdk test`
Expected: FAIL because `defineManifest` and the package do not exist yet.

**Step 3: Write minimal implementation**

Add manifest and host context primitives:

```ts
export function defineManifest<T>(manifest: T): T {
  return manifest
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @platform/plugin-sdk test`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add packages/shared-types packages/shared-utils packages/plugin-sdk
git commit -m "feat: add shared contracts and plugin sdk"
```

### Task 3: Build UI, Auth, Request, and Tailwind Base Packages

**Files:**
- Create: `packages/ui/package.json`
- Create: `packages/ui/src/index.ts`
- Create: `packages/ui/src/components/AppShell.tsx`
- Create: `packages/ui/src/components/PermissionButton.tsx`
- Create: `packages/ui/src/components/__tests__/PermissionButton.test.tsx`
- Create: `packages/request/package.json`
- Create: `packages/request/src/index.ts`
- Create: `packages/auth/package.json`
- Create: `packages/auth/src/index.ts`
- Create: `packages/tailwind-config/package.json`
- Create: `packages/tailwind-config/tailwind-preset.ts`

**Step 1: Write the failing test**

Create `packages/ui/src/components/__tests__/PermissionButton.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { PermissionButton } from "../PermissionButton"

describe("PermissionButton", () => {
  it("hides children when the permission is missing", () => {
    render(
      <PermissionButton allowed={false}>
        Delete
      </PermissionButton>
    )

    expect(screen.queryByText("Delete")).toBeNull()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @platform/ui test`
Expected: FAIL because the component and package do not exist yet.

**Step 3: Write minimal implementation**

Add a simple permission-aware wrapper:

```tsx
export function PermissionButton(props: { allowed: boolean; children: React.ReactNode }) {
  if (!props.allowed) return null
  return <>{props.children}</>
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @platform/ui test`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add packages/ui packages/request packages/auth packages/tailwind-config
git commit -m "feat: add platform base packages"
```

### Task 4: Bootstrap the Host App Shell

**Files:**
- Create: `apps/host/package.json`
- Create: `apps/host/index.html`
- Create: `apps/host/vite.config.ts`
- Create: `apps/host/tailwind.config.ts`
- Create: `apps/host/src/main.tsx`
- Create: `apps/host/src/app/App.tsx`
- Create: `apps/host/src/app/router.tsx`
- Create: `apps/host/src/app/providers.tsx`
- Create: `apps/host/src/app/registry.ts`
- Create: `apps/host/src/app/__tests__/router.test.tsx`

**Step 1: Write the failing test**

Create `apps/host/src/app/__tests__/router.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import { AppRouter } from "../router"

describe("AppRouter", () => {
  it("renders the platform workbench route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRouter />
      </MemoryRouter>
    )

    expect(screen.getByText("Platform Workbench")).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/host test`
Expected: FAIL because the host app router does not exist yet.

**Step 3: Write minimal implementation**

Add a root route and layout shell:

```tsx
export function AppRouter() {
  return <div>Platform Workbench</div>
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/host test`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add apps/host
git commit -m "feat: bootstrap host shell"
```

### Task 5: Add Manifest Registry and Permission Pruning in Host

**Files:**
- Modify: `apps/host/src/app/registry.ts`
- Create: `apps/host/src/app/permissions.ts`
- Create: `apps/host/src/app/__tests__/registry.test.ts`
- Create: `apps/host/src/app/mocks/backend-policy.ts`

**Step 1: Write the failing test**

Create `apps/host/src/app/__tests__/registry.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { buildVisibleMenus } from "../registry"

describe("buildVisibleMenus", () => {
  it("keeps only menus allowed by backend policy", () => {
    const result = buildVisibleMenus(
      [{ key: "system.users", title: "Users" }],
      ["system.users"]
    )

    expect(result).toHaveLength(1)
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/host test -- registry`
Expected: FAIL because `buildVisibleMenus` does not exist yet.

**Step 3: Write minimal implementation**

Add a pruning helper:

```ts
export function buildVisibleMenus(menus: { key: string }[], allowed: string[]) {
  return menus.filter((menu) => allowed.includes(menu.key))
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/host test -- registry`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add apps/host/src/app/registry.ts apps/host/src/app/permissions.ts apps/host/src/app/__tests__/registry.test.ts apps/host/src/app/mocks/backend-policy.ts
git commit -m "feat: add host capability pruning"
```

### Task 6: Add the First Remote Micro App

**Files:**
- Create: `apps/micro-system/package.json`
- Create: `apps/micro-system/index.html`
- Create: `apps/micro-system/vite.config.ts`
- Create: `apps/micro-system/src/main.tsx`
- Create: `apps/micro-system/src/routes.tsx`
- Create: `apps/micro-system/src/manifest.ts`
- Create: `apps/micro-system/src/pages/SystemHome.tsx`
- Create: `apps/micro-system/src/__tests__/manifest.test.ts`

**Step 1: Write the failing test**

Create `apps/micro-system/src/__tests__/manifest.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { manifest } from "../manifest"

describe("micro-system manifest", () => {
  it("declares a namespaced menu key", () => {
    expect(manifest.capabilities.menus[0]?.key).toBe("system.home")
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/micro-system test`
Expected: FAIL because the micro app does not exist yet.

**Step 3: Write minimal implementation**

Add a minimal manifest:

```ts
export const manifest = {
  name: "micro-system",
  version: "0.0.1",
  exposes: { routes: "./src/routes.tsx" },
  capabilities: {
    menus: [{ key: "system.home", title: "System Home", path: "/system" }],
    permissions: []
  },
  meta: { title: "System" }
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/micro-system test`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add apps/micro-system
git commit -m "feat: add system remote app"
```

### Task 7: Wire Module Federation Between Host and Remote App

**Files:**
- Modify: `apps/host/vite.config.ts`
- Modify: `apps/host/src/app/registry.ts`
- Modify: `apps/micro-system/vite.config.ts`
- Create: `apps/host/src/app/remote-loader.ts`
- Create: `apps/host/src/app/__tests__/remote-loader.test.ts`

**Step 1: Write the failing test**

Create `apps/host/src/app/__tests__/remote-loader.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { normalizeRemoteName } from "../remote-loader"

describe("normalizeRemoteName", () => {
  it("returns a safe federation key", () => {
    expect(normalizeRemoteName("micro-system")).toBe("micro_system")
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/host test -- remote-loader`
Expected: FAIL because the loader utility does not exist yet.

**Step 3: Write minimal implementation**

Add the smallest remote-name normalizer:

```ts
export function normalizeRemoteName(name: string) {
  return name.replaceAll("-", "_")
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/host test -- remote-loader`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add apps/host/vite.config.ts apps/host/src/app/registry.ts apps/host/src/app/remote-loader.ts apps/host/src/app/__tests__/remote-loader.test.ts apps/micro-system/vite.config.ts
git commit -m "feat: wire host and remote through federation"
```

### Task 8: Add a Local Plugin Template to the Host

**Files:**
- Create: `apps/host/src/plugins/local-plugin-demo/index.tsx`
- Create: `apps/host/src/plugins/local-plugin-demo/manifest.ts`
- Create: `apps/host/src/plugins/local-plugin-demo/__tests__/manifest.test.ts`
- Modify: `apps/host/src/app/registry.ts`

**Step 1: Write the failing test**

Create `apps/host/src/plugins/local-plugin-demo/__tests__/manifest.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { manifest } from "../manifest"

describe("local plugin manifest", () => {
  it("declares the plugin as host-local", () => {
    expect(manifest.meta.title).toBe("Local Plugin Demo")
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/host test -- local-plugin-demo`
Expected: FAIL because the plugin template does not exist yet.

**Step 3: Write minimal implementation**

Add a host-local manifest and entry component:

```ts
export const manifest = {
  name: "local-plugin-demo",
  version: "0.0.1",
  exposes: { routes: "local" },
  capabilities: { menus: [], permissions: [] },
  meta: { title: "Local Plugin Demo" }
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/host test -- local-plugin-demo`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add apps/host/src/plugins/local-plugin-demo apps/host/src/app/registry.ts
git commit -m "feat: add local plugin template"
```

### Task 9: Add Storybook as Platform Validation Surface

**Files:**
- Create: `apps/storybook/package.json`
- Create: `apps/storybook/.storybook/main.ts`
- Create: `apps/storybook/.storybook/preview.ts`
- Create: `apps/storybook/src/stories/PermissionButton.stories.tsx`
- Create: `apps/storybook/src/stories/HostContextDecorator.tsx`
- Create: `apps/storybook/src/stories/PluginManifest.stories.tsx`

**Step 1: Write the failing test**

Document expected commands in `README.md`:

```md
- `pnpm --filter @apps/storybook storybook`
- `pnpm --filter @apps/storybook build-storybook`
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @apps/storybook build-storybook`
Expected: FAIL because the Storybook app does not exist yet.

**Step 3: Write minimal implementation**

Add Storybook with host-context decorators and at least two stories:

```tsx
export const Allowed = {
  args: { allowed: true, children: "Delete" }
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @apps/storybook build-storybook`
Expected: PASS and output a static Storybook build.

**Step 5: Commit**

```bash
git add apps/storybook README.md
git commit -m "feat: add storybook for platform validation"
```

### Task 10: Add Tooling Generators and Manifest Validation

**Files:**
- Create: `tooling/create-module/package.json`
- Create: `tooling/create-module/src/index.ts`
- Create: `tooling/create-module/templates/remote-app/package.json.hbs`
- Create: `tooling/create-module/templates/local-plugin/manifest.ts.hbs`
- Create: `tooling/manifest-validator/package.json`
- Create: `tooling/manifest-validator/src/index.ts`
- Create: `tooling/manifest-validator/src/__tests__/validator.test.ts`

**Step 1: Write the failing test**

Create `tooling/manifest-validator/src/__tests__/validator.test.ts`:

```ts
import { describe, expect, it } from "vitest"
import { validateManifest } from "../index"

describe("validateManifest", () => {
  it("rejects manifests without a name", () => {
    expect(() => validateManifest({})).toThrow()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm --filter @tooling/manifest-validator test`
Expected: FAIL because the validator does not exist yet.

**Step 3: Write minimal implementation**

Add the simplest validator:

```ts
export function validateManifest(input: { name?: string }) {
  if (!input.name) throw new Error("manifest name is required")
  return input
}
```

**Step 4: Run test to verify it passes**

Run: `pnpm --filter @tooling/manifest-validator test`
Expected: PASS with one test.

**Step 5: Commit**

```bash
git add tooling/create-module tooling/manifest-validator
git commit -m "feat: add generators and manifest validation"
```

### Task 11: Add CI, Changesets, and Boundary Enforcement

**Files:**
- Create: `.changeset/README.md`
- Create: `.github/workflows/ci.yml`
- Create: `dependency-cruiser.cjs`
- Modify: `package.json`
- Modify: `README.md`

**Step 1: Write the failing test**

Document the required CI jobs in `README.md`:

```md
- lint
- typecheck
- unit test
- build
- build-storybook
- manifest validation
```

**Step 2: Run test to verify it fails**

Run: `pnpm lint`
Expected: FAIL because CI hooks and boundary rules are not wired yet.

**Step 3: Write minimal implementation**

Add a CI workflow that runs:

```yaml
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- pnpm --filter @apps/storybook build-storybook
```

**Step 4: Run test to verify it passes**

Run: `pnpm typecheck`
Expected: PASS with workspace packages wired into the shared TS config.

**Step 5: Commit**

```bash
git add .changeset .github/workflows/ci.yml dependency-cruiser.cjs package.json README.md
git commit -m "chore: add release and ci governance"
```

### Task 12: Add End-to-End and Integration Verification

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/host-loads-remote.spec.ts`
- Create: `tests/e2e/permissions-prune-menu.spec.ts`
- Create: `tests/e2e/storybook-smoke.spec.ts`

**Step 1: Write the failing test**

Create `tests/e2e/host-loads-remote.spec.ts`:

```ts
import { expect, test } from "@playwright/test"

test("host loads the system remote app", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByText("System Home")).toBeVisible()
})
```

**Step 2: Run test to verify it fails**

Run: `pnpm playwright test tests/e2e/host-loads-remote.spec.ts`
Expected: FAIL because the dev environment and remote integration are not complete yet.

**Step 3: Write minimal implementation**

Add Playwright config and a startup script that launches host plus required remotes before tests.

**Step 4: Run test to verify it passes**

Run: `pnpm playwright test`
Expected: PASS for host loading remote, permission pruning, and Storybook smoke coverage.

**Step 5: Commit**

```bash
git add playwright.config.ts tests/e2e
git commit -m "test: add integration verification"
```

### Task 13: Final Documentation Pass

**Files:**
- Modify: `README.md`
- Create: `docs/architecture.md`
- Create: `docs/plugin-manifest.md`
- Create: `docs/development.md`
- Create: `docs/release.md`

**Step 1: Write the failing test**

Add a checklist to `README.md` for missing docs:

```md
- architecture guide
- manifest contract guide
- local development guide
- release guide
```

**Step 2: Run test to verify it fails**

Run: `rg "manifest contract guide|release guide" docs README.md`
Expected: missing matches before the docs are created.

**Step 3: Write minimal implementation**

Document:

- host vs remote vs local-plugin boundaries
- manifest shape and examples
- local dev commands
- independent release vs unified release flow

**Step 4: Run test to verify it passes**

Run: `rg "manifest contract guide|release guide" docs README.md`
Expected: matches found in the new docs.

**Step 5: Commit**

```bash
git add README.md docs
git commit -m "docs: add platform scaffold guides"
```

