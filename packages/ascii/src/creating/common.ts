import {
	black,
	blue,
	cyan,
	gray,
	green,
	magenta,
	red,
	rgb24,
	white,
	yellow,
} from "@std/fmt/colors";
import type { AsciiColors } from "$types";

export const colorString = (str: string, color: AsciiColors[number]) => {
	if (
		typeof color === "object" &&
		"r" in color &&
		"g" in color &&
		"b" in color
	) {
		return rgb24(str, color);
	}

	if (typeof color === "string" && color.startsWith("#")) {
		return rgb24(str, Number.parseInt(`0x${color.slice(1)}`, 16));
	}

	if (typeof color === "string") {
		switch (color) {
			case "red":
				return red(str);
			case "green":
				return green(str);
			case "blue":
				return blue(str);
			case "yellow":
				return yellow(str);
			case "magenta":
				return magenta(str);
			case "cyan":
				return cyan(str);
			case "white":
				return white(str);
			case "black":
				return black(str);
			case "gray":
				return gray(str);
			default:
				return white(str);
		}
	}

	return white(str);
};

export const spaces = (n: number) => " ".repeat(n);

export const truncateString = (str: string, maxLength: number) => {
	if (maxLength <= 0) return "";
	if (str.length > maxLength) {
		return `${str.slice(0, maxLength - 1)}…`;
	}
	return str;
};

export const insertEveryN = (
	target: string,
	adding: string,
	interval: number,
) =>
	target
		.slice()
		.replace(new RegExp(`[\\s\\S]{${interval}}`, "g"), `$&${adding}`);

/**
 * Fills a half-open rectangular region `[x1, y1)` .. `[x2, y2)` in a 2D character canvas in place.
 * Coordinates outside the canvas bounds are clamped safely.
 */
export const fillAreaIn2DArrayWithChar = (
	chart: string[][],
	corner1: [number, number],
	corner2: [number, number],
	char: string,
): void => {
	const height = chart.length;
	if (height === 0) return;

	const minY = Math.max(0, Math.min(corner1[1], corner2[1]));
	const maxY = Math.min(height, Math.max(corner1[1], corner2[1]));
	const rawMinX = Math.min(corner1[0], corner2[0]);
	const rawMaxX = Math.max(corner1[0], corner2[0]);

	for (let y = minY; y < maxY; y++) {
		const row = chart[y];
		const minX = Math.max(0, rawMinX);
		const maxX = Math.min(row.length, rawMaxX);
		if (minX < maxX) {
			row.fill(char, minX, maxX);
		}
	}
};

export type HorizontalTextAlign = "left" | "center" | "right";

/**
 * Writes a string horizontally into a 2D character canvas in place at `[x, y]`.
 * - `"left"`: starts at `x`
 * - `"center"`: centers around `x`
 * - `"right"`: ends at `x` (inclusive)
 * Characters outside the canvas bounds are safely skipped.
 */
export const writeTextIn2DArray = (
	chart: string[][],
	text: string,
	[x, y]: [number, number],
	align: HorizontalTextAlign = "left",
): void => {
	if (y < 0 || y >= chart.length || text.length === 0) return;

	const row = chart[y];
	const chars = Array.from(text);
	let startX = x;
	if (align === "center") {
		startX = x - Math.floor((chars.length - 1) / 2);
	} else if (align === "right") {
		startX = x - (chars.length - 1);
	}

	for (let i = 0; i < chars.length; i++) {
		const col = startX + i;
		if (col >= 0 && col < row.length) {
			row[col] = chars[i];
		}
	}
};
