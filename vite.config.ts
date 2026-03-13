import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import checker from 'vite-plugin-checker';
import { fileURLToPath } from 'url';
import path from 'path'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    checker({ typescript: true }), // Enable TypeScript checking
    federation({
      name: 'membershipPlanApp',
      filename: 'remoteEntry.js',
      exposes: {
        './MembershipPlanApp': './src/routers/AppRouter.tsx',
      },
      shared: [
        'react',
        'react-dom',
        'react-router-dom'
      ],
    }),
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5175,
    cors: {
      origin: [
        'https://axentraai.com',
        'https://axentraai.com/',
        'https://axentraos.com',
        'https://axentraos.com/',
      ],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    },
  },
  resolve: {
    alias: {
      '@configs': path.resolve(__dirname, 'src/configs'),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@src": path.resolve(__dirname, "src")
    },
  }
})
