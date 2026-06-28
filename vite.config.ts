import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      {
        name: 'resolve-case-insensitive-main',
        resolveId(source) {
          if (source.includes('src/main.tsx') || source.includes('src/Main.tsx')) {
            const lowercasePath = path.resolve(process.cwd(), 'src/main.tsx');
            const uppercasePath = path.resolve(process.cwd(), 'src/Main.tsx');
            if (fs.existsSync(lowercasePath)) {
              return lowercasePath;
            }
            if (fs.existsSync(uppercasePath)) {
              return uppercasePath;
            }
          }
          return null;
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
