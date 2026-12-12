import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        events: resolve(__dirname, 'work/events/index.html'),
        foodAndRestaurants: resolve(__dirname, 'work/food-and-restaurants/index.html'),
        swiggyZomatoVideos: resolve(__dirname, 'work/swiggy-zomato-videos/index.html'),
        recipeVideos: resolve(__dirname, 'work/recipe-videos/index.html'),
        realEstate: resolve(__dirname, 'work/real-estate/index.html'),
        bts: resolve(__dirname, 'work/bts/index.html'),
        productCommercials: resolve(__dirname, 'work/product-commercials/index.html')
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
