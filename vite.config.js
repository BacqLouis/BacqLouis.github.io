import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` = le chemin du site une fois en ligne.
// Dépôt « BacqLouis.github.io » → le site est à la racine : https://bacqlouis.github.io/
// Si le dépôt s'appelle autrement (ex. « portfolio »), mettre base: '/portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
