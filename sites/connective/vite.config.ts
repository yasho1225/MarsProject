import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], base: process.env.SITE_BASE ?? '/', build: { outDir: '../out/connective', emptyOutDir: true, assetsInlineLimit: 0 } });
