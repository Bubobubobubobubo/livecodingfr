/** @satisfies {import('mdsvex').MdsvexOptions} */
const config = {
  extensions: [".svelte.md", ".md", ".svx"],
  layout: {},
  highlight: {
  },
  smartypants: {
    dashes: "oldschool",
  },

  remarkPlugins: [],
  rehypePlugins: [],
};

export default config;
