// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://jacobpetrosky.github.io",
  base: "/kissel-lab-site",
  vite: {
    plugins: [tailwindcss()],
  },
});
