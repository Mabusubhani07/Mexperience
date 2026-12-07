import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  base: '/samples/thalia/',
  plugins: [react(), tailwindcss()],
  build: {
    // Frame sequence and loop video live in public/samples/thalia/ and are served as-is.
    outDir: '../../public/samples/thalia',
    emptyOutDir: false,
    target: 'es2020',
  },
});
