import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

// The production build is written to the repository root so the existing
// static hosting for www.militai.top can serve it without a build step.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  base: '/',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: fileURLToPath(new URL('..', import.meta.url)),
    emptyOutDir: false,
    assetsDir: 'assets/app',
    sourcemap: false,
  },
  server: { port: 5173, host: '127.0.0.1' },
});
