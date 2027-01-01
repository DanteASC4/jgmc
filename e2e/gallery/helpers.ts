// deno-coverage-ignore-file

import { ensureDirSync } from "jsr:@std/fs";
import { dirname, fromFileUrl, join, resolve } from "jsr:@std/path";

export type SaveablePairs = (
	| [SVGElement | string]
	| [SVGElement | string, string]
)[];

const helpersDir = dirname(fromFileUrl(import.meta.url));
const galleryDir = () => resolve(helpersDir, "out");
const galleryP = (name: string) => join(galleryDir(), `${name}.html`);

export const buildGalleryPage = (
	gname: string,
	data: SaveablePairs,
	extraStyles?: string,
) => {
	if (Deno.env.get("BUILD")) return;
	const viewable = data.map((maybepair) => {
		return `<div class="svg-view">
<span>${maybepair[1] ?? ""}</span>
${typeof maybepair[0] === "string" ? maybepair[0] : maybepair[0].outerHTML}
</div>`;
	});

	const dblClickCopyScript = `<script>
document.querySelectorAll('.svg-view').forEach(view => {
	view.addEventListener('dblclick', () => {
		const svg = view.querySelector('svg');
		if (!svg) return;
		const svgString = svg.outerHTML;
		// const svgString = new XMLSerializer().serializeToString(svg);
		navigator.clipboard.writeText(svgString).then(() => {
			console.log('SVG copied to clipboard!');
		}).catch(err => {
			console.error('Failed to copy SVG: ', err);
		});
	});
});
</script>`;

	const page = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${gname}</title>
    <link rel="stylesheet" href="./app.css" />
		${extraStyles ? `<style>${extraStyles}</style>` : ""}
  </head>
  <body>
    ${viewable.join("\n")}
		${dblClickCopyScript}
  </body>
</html>`;

	const out = galleryP(gname.replaceAll(" ", "").toLowerCase());
	ensureDirSync(galleryDir());
	Deno.writeTextFileSync(out, page);
};
