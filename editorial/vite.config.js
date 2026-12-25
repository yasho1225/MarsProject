import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The base is relative so dist/ can be served from any folder or host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 0, manifest: true, modulePreload: { polyfill: false }, rollupOptions: { input: 'src/client.tsx' } }
});
