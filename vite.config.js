import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (
                  id.includes('react-router') ||
                  id.includes('@remix-run') ||
                  id.includes('/react/') ||
                  id.includes('/react-dom/') ||
                  id.includes('\\react\\') ||
                  id.includes('\\react-dom\\')
                ) {
                  return 'react-vendor';
                }
              }
              return undefined;
            },
          },
        },
      },
}));
