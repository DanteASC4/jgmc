/**
 * Parses an SVG string into a real `SVGSVGElement` DOM node.
 *
 * Requires a browser DOM (`document`). Safe to import alongside SSR/string
 * usage: the helper has no side effects and is tree-shaken away when unused.
 */
export function toSvgElement(svg: string): SVGSVGElement {
	if (typeof document === "undefined") {
		throw new Error("toSvgElement requires a browser DOM environment.");
	}

	const tpl = document.createElement("template");
	tpl.innerHTML = svg.trim();
	const el = tpl.content.firstElementChild;

	if (el?.tagName.toLowerCase() !== "svg") {
		throw new Error("toSvgElement expected an SVG root element.");
	}

	return el as SVGSVGElement;
}
