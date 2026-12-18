import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],

  server: {
    proxy: {
      // Local backend (server/ -> npm run dev) listens on port 3000
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },

  // The production build is hosted on GitHub Pages under /LearnLinguaAI_build/
  base: command === "build" ? "/LearnLinguaAI_build/" : "/",
}));
