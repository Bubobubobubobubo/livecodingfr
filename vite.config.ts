import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import mdsvexConfig from './mdsvex.config.js';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      extensions: ['.svelte', ...mdsvexConfig.extensions],
      preprocess: mdsvex(mdsvexConfig),
      adapter: adapter({ precompress: true, pages: 'dist', fallback: '404.html' }),
      prerender: {
        handleHttpError: ({ path, message }) => {
          if (path.includes('/images/')) return;
          throw new Error(message);
        }
      }
    })
  ]
});
