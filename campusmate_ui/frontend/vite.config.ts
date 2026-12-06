import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  base: "./",

  plugins: [
    react({
      jsxRuntime: "classic",
    }),
  ],

  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },

  resolve: {
    dedupe: ["react", "react-dom"],
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,

    lib: {
      entry: "./src/index.tsx",
      formats: ["es"],
      fileName: "index-[hash]",
    },
  },
})
