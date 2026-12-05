import { defineConfig } from 'vite';

// Duas páginas: o site e a política de privacidade.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacidade: 'privacidade.html',
      },
    },
  },
});
