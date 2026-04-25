import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@code-agent/core': path.resolve(__dirname, '../../packages/core/src'),
      '@code-agent/skills': path.resolve(__dirname, '../../packages/skills/src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
