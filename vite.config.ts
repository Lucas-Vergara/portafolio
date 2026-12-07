import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativa: sirve igual en GitHub Pages (/portafolio/) que en un dominio propio.
export default defineConfig({ plugins: [react()], base: "./" });
