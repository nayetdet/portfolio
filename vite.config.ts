import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { fileURLToPath } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    imagetools({
      defaultDirectives: (url) =>
        new URLSearchParams(
          url.searchParams.has('projectImage')
            ? { format: 'webp', w: '480;800;1100;99999', as: 'img' }
            : { format: 'webp' },
        ),
    }),
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
