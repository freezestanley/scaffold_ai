import type { MenuProps } from "antd";

import type { MenuCapability } from "@platform/shared-types";

import { backendPolicy } from "./mocks/backend-policy";
import { remoteApps } from "./remote-loader";
import { manifest as localPluginManifest } from "../plugins/local-plugin-demo/manifest";

const declaredHostMenus: MenuCapability[] = [
  {
    key: "workbench",
    title: "Workbench",
    path: "/"
  },
  ...localPluginManifest.capabilities.menus,
  ...remoteApps.flatMap((remoteApp) => remoteApp.menus)
];

export function buildVisibleMenus(menus: MenuCapability[], allowed: string[]): MenuCapability[] {
  return menus.flatMap((menu) => {
    if (!allowed.includes(menu.key)) {
      return [];
    }

    const children = menu.children ? buildVisibleMenus(menu.children, allowed) : undefined;

    return [
      {
        ...menu,
        children
      }
    ];
  });
}

function toMenuItems(menus: MenuCapability[]): MenuProps["items"] {
  return menus.map((menu) => ({
    key: menu.path === "/" ? "workbench" : menu.key,
    label: menu.title,
    children: menu.children ? toMenuItems(menu.children) : undefined
  }));
}

export const hostMenuItems: MenuProps["items"] = toMenuItems(
  buildVisibleMenus(declaredHostMenus, backendPolicy.menus)
);

export function resolveActiveMenuKey(pathname: string) {
  if (pathname === "/") {
    return "workbench";
  }

  if (pathname.startsWith("/plugins/local-demo")) {
    return "plugins.local-demo";
  }

  return pathname.replace(/^\//, "");
}
