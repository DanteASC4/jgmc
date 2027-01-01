import {
	classNames,
	esc,
	type LineCaps,
	mergeClassNames,
	type StringOrNumber,
} from "@jgmc/core";
import type { GroupAttrs, GroupAttrsArr, PathAttrsArr } from "$types";
import { combineAttrs } from "./common.ts";

export const createGroup = (content: string, attrs?: GroupAttrsArr) => {
	const groupAttrs: GroupAttrs = new Map(attrs ?? []);
	groupAttrs.set("class", classNames.groupEle);
	return `<g${combineAttrs(groupAttrs)}>${content}</g>`;
};

export const createSvg = (
	vWidth: StringOrNumber,
	vHeight: StringOrNumber,
	width: StringOrNumber,
	height: StringOrNumber,
	body: string,
	id?: string,
	className?: string,
) => {
	const cls = esc(mergeClassNames(classNames.svgEle, className));
	const idAttr = id ? ` id="${esc(id)}"` : "";
	return `<svg xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" width="${esc(width)}" height="${esc(height)}" viewBox="0 0 ${esc(vWidth)} ${esc(vHeight)}" class="${cls}"${idAttr}>${body}</svg>`;
};

export const createRect = (
	x: number,
	y: number,
	width: StringOrNumber,
	height: StringOrNumber,
	fill: string,
	stroke?: string,
	strokeWidth?: StringOrNumber,
) => {
	let out = `<rect x="${x}" y="${y}" width="${esc(width)}" height="${esc(height)}" fill="${esc(fill)}" class="${classNames.rectEle}"`;
	if (stroke) out += ` stroke="${esc(stroke)}"`;
	if (strokeWidth) out += ` stroke-width="${esc(strokeWidth)}"`;
	return `${out} />`;
};

export const createPath = (
	d: string,
	{
		stroke,
		strokeWidth,
		linecap,
		fill,
	}: {
		stroke?: string;
		strokeWidth?: StringOrNumber;
		linecap?: LineCaps;
		fill?: string;
	},
	attrs?: PathAttrsArr,
) => {
	let cls: string = classNames.pathEle;
	let extra = "";
	if (attrs) {
		for (let i = 0; i < attrs.length; i++) {
			const [k, v] = attrs[i];
			if (k === "class") {
				cls = esc(v);
			} else {
				extra += ` ${esc(k)}="${esc(v)}"`;
			}
		}
	}
	let out = `<path d="${esc(d)}" class="${cls}"`;
	if (stroke) out += ` stroke="${esc(stroke)}"`;
	if (strokeWidth) out += ` stroke-width="${esc(strokeWidth)}"`;
	if (linecap) out += ` stroke-linecap="${esc(linecap)}"`;
	if (fill) out += ` fill="${esc(fill)}"`;
	return `${out}${extra} />`;
};
