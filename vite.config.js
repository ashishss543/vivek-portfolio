import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        commercials: resolve(__dirname, 'work/commercials/index.html'),
        foodAndRestaurants: resolve(__dirname, 'work/food-and-restaurants/index.html'),
        eventsExperiences: resolve(__dirname, 'work/events-experiences/index.html'),
        behindTheFrame: resolve(__dirname, 'work/behind-the-frame/index.html')
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('node_modules/lenis')) return 'vendor-lenis';
        }
      }
    }
  }
});
