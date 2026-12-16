import { defineConfig } from 'vite';
// Relative base so the build works on any host or subfolder (GitHub Pages, Netlify, Vercel).
export default defineConfig({ base: './', server: { port: 5183, strictPort: true } });
