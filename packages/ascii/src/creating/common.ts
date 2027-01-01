import { clamp } from "@jgmc/core";
import {
	black,
	blue,
	bold,
	cyan,
	dim,
	getColorEnabled,
	gray,
	green,
	magenta,
	red,
	rgb24,
	underline,
	white,
	yellow,
} from "@std/fmt/colors";
import type {
	AsciiBasicColors,
	AsciiColor,
	AsciiGradientColor,
	AsciiGradientDirection,
	AsciiGradientMode,
	AsciiIntensity,
	AsciiTitleAlign,
	AsciiTitleUnderline,
	RGBObj,
} from "$types";

const BASIC_COLOR_RGB: Record<AsciiBasicColors, RGBObj> = {
	black: { r: 0, g: 0, b: 0 },
	red: { r: 229, g: 83, b: 75 },
	green: { r: 87, g: 171, b: 90 },
	yellow: { r: 198, g: 144, b: 38 },
	blue: { r: 83, g: 155, b: 245 },
	magenta: { r: 176, g: 131, b: 240 },
	cyan: { r: 57, g: 197, b: 207 },
	white: { r: 255, g: 255, b: 255 },
	gray: { r: 128, g: 128, b: 128 },
};

export type AsciiGradientStop = {
	rgb: RGBObj;
	/** Normalized stop position in `[0, 1]`. */
	offset: number;
};

/**
 * Converts an `AsciiColor` (named ANSI color, `#rgb` / `#rrggbb` hex, or `{ r, g, b }`) into an `RGBObj`.
 */
export const resolveAsciiColorToRgb = (color: AsciiColor): RGBObj => {
	if (typeof color === "object") {
		return {
			r: clamp(Math.round(color.r), 0, 255),
			g: clamp(Math.round(color.g), 0, 255),
			b: clamp(Math.round(color.b), 0, 255),
		};
	}

	if (color.startsWith("#")) {
		const raw = color.slice(1);
		const hex =
			raw.length === 3
				? raw
						.split("")
						.map((ch) => ch + ch)
						.join("")
				: raw;
		const parsed = Number.parseInt(hex, 16);
		if (!Number.isNaN(parsed)) {
			return {
				r: (parsed >> 16) & 0xff,
				g: (parsed >> 8) & 0xff,
				b: parsed & 0xff,
			};
		}
	}

	if (color in BASIC_COLOR_RGB) {
		return BASIC_COLOR_RGB[color as AsciiBasicColors];
	}

	return BASIC_COLOR_RGB.white;
};

/**
 * Parses an array of `AsciiGradientColor` entries (with optional `:percentage%` stops) into sorted normalized stops.
 */
export const parseAsciiGradientStops = (
	gradientColors: AsciiGradientColor[],
): AsciiGradientStop[] => {
	if (gradientColors.length === 0) return [];
	if (gradientColors.length === 1) {
		const entry = gradientColors[0];
		const colorPart =
			typeof entry === "string" && entry.includes(":")
				? (entry.split(":")[0] as AsciiColor)
				: (entry as AsciiColor);
		return [{ rgb: resolveAsciiColorToRgb(colorPart), offset: 0 }];
	}

	const stops: AsciiGradientStop[] = [];
	const lastIdx = gradientColors.length - 1;

	for (let i = 0; i < gradientColors.length; i++) {
		const entry = gradientColors[i];
		if (typeof entry === "string" && entry.includes(":")) {
			const [colorStr, pctStr] = entry.split(":");
			const pct = Number.parseFloat(pctStr.replace("%", ""));
			const offset = Number.isFinite(pct)
				? clamp(pct / 100, 0, 1)
				: i / lastIdx;
			stops.push({
				rgb: resolveAsciiColorToRgb(colorStr as AsciiColor),
				offset,
			});
		} else {
			stops.push({
				rgb: resolveAsciiColorToRgb(entry as AsciiColor),
				offset: i / lastIdx,
			});
		}
	}

	return stops.sort((a, b) => a.offset - b.offset);
};

/**
 * Samples an interpolated `{ r, g, b }` color along normalized gradient stops at `t` in `[0, 1]`.
 */
