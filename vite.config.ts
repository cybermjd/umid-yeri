import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import express from 'express';
import { createApiRouter } from './server/apiMiddleware.js';

function umidYeriApiPlugin() {
  return {
    name: 'umid-yeri-api-server',
    configureServer(server: { middlewares: { use: (path: string, app: unknown) => void } }) {
      const apiApp = express();
      apiApp.use(createApiRouter());
      server.middlewares.use('/api', apiApp);
    },
  };
}

export default defineConfig({
  plugins: [react(), umidYeriApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
});
