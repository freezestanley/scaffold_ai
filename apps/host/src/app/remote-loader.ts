import { lazy } from "react";
import type { ComponentType } from "react";

import type { MenuCapability } from "@platform/shared-types";

export type RemoteAppDefinition = {
  name: string;
  key: string;
  entry: string;
  routePath: string;
  menus: MenuCapability[];
  exposes: {
    manifest: string;
    routes: string;
  };
  loadRouteComponent: () => Promise<{ default: ComponentType }>;
};

export function normalizeRemoteName(name: string) {
  return name.replaceAll("-", "_");
}

export const remoteApps: RemoteAppDefinition[] = [
  {
    name: "micro-system",
    key: normalizeRemoteName("micro-system"),
    entry: "http://127.0.0.1:42174/assets/remoteEntry.js",
    routePath: "/system",
    menus: [
      {
        key: "system.home",
        title: "System Home",
        path: "/system"
      },
      {
        key: "system.roles",
        title: "Role Center",
        path: "/system/roles"
      }
    ],
    exposes: {
      manifest: "./manifest",
      routes: "./routes"
    },
    async loadRouteComponent() {
      const module = await import("micro_system/routes");
      return {
        default: module.MicroSystemRemoteRoot
      };
    }
  }
];

export const remoteRouteRegistry = remoteApps.map((remoteApp) => ({
  ...remoteApp,
  component: lazy(remoteApp.loadRouteComponent)
}));
