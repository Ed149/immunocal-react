import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar el build en cualquier subcarpeta (p. ej. GitHub Pages)
export default defineConfig({
  plugins: [react()],
  base: './',
});
