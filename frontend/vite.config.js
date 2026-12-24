import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/framer-motion")) return "motion";
          if (id.includes("node_modules/recharts")) return "charts";
          if (id.includes("node_modules/leaflet")) return "maps";
          if (
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react/jsx-runtime") ||
            id.includes("node_modules/react/index.js")
          ) {
            return "react";
          }
          return undefined;
        },
      },
    },
  },
});
