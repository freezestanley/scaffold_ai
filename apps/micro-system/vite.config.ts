import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "micro_system",
      filename: "remoteEntry.js",
      exposes: {
        "./routes": "./src/routes.tsx",
        "./manifest": "./src/manifest.ts"
      },
      shared: ["react", "react-dom", "react-router-dom", "antd"]
    })
  ],
  server: {
    port: 42174,
    origin: "http://127.0.0.1:42174"
  },
  build: {
    target: "chrome89"
  }
});
