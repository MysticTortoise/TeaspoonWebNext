import fs from "node:fs";

import { EleventyRenderPlugin, HtmlBasePlugin } from "@11ty/eleventy";
import pluginWebc from "@11ty/eleventy-plugin-webc";

export default function (eleventyConfig) {
	// Output directory: _site

	// Copy `img/` to `_site/img/`
	eleventyConfig.addPassthroughCopy("css");

	eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("fonts");

	eleventyConfig.addPlugin(EleventyRenderPlugin);
	eleventyConfig.addPlugin(HtmlBasePlugin);
	eleventyConfig.addPlugin(pluginWebc, {
		components: "_includes/**/*.webc"
	})

	/* CODE SUGGESTED BY AI, MODIFIED BY M.T. | MODEL USED: Google AI Overview */

	eleventyConfig.addShortcode("svgcontent", function (filePath) {
    	return fs.readFileSync("./images/" + filePath, "utf8");
 	});

	/* END OF CODE ASSISTED BY AI */
};

export const config = {
  pathPrefix: "/TeaspoonWebNext/",
};
