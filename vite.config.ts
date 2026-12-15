import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  define: {
    // The preview build runs inside a sandboxed frame, so it routes in memory.
    __PREVIEW__: JSON.stringify(mode === "preview"),
  },
  build: {
    assetsInlineLimit: 0,
  },
}));
