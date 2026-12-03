import { mdsvex } from "mdsvex";
import mdsvexConfig from "./mdsvex.config.js";
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';


/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: [".svelte", ...mdsvexConfig.extensions],
  publicDir: "public",
  // Consult https://kit.svelte.dev/docs/integrations#preprocessors
  // for more information about preprocessors
  preprocess: [vitePreprocess({}), mdsvex(mdsvexConfig)],

  kit: {
    adapter: adapter({
      precompress: true,
      pages: "dist",
      fallback: "404.html",
    }),
    alias: {
      $data: "src/data",
    },
    prerender: {
      handleHttpError: ({ path, referrer, message }) => {
        if (path.includes('/images/')) {
          return;
        }
        throw new Error(message);
      }
    }
  },
};

export default config;
