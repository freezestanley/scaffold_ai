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
        micro_system: "http://localhost:5174/assets/remoteEntry.js"
      },
      filename: "remoteEntry.js",
      shared: ["react", "react-dom", "react-router-dom", "antd", "zustand"]
    })
  ],
  server: {
    port: 5173,
    origin: "http://localhost:5173"
  },
  build: {
    target: "chrome89"
  }
});
