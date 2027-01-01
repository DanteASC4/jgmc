import type { AsciiBarChartOptions } from "$types";

/**
 * Returns `[barHeight, barWidth]` swapped appropriately for horizontal (`"left"` / `"right"`) vs vertical placements.
 */
export const asciiCalcBarDims = (
	placement: AsciiBarChartOptions["placement"],
	dataPoint: number,
	barWidth: number,
) => {
	let trueBarHeight = dataPoint;
	let trueBarWidth = barWidth;

	if (placement === "left") {
		const tempS = trueBarWidth;
		trueBarWidth = trueBarHeight;
		trueBarHeight = tempS;
	} else if (placement === "top") {
		// Nothing
	} else if (placement === "right") {
		// Width -> height
		// Datapoint -> width
		// x = containerWidth - dataPoint
		// y = x
		const tempS = trueBarWidth;
		trueBarWidth = trueBarHeight;
		trueBarHeight = tempS;
	} else if (placement === "bottom") {
		// Nothing
	}

	return [trueBarHeight, trueBarWidth];
};

/**
 * Calculates half-open `[x1, y1, x2, y2)` bounds for a bar (`x1 <= x < x2`, `y1 <= y < y2`).
 */
export const asciiCalcBarCoords = (
	placement: AsciiBarChartOptions["placement"],
	gap: number,
	barWidth: number,
	barLenAsP: number,
	barNum: number,
	height: number,
	width: number,
): [number, number, number, number] => {
	let x1 = 0;
	let y1 = 0;
	let x2 = 0;
	let y2 = 0;

	/*
	When it's on top or bottom, x1..x2 is the bar width
	When it's on left or right, y1..y2 is the bar width
	*/
	const offset = gap * (barNum + 1) + barWidth * barNum;

	if (placement === "top") {
		x1 = offset;
		x2 = x1 + barWidth;
		y1 = 0;
		y2 = barLenAsP;
	} else if (placement === "right") {
		x1 = width - barLenAsP;
		x2 = width;
		y1 = offset;
		y2 = y1 + barWidth;
	} else if (placement === "bottom") {
		x1 = offset;
		x2 = x1 + barWidth;
		y1 = height - barLenAsP;
		y2 = height;
	} else if (placement === "left") {
		x1 = 0;
		x2 = barLenAsP;
		y1 = offset;
		y2 = y1 + barWidth;
	}

	return [x1, y1, x2, y2];
};

/**
 * Calculates `[x, y]` anchor coordinates for a bar's data label from half-open bar corners `[x1, y1)` and `[x2, y2)`.
 */
export const asciiCalcBarDataLabelCoords = (
	placement: AsciiBarChartOptions["placement"],
	isTopOrBottom: boolean,
	corner1: [number, number],
	corner2: [number, number],
): [number, number] => {
	const mid = isTopOrBottom
		? Math.floor((corner1[0] + corner2[0] - 1) / 2)
		: Math.floor((corner1[1] + corner2[1] - 1) / 2);

	if (placement === "top") {
		return [mid, corner2[1]];
	}
	if (placement === "right") {
		return [corner1[0] - 1, mid];
	}
	if (placement === "bottom") {
		return [mid, corner1[1] - 1];
	}
	return [corner2[0], mid];
};

/**
 * Returns `true` if cell `(cX, cY)` lies inside any bar's half-open `[x1, y1, x2, y2)` bounds.
 */
export const checkBounds = (
	cX: number,
	cY: number,
	bars: [number, number, number, number][],
) => {
	return bars.some(
		([x1, y1, x2, y2]) => cX >= x1 && cX < x2 && cY >= y1 && cY < y2,
	);
};

/**
 * Splits `totalBarLen` cells across `segments` using cumulative boundary rounding so the
 * allocated segment lengths are proportional and always sum exactly to `totalBarLen`.
 * Non-positive segments receive `0`.
 */
export const asciiCalcStackedSegmentLens = (
	segments: number[],
	stackTotal: number,
	totalBarLen: number,
): number[] => {
	if (segments.length === 0) return [];
	if (stackTotal <= 0 || totalBarLen <= 0) {
		return new Array<number>(segments.length).fill(0);
	}

	const lens: number[] = [];
	let cumVal = 0;
	let prevCells = 0;

	for (const val of segments) {
		if (val <= 0) {
			lens.push(0);
			continue;
		}
		cumVal += val;
		const nextCells = Math.round((cumVal / stackTotal) * totalBarLen);
		lens.push(Math.max(0, nextCells - prevCells));
		prevCells = nextCells;
	}

	return lens;
};

/**
 * Calculates half-open `[x1, y1, x2, y2)` bounds for each segment in a stacked bar,
 * stacking outward from the axis (base to tip).
 */
export const asciiCalcStackedBarCoords = (
	placement: AsciiBarChartOptions["placement"],
	gap: number,
	barWidth: number,
	segmentLens: number[],
	barNum: number,
	height: number,
	width: number,
): [number, number, number, number][] => {
	const offset = gap * (barNum + 1) + barWidth * barNum;
	const coords: [number, number, number, number][] = [];
	let cursor = 0;

	for (const segLen of segmentLens) {
		let x1 = 0;
		let y1 = 0;
		let x2 = 0;
		let y2 = 0;

		if (placement === "top") {
			x1 = offset;
			x2 = x1 + barWidth;
			y1 = cursor;
			y2 = cursor + segLen;
		} else if (placement === "right") {
			x1 = width - cursor - segLen;
			x2 = width - cursor;
			y1 = offset;
			y2 = y1 + barWidth;
		} else if (placement === "bottom") {
			x1 = offset;
			x2 = x1 + barWidth;
			y1 = height - cursor - segLen;
			y2 = height - cursor;
		} else if (placement === "left") {
			x1 = cursor;
			x2 = cursor + segLen;
			y1 = offset;
			y2 = y1 + barWidth;
		}

		coords.push([x1, y1, x2, y2]);
		cursor += segLen;
	}

	return coords;
};

/**
 * Calculates the actual gap size for ASCII bar charts based on the space left for gaps, number of gaps, and user-defined gap size.
 * @param spaceLeftForGap Space left for gaps after bar width calc
 * @param numGaps Number of gaps based on datapoints
 * @param gap Optional user-defined gap size
 * @returns Actual gap size
 */
export const asciiAutoBarGap = (
	spaceLeftForGap: number,
	numGaps: number,
	gap?: number,
) => {
	if (spaceLeftForGap <= 0 || numGaps <= 0) return 0;
	const maxGap = Math.floor(spaceLeftForGap / numGaps);
	if (gap === undefined || !Number.isSafeInteger(gap) || gap < 0) {
		return maxGap;
	}
	return Math.min(maxGap, gap);
};
