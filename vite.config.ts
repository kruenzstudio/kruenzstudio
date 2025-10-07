import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'], // prevent lucide-react pre-bundling issue
  },
  assetsInclude: ['**/*.JPG'], // ✅ Allow uppercase .JPG files as assets
  server: {
    host: true,    // allow LAN connections
    port: 5173,    // dev server port
  },
});