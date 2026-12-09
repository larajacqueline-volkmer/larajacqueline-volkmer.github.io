import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// keine API-Proxy hier weil wir erstmal ohne Backend arbeiten
export default defineConfig({
  base: './',
  plugins: [react()]
});