export const sampleGradientRgb = (
	stops: AsciiGradientStop[],
	t: number,
): RGBObj => {
	if (stops.length === 0) return BASIC_COLOR_RGB.white;
	const clampedT = clamp(t, 0, 1);
	if (stops.length === 1 || clampedT <= stops[0].offset) return stops[0].rgb;

	const last = stops[stops.length - 1];
	if (clampedT >= last.offset) return last.rgb;

	for (let i = 0; i < stops.length - 1; i++) {
		const a = stops[i];
		const b = stops[i + 1];
		if (clampedT >= a.offset && clampedT <= b.offset) {
			const span = b.offset - a.offset;
			const localT = span === 0 ? 0 : (clampedT - a.offset) / span;
			return {
				r: Math.round(a.rgb.r + (b.rgb.r - a.rgb.r) * localT),
				g: Math.round(a.rgb.g + (b.rgb.g - a.rgb.g) * localT),
				b: Math.round(a.rgb.b + (b.rgb.b - a.rgb.b) * localT),
			};
		}
	}

	return last.rgb;
};

const BASIC_ANSI_OPEN: Record<AsciiBasicColors, string> = {
	black: "\x1b[30m",
	red: "\x1b[31m",
	green: "\x1b[32m",
	yellow: "\x1b[33m",
	blue: "\x1b[34m",
	magenta: "\x1b[35m",
	cyan: "\x1b[36m",
	white: "\x1b[37m",
	gray: "\x1b[90m",
};

/**
 * Returns the 24-bit ANSI foreground open sequence for `rgb`, or `""` when color output is disabled.
 */
export const getAnsiRgbOpen = (rgb: RGBObj): string => {
	if (!getColorEnabled()) return "";
	return `\x1b[38;2;${rgb.r};${rgb.g};${rgb.b}m`;
};

/**
 * Returns the ANSI foreground open sequence for any `AsciiColor`, or `""` when color output is disabled.
 */
export const getAnsiFgOpen = (color: AsciiColor): string => {
	if (!getColorEnabled()) return "";
	if (typeof color === "object" || color.startsWith("#")) {
		return getAnsiRgbOpen(resolveAsciiColorToRgb(color));
	}
	return BASIC_ANSI_OPEN[color as AsciiBasicColors] ?? BASIC_ANSI_OPEN.white;
};

/**
 * Applies an ANSI basic color or 24-bit truecolor escape code to a string.
 */
