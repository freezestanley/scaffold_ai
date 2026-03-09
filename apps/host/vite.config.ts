import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "host",
      remotes: {
        micro_system: "http://127.0.0.1:42174/assets/remoteEntry.js"
      },
      filename: "remoteEntry.js",
      shared: ["react", "react-dom", "react-router-dom", "antd", "zustand"]
    })
  ],
  server: {
    port: 42173,
    origin: "http://127.0.0.1:42173"
  },
  build: {
    target: "chrome89"
  }
});
