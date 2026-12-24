import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base is relative so dist/ can be served from any folder or host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', assetsInlineLimit: 0, emptyOutDir: true, manifest: true, modulePreload: { polyfill: false }, rollupOptions: { input: 'src/entry-client.jsx' } }
});