export const colorString = (str: string, color: AsciiColor): string => {
	if (
		typeof color === "object" &&
		"r" in color &&
		"g" in color &&
		"b" in color
	) {
		return rgb24(str, resolveAsciiColorToRgb(color));
	}

	if (typeof color === "string" && color.startsWith("#")) {
		return rgb24(str, resolveAsciiColorToRgb(color));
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

/**
 * Applies a horizontal 24-bit RGB gradient across each character of a string.
 */
export const colorStringWithGradient = (
	str: string,
	stops: AsciiGradientStop[],
	direction: AsciiGradientDirection = "left-to-right",
): string => {
	if (str.length === 0 || stops.length === 0) return str;
	const chars = Array.from(str);
	const reverse =
		direction === "right-to-left" || direction === "bottom-to-top";
	return chars
		.map((ch, i) => {
			if (ch === " ") return ch;
			const rawT = chars.length > 1 ? i / (chars.length - 1) : 0;
			const t = reverse ? 1 - rawT : rawT;
			return rgb24(ch, sampleGradientRgb(stops, t));
		})
		.join("");
};

/**
 * Returns `n` space characters (clamped to `>= 0`).
 */
export const spaces = (n: number): string => " ".repeat(Math.max(0, n));

/**
 * Truncates `str` to at most `maxLength` characters, appending `"…"` if truncated.
 */
export const truncateString = (str: string, maxLength: number): string => {
	if (maxLength <= 0) return "";
	const chars = Array.from(str);
	if (chars.length > maxLength) {
		return `${chars.slice(0, maxLength - 1).join("")}…`;
	}
	return str;
};

/**
 * Inserts `adding` after every `interval` characters in `target`.
 */
export const insertEveryN = (
	target: string,
	adding: string,
	interval: number,
): string =>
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

export const computeGradientT = (
	x: number,
	y: number,
	originX: number,
	originY: number,
	spanX: number,
	spanY: number,
	direction: AsciiGradientDirection,
): number => {
	switch (direction) {
		case "left-to-right":
			return spanX > 1 ? (x - originX) / (spanX - 1) : 0;
		case "right-to-left":
			return spanX > 1 ? 1 - (x - originX) / (spanX - 1) : 0;
		case "top-to-bottom":
			return spanY > 1 ? (y - originY) / (spanY - 1) : 0;
		case "bottom-to-top":
			return spanY > 1 ? 1 - (y - originY) / (spanY - 1) : 0;
	}
};

/**
 * Fills a half-open rectangular region `[x1, y1)` .. `[x2, y2)` in a 2D character canvas using a 24-bit RGB gradient.
 * Supports `"individual"` (gradient spans the bar) and `"continuous"` (gradient spans the full canvas).
 */
export const fillAreaIn2DArrayWithGradient = (
	chart: string[][],
	corner1: [number, number],
	corner2: [number, number],
	char: string,
	stops: AsciiGradientStop[],
	direction: AsciiGradientDirection = "left-to-right",
	mode: AsciiGradientMode = "individual",
): void => {
	const height = chart.length;
	if (height === 0 || stops.length === 0) return;

	const rawMinX = Math.min(corner1[0], corner2[0]);
	const rawMaxX = Math.max(corner1[0], corner2[0]);
	const rawMinY = Math.min(corner1[1], corner2[1]);
	const rawMaxY = Math.max(corner1[1], corner2[1]);

	const minY = Math.max(0, rawMinY);
	const maxY = Math.min(height, rawMaxY);

	const originX = mode === "continuous" ? 0 : rawMinX;
	const originY = mode === "continuous" ? 0 : rawMinY;
	const spanX =
		mode === "continuous" ? (chart[0]?.length ?? 1) : rawMaxX - rawMinX;
	const spanY = mode === "continuous" ? height : rawMaxY - rawMinY;

	const isVertical =
		direction === "top-to-bottom" || direction === "bottom-to-top";

	for (let y = minY; y < maxY; y++) {
		const row = chart[y];
		const minX = Math.max(0, rawMinX);
		const maxX = Math.min(row.length, rawMaxX);
		if (minX >= maxX) continue;

		if (isVertical) {
			const t = computeGradientT(
				minX,
				y,
				originX,
				originY,
				spanX,
				spanY,
				direction,
			);
			row.fill(rgb24(char, sampleGradientRgb(stops, t)), minX, maxX);
		} else {
			for (let x = minX; x < maxX; x++) {
				const t = computeGradientT(
					x,
					y,
					originX,
					originY,
					spanX,
					spanY,
					direction,
				);
				row[x] = rgb24(char, sampleGradientRgb(stops, t));
			}
		}
	}
};

export type HorizontalTextAlign = "left" | "center" | "right";

export type WriteTextStyleOptions = {
	color?: AsciiColor;
	gradientStops?: AsciiGradientStop[];
	gradientDirection?: AsciiGradientDirection;
	gradientMode?: AsciiGradientMode;
};

/**
 * Writes a string horizontally into a 2D character canvas in place at `[x, y]`, with optional solid color or RGB gradient.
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
	style?: WriteTextStyleOptions,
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

	const stops = style?.gradientStops;
	const hasGradient = Boolean(stops && stops.length > 0);
	const gDir = style?.gradientDirection ?? "left-to-right";
	const gMode = style?.gradientMode ?? "individual";

	for (let i = 0; i < chars.length; i++) {
		const col = startX + i;
		if (col < 0 || col >= row.length) continue;

		const ch = chars[i];
		if (hasGradient && stops) {
			let t: number;
			if (gMode === "continuous") {
				t = computeGradientT(col, y, 0, 0, row.length, chart.length, gDir);
			} else {
				const rawT = chars.length > 1 ? i / (chars.length - 1) : 0;
				const reverse = gDir === "right-to-left" || gDir === "bottom-to-top";
				t = reverse ? 1 - rawT : rawT;
			}
			row[col] = rgb24(ch, sampleGradientRgb(stops, t));
		} else if (style?.color !== undefined) {
			row[col] = colorString(ch, style.color);
		} else {
			row[col] = ch;
		}
	}
};

/**
 * Applies ANSI intensity (`"dim"`, `"normal"`, or `"bold"`) to a string.
 */
export const applyAsciiIntensity = (
	str: string,
	intensity: AsciiIntensity,
): string => {
	if (intensity === "bold") return bold(str);
	if (intensity === "dim") return dim(str);
	return str;
};

/**
 * Applies ANSI SGR underline (`"none"`, `"single"` via `\x1b[4m`, or `"double"` via `\x1b[21m`) to a string.
 */
export const applyAsciiUnderline = (
	str: string,
	underlineStyle: AsciiTitleUnderline,
): string => {
	if (underlineStyle === "single") return underline(str);
	if (underlineStyle === "double") {
		return getColorEnabled() ? `\x1b[21m${str}\x1b[24m` : str;
	}
	return str;
};

export type FormatAsciiTitleOptions = {
	align: AsciiTitleAlign;
	color?: AsciiColor;
	intensity: AsciiIntensity;
	titleIntensity?: AsciiIntensity;
	underline: AsciiTitleUnderline;
};

/**
 * Formats an aligned, styled chart title row with optional color, underline, and intensity.
 * `titleIntensity` overrides `intensity`; when omitted it defaults to `"bold"` for normal charts
 * and inherits `intensity` otherwise.
 */
export const formatAsciiTitleRow = (
	title: string,
	chartVisualWidth: number,
	{
		align,
		color,
		intensity,
		titleIntensity,
		underline: underlineStyle,
	}: FormatAsciiTitleOptions,
): string => {
	const safeTitle = truncateString(title, Math.max(1, chartVisualWidth));
	const safeTitleLen = Array.from(safeTitle).length;
	let padLeft = 0;
	if (align === "center") {
		padLeft = Math.floor((chartVisualWidth - safeTitleLen) / 2);
	} else if (align === "right") {
		padLeft = chartVisualWidth - safeTitleLen;
	}

	const resolvedIntensity: AsciiIntensity =
		titleIntensity ?? (intensity === "normal" ? "bold" : intensity);

	let styled = color !== undefined ? colorString(safeTitle, color) : safeTitle;
	styled = applyAsciiUnderline(styled, underlineStyle);
	styled = applyAsciiIntensity(styled, resolvedIntensity);
	return `${spaces(padLeft)}${styled}`;
};

const ANSI_ESC = "\x1b";
export const ANSI_FG_CLOSE = "\x1b[39m";

const parseAnsiFgCell = (cell: string): [string, string] | null => {
	if (!cell.startsWith("\x1b[") || !cell.endsWith(ANSI_FG_CLOSE)) return null;
	const mIdx = cell.indexOf("m", 2);
	const closeStart = cell.length - ANSI_FG_CLOSE.length;
	if (mIdx <= 2 || mIdx >= closeStart) return null;
	for (let i = 2; i < mIdx; i++) {
		const code = cell.charCodeAt(i);
		if ((code < 48 || code > 57) && code !== 59) return null;
	}
	if (cell.indexOf(ANSI_ESC, mIdx + 1) !== closeStart) return null;
	return [cell.slice(0, mIdx + 1), cell.slice(mIdx + 1, closeStart)];
};

/**
 * Joins a row of styled cells while coalescing adjacent cells that share the same ANSI foreground code.
 * Keeps foreground color open across plain spaces (where foreground is invisible) and omits redundant
 * resets between consecutive foreground color switches, emitting a single close at unstyled text or row end.
 */
export const joinStyledRow = (row: string[]): string => {
	let result = "";
	let activeOpen: string | null = null;

	for (const cell of row) {
		if (cell === " ") {
			result += " ";
			continue;
		}
		const parsed = parseAnsiFgCell(cell);
		if (parsed) {
			const [open, body] = parsed;
			if (open === activeOpen) {
				result += body;
			} else {
				result += open + body;
				activeOpen = open;
			}
		} else {
			if (activeOpen !== null) {
				result += ANSI_FG_CLOSE;
				activeOpen = null;
			}
			result += cell;
		}
	}

	if (activeOpen !== null) result += ANSI_FG_CLOSE;
	return result;
};
