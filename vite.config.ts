import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Unocss from "unocss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import path from "path";
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    react(),
    Unocss(),
  ],
  resolve: {
    alias: [
      {
        find: "@components",
        replacement: path.resolve(__dirname, "./src/components"),
      },
      {
        find: "@lib",
        replacement: path.resolve(__dirname, "./src/lib"),
      },
      {
        find: "@context",
        replacement: path.resolve(__dirname, "./src/context"),
      },
    ],
  },
});
