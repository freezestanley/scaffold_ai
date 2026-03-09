import { defineManifest } from "@platform/plugin-sdk";

export const manifest = defineManifest({
  name: "micro-system",
  version: "0.0.1",
  exposes: {
    routes: "./src/routes.tsx"
  },
  capabilities: {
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
    permissions: ["system.users.view", "system.users.edit"]
  },
  meta: {
    title: "System"
  }
});
