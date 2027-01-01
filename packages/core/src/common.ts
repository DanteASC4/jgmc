import type { BarChartOptionsBase } from "@jgmc/core";
import type { ImageLabel, Labels } from "$types";

/**
 * Utility function to calculate an automatic gap size between items based on the length of the surface and the number of items.
 * @param surfaceLength - length of the surface the items are being placed on (e.g. width of a bar chart)
 * @param numItems - number of items being placed on the surface (e.g. number of bars in a bar chart)
 * @returns calculated gap size between items, which is 1/4 of the average space allocated for each item on the surface
 */
export const autoGap = (surfaceLength: number, numItems: number): number => {
	return surfaceLength / numItems / 4;
};

/**
 * Utility function that calculates the number of datapoints that would need iteration.
 * This is useful as if there are more labels than datapoints, the chart will take that datapoint as `0`.
 * @param data - data array passed into the chart function
 * @param hasLabels - whether there are any form of labels present
 * @param labels - potential labels array
 * @param imageLabels - potential image label array
 * @returns True amount of datapoints for iteration
 */
export const calcDataPointsAmt = (
	data: number[],
	hasLabels: boolean,
	labels?: string[],
	imageLabels?: ImageLabel[],
): number => {
	if (!hasLabels) return data.length;
	return Math.max(
		data.length,
		labels ? labels.length : imageLabels ? imageLabels.length : 0,
	);
};

/**
 * Utility function to calculate the percentage of a number relative to another number.
 * @param num - decimal number
 * @param ofnum - number to calculate the percentage of
 * @returns percentage value
 */
export const asPercent = (num: number, ofnum: number): number => {
	return (num * 100) / ofnum;
};

/**
 * Utility function to round a number to the nearest target, with optional direction to round up or down.
 * @param n - number to be rounded
 * @param t - target to round to
 * @param upDown - direction to round ("up" or "down")
 * @returns rounded number
 */
export const roundTo = (n: number, t = 10, upDown?: "up" | "down"): number => {
	if (upDown === "up") return Math.ceil(n / t) * t;
	if (upDown === "down") return Math.floor(n / t) * t;
	return Math.round(n / t) * t;
};

/**
 * Utility function to round a number to the nearest 10th, **up or down**
 * @param n - number to round to nearest 10
 * @returns number rounded to nearest 10
 */
export const roundToTen = (n: number): number => roundTo(n);

/**
 * Utility function to round a number **up** to the nearest 10th
 * @param n - number to round up
 * @returns number rounded up to nearest 10th
 */
export const roundUpToTen = (n: number): number => roundTo(n, 10, "up");

/**
 * Utility function to round a number **up** to the nearest 100th
 * @param n - number to round up
 * @returns number rounded up to nearest 100th
 */
export const roundUpTo100 = (n: number): number => roundTo(n, 100, "up");

/**
 * Simple distance formula implementation
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @returns resulting distance between two given points
 */
export const distTwoPoint = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
): number => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

/**
 * Simple midpoint formula implementation
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @returns midpoint coordinates between two given points
 */
export const midpoint = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
): [number, number] => [(x1 + x2) / 2, (y1 + y2) / 2];

/**
 * A utility function to get a single item from an array or just return the item if it's not an array. If it's an array, it wraps around using the index and modulo.
 *
 * This is useful for options that are meant to wrap around, but for users can also just be a single value, allowing for easy supporting of alternating values & single values.
 *
 * Example:
 * ```ts
 * getOnlyItemOrWrap("red", 0) // "red"
 * getOnlyItemOrWrap(["red", "blue"], 0) // "red"
 * getOnlyItemOrWrap(["red", "blue"], 1) // "blue"
 * getOnlyItemOrWrap(["red", "blue"], 2) // "red"
 * ```
 *
 * ---
 *
 * @param v - Arraylike or single item value
 * @param i - Index being grabbed from the value (if arraylike)
 * @returns - A single item, either from the array wrapping around or if it's just one thing then that's given back
 */
export const getOnlyItemOrWrap = <T>(v: T | T[], i: number): T => {
	if (Array.isArray(v)) return v[i % v.length];
	return v;
};

/**
 * This utility function is currently used by both pie & donut charts. It sums the previous angle radians for a given index, used in the calculations for slice centroids.
 */
export const sumPrevAngleRads = (
	i: number,
	asCoords: [number, number, number][],
	asPercentages: number[],
	totalLength: number,
	radius: number,
): number =>
	asCoords
		.slice(0, i)
		.map((_, idx) => (totalLength * asPercentages[idx]) / radius)
		.reduce((curr, prev) => prev + curr, 0);

/**
 * Creates datalabel text based on datalabel choice
 * @param datalabelChoice - `"literal"`, `"percentage"`, or a custom formatter function `(value, index, sum) => string`.
 * @param dataPoint - The individual data point value for which the label text is being generated.
 * @param sum - Sum of all data points
 * @param index - Index of the data point (or series for line charts)
 * @returns The generated data label text
 */
export const getDataLabelText = (
	datalabelChoice: Labels["dataLabels"],
	dataPoint: number,
	sum: number,
	index = 0,
): string => {
	if (typeof datalabelChoice === "function") {
		return datalabelChoice(dataPoint, index, sum);
	}
	return datalabelChoice === "literal"
		? `${dataPoint}`
		: `${asPercent(dataPoint, sum).toFixed(1)}%`;
};

/**
 * Calculates the x and y offsets for image labels based on the specified placement of bars in a chart.
 * The offsets shift the image labels slightly away from the bars to avoid overlap.
 * @param placement - The placement of bars in the chart, which can be "top", "bottom", "left", or "right".
 * @returns A tuple containing the x and y offsets for image labels based on the specified placement.
 */
export const calcImageLabelOffset = (
	placement: BarChartOptionsBase["placement"],
): [number, number] => {
	const xOffset =
		placement === "top" || placement === "bottom"
			? 0
			: placement === "left"
				? 15
				: -15;
	const yOffset =
		placement === "left" || placement === "right"
			? 0
			: placement === "top"
				? 15
				: -15;

	return [xOffset, yOffset];
};

export const classNames = {
	labelTextEle: "jgmc-text",
	imageLabelGroupEle: "jgmc-image-label-group",
	imageLabelEle: "jgmc-image-label",
	centerLabelEle: "jgmc-center-label",
	rectEle: "jgmc-rect",
	groupEle: "jgmc-group",
	svgEle: "jgmc-svg",
	pathEle: "jgmc-path",
	areaEle: "jgmc-area",
	legendEle: "jgmc-legend",
	legendItemEle: "jgmc-legend-item",
	legendSwatchEle: "jgmc-legend-swatch",
	legendLabelEle: "jgmc-legend-label",
	legendValueEle: "jgmc-legend-value",
	tooltipEle: "jgmc-tooltip",
} as const;

/**
 * Combines a base class name with an optional user-provided class string.
 * Empty or whitespace-only user classes are ignored.
 */
export const mergeClassNames = (
	baseClass: string,
	userClass?: string,
): string => {
	const trimmed = userClass?.trim();
	return trimmed ? `${baseClass} ${trimmed}` : baseClass;
};
