import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' so assets load cleanly on both
// https://shaikshaima2923-cell.github.io/ and project subpaths.
export default defineConfig({
  plugins: [react()],
  base: './',
});
