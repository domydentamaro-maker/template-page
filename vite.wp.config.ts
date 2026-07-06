import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist-wp',
      rollupOptions: {
        input: path.resolve(__dirname, 'src/wp-entry.tsx'),
        output: {
          entryFileNames: 'wp-app.js',
          assetFileNames: 'wp-app.[ext]',
          manualChunks: undefined,
        },
      },
    },
  };
});
