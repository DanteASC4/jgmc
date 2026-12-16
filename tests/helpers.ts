// deno-coverage-ignore-file

import { ensureDirSync } from "jsr:@std/fs";
import { dirname, fromFileUrl, join, resolve } from "jsr:@std/path";
import { randomIntegerBetween } from "@std/random";

export type SaveablePairs = (
	| [SVGElement | string]
	| [SVGElement | string, string]
)[];

const helpersDir = dirname(fromFileUrl(import.meta.url));
const galleryDir = () => resolve(helpersDir, "..", "e2e", "gallery", "out");
const galleryP = (name: string) => join(galleryDir(), `${name}.html`);
const _byteSize = (s: string) => new Blob([s]).size;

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

const toOutP = (group: string, name: string) =>
	`./temp/out/${group}/${name}.svg`;
const toOutDir = (group: string) => `./temp/out/${group}/`;

/**
 * @deprecated NO LONGER USED!
 */
export const saveIfReal = (
	result: SVGElement | null,
	group: string,
	name: string,
) => {
	if (Deno.env.get("BUILD")) return;
	if (result) {
		const out = toOutP(group, name);
		ensureDirSync(toOutDir(group));
		Deno.writeTextFileSync(out, result.outerHTML.toString());
	}
};

const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
/*
 * Returns an array of 2-5 positive numbers with each valuing anywhere from 10-300
 * With optional params to change both of those ranges
 */
export const randomDataArray = (aMin = 2, aMax = 5, vMin = 10, vMax = 300) => {
	const dataPoints = randomIntegerBetween(aMin, aMax);
	const dataArray = [];

	for (let i = 0; i < dataPoints; i++) {
		dataArray.push(randomIntegerBetween(vMin, vMax));
	}

	return dataArray;
};

export const randomStackedDataArray = (
	amount?: number,
	aMin?: number,
	aMax?: number,
	vMin?: number,
	vMax?: number,
) => {
	const data = [];
	let dataPoints = 0;
	const amt = amount ?? randomIntegerBetween(2, 5);

	for (let i = 0; i < amt; i++) {
		const dataArr = randomDataArray(aMin, aMax, vMin, vMax);
		dataPoints += dataArr.length;
		data.push(dataArr);
	}

	return { dataArray: data, totalDatapoints: dataPoints };
};

export const randShortString = () => {
	let str = "";
	const len = randomIntegerBetween(1, 5);
	for (let i = 0; i < len; i++) {
		str += alphabet[randomIntegerBetween(0, alphabet.length - 1)];
	}
	return str;
};

export const getRects = (svg: SVGElement) => {
	if (!svg) return [];
	return Array.from(svg.querySelectorAll("rect")) as SVGRectElement[];
};

export const getTexts = (svg: SVGElement) => {
	if (!svg) return [];
	return Array.from(svg.querySelectorAll("text")) as SVGTextElement[];
};

// Takes "ms" and returns the number in ms, us, or ns depending on the value
export function formatTime(ms: number): string {
	if (ms >= 1) {
		return `${ms.toFixed(2)}ms`;
	}

	const microseconds = ms * 1000;
	if (microseconds >= 1) {
		return `${microseconds.toFixed(2)}µs`;
	}

	const nanoseconds = microseconds * 1000;
	return `${nanoseconds.toFixed(2)}ns`;
}
