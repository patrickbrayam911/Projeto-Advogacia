import { defineConfig } from 'vite';

// Duas páginas: o site e a política de privacidade.
export default defineConfig({
  build: {
    // hero-3d.js (three.js, ~145 kB gzip) só é baixado sob demanda, depois da página pronta.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: 'index.html',
        privacidade: 'privacidade.html',
      },
    },
  },
});
