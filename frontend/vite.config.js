import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify('/api'),
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
