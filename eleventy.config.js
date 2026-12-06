// Builds site/ into _site/. Pages and notes share one layout (site/_includes/base.njk).
export default function (eleventyConfig) {
  for (const dir of ["assets", "css", "js"]) eleventyConfig.addPassthroughCopy(`site/${dir}`);
  eleventyConfig.addPassthroughCopy("site/_redirects");

  // The copy-me template for new notes is not a page.
  eleventyConfig.ignores.add("site/notes/_template.md");

  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  return {
    dir: { input: "site", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
