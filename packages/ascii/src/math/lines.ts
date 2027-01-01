import { clamp, roundTo } from "@jgmc/core";

/**
 * Rounds an axis bound strictly outward so data peaks/troughs never clip,
 * scaling step size by magnitude so small datasets aren't inflated to 10.
 */
const niceOuterBound = (value: number, dir: "up" | "down"): number => {
	if (value === 0) return 0;
	const abs = Math.abs(value);
	if (abs < 1) return value;
	if (abs < 10) return dir === "up" ? Math.ceil(value) : Math.floor(value);
	return roundTo(value, 10, dir);
};

/**
 * Normalizes `number[] | number[][]` input into a 2D array of numeric series.
 */
export const normalizeLineSeries = (
	data: number[] | number[][],
): number[][] => {
	if (data.length === 0) return [];
	if (typeof data[0] === "number") {
		return [data as number[]];
	}
	return data as number[][];
};

/**
 * Resolves the Y-axis `[min, max]` bounds across all series, rounding outward so
 * no data point is clipped while respecting optional user overrides.
 */
export const resolveLineBounds = (
	series: number[][],
	min?: number,
	max?: number,
): { min: number; max: number } => {
	const flat = series.flat().filter((v) => Number.isFinite(v));
	if (flat.length === 0) {
		return { min: min ?? 0, max: max ?? 0 };
	}

	const dataMin = Math.min(...flat);
	const dataMax = Math.max(...flat);

	const resolvedMin =
		min !== undefined ? min : dataMin < 0 ? niceOuterBound(dataMin, "down") : 0;
	const resolvedMax =
		max !== undefined ? max : dataMax > 0 ? niceOuterBound(dataMax, "up") : 0;

	if (resolvedMax < resolvedMin) {
		return { min: resolvedMax, max: resolvedMin };
	}
	return { min: resolvedMin, max: resolvedMax };
};

/**
 * Maps a numeric value to an integer Y coordinate in `[0, maxY]` where `0` is top (`max`)
 * and `maxY` is bottom (`min`).
 */
export const mapValueToY = (
	value: number,
	min: number,
	max: number,
	maxY: number,
): number => {
	if (maxY <= 0) return 0;
	const range = max - min;
	if (range <= 0) return Math.floor(maxY / 2);
	const ratio = clamp((value - min) / range, 0, 1);
	return Math.round((1 - ratio) * maxY);
};

/**
 * Integer Bresenham rasterizer returning all `[x, y]` grid points along the segment `(x0, y0) -> (x1, y1)`.
 */
export const bresenhamLine = (
	x0: number,
	y0: number,
	x1: number,
	y1: number,
): [number, number][] => {
	const points: [number, number][] = [];
	let cx = Math.round(x0);
	let cy = Math.round(y0);
	const tx = Math.round(x1);
	const ty = Math.round(y1);

	const dx = Math.abs(tx - cx);
	const dy = Math.abs(ty - cy);
	const sx = cx < tx ? 1 : -1;
	const sy = cy < ty ? 1 : -1;
	let err = dx - dy;

	while (true) {
		points.push([cx, cy]);
		if (cx === tx && cy === ty) break;
		const e2 = 2 * err;
		if (e2 > -dy) {
			err -= dy;
			cx += sx;
		}
		if (e2 < dx) {
			err += dx;
			cy += sy;
		}
	}

	return points;
};

/**
 * Samples a numeric series linearly across `width` columns into integer row indices in `[0, height - 1]`.
 */
export const sampleSeriesRows = (
	values: number[],
	width: number,
	height: number,
	min: number,
	max: number,
): number[] => {
	if (values.length === 0 || width <= 0 || height <= 0) return [];
	const maxY = height - 1;
	const rows: number[] = [];

	if (values.length === 1) {
		const row = mapValueToY(values[0], min, max, maxY);
		return new Array<number>(width).fill(row);
	}

	const lastIdx = values.length - 1;
	for (let col = 0; col < width; col++) {
		const pos = width > 1 ? (col / (width - 1)) * lastIdx : 0;
		const lo = Math.floor(pos);
		const hi = Math.min(lastIdx, lo + 1);
		const frac = pos - lo;
		const val = values[lo] + (values[hi] - values[lo]) * frac;
		rows.push(mapValueToY(val, min, max, maxY));
	}

	return rows;
};

/**
 * Assigns each preferred row to the closest available unique row in `[0, totalRows - 1]`
 * so right-side endpoint labels do not collide on the same row.
 */
export const assignNonOverlappingRows = (
	preferredRows: number[],
	totalRows: number,
): number[] => {
	if (totalRows <= 0) return preferredRows.map(() => -1);
	const used = new Set<number>();
	const assigned: number[] = [];

	for (const pref of preferredRows) {
		const clamped = clamp(Math.round(pref), 0, totalRows - 1);
		if (!used.has(clamped)) {
			used.add(clamped);
			assigned.push(clamped);
			continue;
		}

		let placed = -1;
		for (let dist = 1; dist < totalRows; dist++) {
			const down = clamped + dist;
			if (down < totalRows && !used.has(down)) {
				placed = down;
				break;
			}
			const up = clamped - dist;
			if (up >= 0 && !used.has(up)) {
				placed = up;
				break;
			}
		}

		if (placed !== -1) used.add(placed);
		assigned.push(placed);
	}

	return assigned;
};
