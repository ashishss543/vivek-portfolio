import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        commercials: resolve(__dirname, 'work/commercials/index.html'),
        eventsExperiences: resolve(__dirname, 'work/events-experiences/index.html'),
        motionReels: resolve(__dirname, 'work/motion-reels/index.html'),
        behindTheFrame: resolve(__dirname, 'work/behind-the-frame/index.html')
      }
    }
  }
});
