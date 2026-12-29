import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// This is a GitHub user site, so it is served from the root of the domain
export default defineConfig({
  plugins: [react()],
});
