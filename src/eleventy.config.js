import fs from "node:fs";

export default function (eleventyConfig) {
	// Output directory: _site

	// Copy `img/` to `_site/img/`
	eleventyConfig.addPassthroughCopy("css");

	eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("fonts");

	// Copy any .jpg file to `_site`, via Glob pattern
	// Keeps the same directory structure.
	//eleventyConfig.addPassthroughCopy("**/*.jpg");


    //eleventyConfig.addGlobalData("layout", "base.njk")

	/* CODE SUGGESTED BY AI, MODIFIED BY M.T. | MODEL USED: Google AI Overview */

	eleventyConfig.addShortcode("svgcontent", function (filePath) {
    	return fs.readFileSync("./images/" + filePath, "utf8");
 	});

	/* END OF CODE ASSISTED BY AI */
};

