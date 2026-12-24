
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import checker from 'vite-plugin-checker';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import { readFileSync } from 'node:fs';

// https://vite.dev/config/

const https = {
  cert: readFileSync(
    fileURLToPath(new URL('../192.168.254.180+2.pem', import.meta.url)),
  ),
  key: readFileSync(
    fileURLToPath(new URL('../192.168.254.180+2-key.pem', import.meta.url)),
  ),
};

const proxy = {
  '/api': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
  },
  '/invoke': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
  },
  '/sanctum': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
  },
  '/storage': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
  },
};

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    checker({
      typescript: true,
      eslint: {
        lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        useFlatConfig: true,
      },
      // overlay: {
      //   initialIsOpen: 'error',
      //   position: 'br',
      // },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    https,
    proxy,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    https,
    proxy,
  },
});
