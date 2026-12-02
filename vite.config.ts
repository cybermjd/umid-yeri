import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/umid-yeri/', // <-- GitHub-dakı repo adın nədirsə onu yaz
});