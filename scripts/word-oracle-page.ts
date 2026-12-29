// GitHub Pages needs an actual file for a direct visit to /word-oracle/.
// Keep using the assets from the Playground root, even under a repository prefix.
const index = await Bun.file("dist/index.html").text();
const page = new HTMLRewriter()
	.on("head", {
		element(head) {
			head.prepend('<base href="../">', { html: true });
		},
	})
	.on("title", {
		element(title) {
			title.setInnerContent("Word Oracle");
		},
	})
	.transform(index);

await Bun.write("dist/word-oracle/index.html", page);
