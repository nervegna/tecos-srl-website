import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        progetti: resolve(__dirname, 'progetti.html'),
        servizi: resolve(__dirname, 'servizi.html'),
      },
    },
  },
  server: {
    port: 3000,
  },
});
