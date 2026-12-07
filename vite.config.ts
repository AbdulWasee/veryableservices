import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Where the site is hosted. The GitHub Pages workflow sets BASE_PATH to
  // "/<repo-name>/" so it works at username.github.io/<repo-name>/.
  // Locally (npm run dev) and on a custom domain it stays "/".
  base: process.env.BASE_PATH || '/',

  server: {
    host: "::",
    port: 8080, // This is for your local development server
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean), // .filter(Boolean) correctly handles the conditional plugin
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));