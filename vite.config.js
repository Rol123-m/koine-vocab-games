import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/koine-vocab-games/',
  build: {
    chunkSizeWarningLimit: 4000,
  },
});
