import { defineManifest } from "@platform/plugin-sdk";

export const manifest = defineManifest({
  name: "local-plugin-demo",
  version: "0.0.1",
  exposes: {
    routes: "local"
  },
  capabilities: {
    menus: [
      {
        key: "plugins.local-demo",
        title: "Local Plugin Demo",
        path: "/plugins/local-demo"
      }
    ],
    permissions: []
  },
  meta: {
    title: "Local Plugin Demo"
  }
});
