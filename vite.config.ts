import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  // Production build is served from https://samborvadym.github.io/typing-speed-test/
  base: command === 'build' ? '/typing-speed-test/' : '/',
  plugins: [react(), tailwindcss()],
}));
