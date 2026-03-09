# Architecture Guide

## Platform Shape

This scaffold is a platform shell for admin systems, not a single app template.

It combines three extension modes:

- `apps/host`: the governed shell
- `apps/micro-*`: remote business domains loaded through Module Federation
- `apps/host/src/plugins/*`: host-local plugins for lightweight platform extensions

## Runtime Boundaries

The host owns:

- authentication bootstrap
- shell layout
- menu assembly
- permission pruning
- remote route orchestration
- shared theme and design language

Remote apps own:

- domain pages
- local domain state
- domain services
- declared capabilities

Local plugins are for features that should stay inside the host deployment unit.

## Workspace Layers

`apps/`

- runnable applications
- host shell, remote apps, Storybook validation surface

`packages/`

- reusable contracts and platform primitives
- UI, auth, request, plugin SDK, shared types, shared utils

`tooling/`

- generators
- manifest validation
- future release and quality automation

## Federation Strategy

The current scaffold uses `@originjs/vite-plugin-federation` with Vite.

Reason:

- the intended architecture is Module Federation
- the originally attempted `@module-federation/vite` package was not stable in the current `Node 24` environment
- this plugin preserves the same host/remote architecture while keeping the workspace buildable

## Navigation and Permissions

Menus are declared in three places:

- host-native menus
- host-local plugin manifests
- remote app capability declarations

The host then prunes those declarations using backend policy before rendering navigation.

## Validation Surfaces

- unit tests validate shared contracts and host helpers
- Playwright validates host plus remote integration
- Storybook validates UI and plugin contract behavior without booting the full shell
