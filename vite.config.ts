import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
   base: '/',
  plugins: [react()],
  // Bundle the icon library into the build-time renderer (scripts/prerender.mjs)
  ssr: {
    noExternal: ['lucide-react'],
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
    
  },
});
