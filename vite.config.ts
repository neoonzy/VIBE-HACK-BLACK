import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        mapa: resolve(__dirname, 'mapa.html'),
        historia: resolve(__dirname, 'historia.html'),
        historiaLista: resolve(__dirname, 'historia-lista.html'),
        explorar: resolve(__dirname, 'explorar.html'),
        futuro: resolve(__dirname, 'futuro.html'),
      },
    },
  },
});
