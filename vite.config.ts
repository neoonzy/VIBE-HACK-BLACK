import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cpSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Imagens do mapa referenciadas por caminho (assets/mapa/*.webp):
// copiadas para dist sem passar pelo bundler.
const copyMapAssets = {
  name: 'copy-map-assets',
  closeBundle() {
    cpSync(resolve(__dirname, 'assets'), resolve(__dirname, 'dist/assets'), { recursive: true });
  },
};

export default defineConfig({
  plugins: [copyMapAssets],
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
