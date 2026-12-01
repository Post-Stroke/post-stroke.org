// With build.format "file", Astro.url.pathname is "/about.html" (and
// "/index.html" for the home page) during the build, while the site links to
// and serves pages as "/about" and "/". This returns the path visitors use.
export const pagePath = (url: URL) =>
  url.pathname.replace(/(index)?\.html$/, "");
