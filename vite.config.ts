import { sveltekit } from '@sveltejs/kit/vite';
import { tcgImageOptimize } from '@erwan/tcg-catalog/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit(),
    tcgImageOptimize({
      mode: 'optimize-static',
      srcDir: 'static/cards',
      outDir: 'dist/cards',
      cacheDir: '.svelte-kit/optimized-images',
      extensions: ['.jpg'],
      format: 'mozjpeg',
      quality: 75,
    }),
  ],
});
