import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        cars: resolve(__dirname, 'cars.html'),
        carDetail: resolve(__dirname, 'car-detail.html'),
        history: resolve(__dirname, 'history.html'),
        favorites: resolve(__dirname, 'favorites.html'),
      },
    },
  },
});
