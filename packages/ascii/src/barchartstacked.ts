import {
	asPercent,
	autoMaxNumerical,
	clamp,
	getDataLabelText,
	getOnlyItemOrWrap,
	sumArray,
} from "@jgmc/core";
import type { AsciiBarChartStackedOptions, AsciiColors } from "$types";
import { assembleAsciiBarChart } from "./creating/barlayout.ts";
import { createRect, getChosenChar } from "./creating/barparts.ts";
import {
	colorString,
	fillAreaIn2DArrayWithChar,
	fillAreaIn2DArrayWithGradient,
	parseAsciiGradientStops,
	truncateString,
	type WriteTextStyleOptions,
	writeTextIn2DArray,
} from "./creating/common.ts";
import {
	asciiAutoBarGap,
	asciiCalcBarCoords,
	asciiCalcBarDataLabelCoords,
	asciiCalcStackedBarCoords,
	asciiCalcStackedSegmentLens,
} from "./math/bars.ts";

const DEFAULT_STACKED_COLORS: AsciiColors = [
	"cyan",
	"magenta",
	"yellow",
	"green",
	"blue",
	"red",
];

const AsciiBarChartStackedDefaults = {
	placement: "bottom",
	barCharacter: "solid",
	barWidth: 3,
	width: 80,
	height: 24,
	colors: DEFAULT_STACKED_COLORS,
	dataLabelColors: "white",
	labelColors: "white",
	gradientDirection: "left-to-right",
	gradientMode: "individual",
	titleAlign: "center",
} as const;

/**
 * Renders a stacked bar chart as an ANSI-styled terminal / ASCII string.
 * Each sub-array in `data` forms one stacked bar whose segments grow outward from the axis.
 * Supports all four placements (`"bottom"`, `"top"`, `"left"`, `"right"`),
 * per-segment colors or bar characters, 24-bit RGB gradients, stack-total data labels,
 * category labels, axis lines with scale markers, and aligned titles.
 */
export function asciiBarchartStacked({
	data,
	placement = AsciiBarChartStackedDefaults.placement,
	barCharacter = AsciiBarChartStackedDefaults.barCharacter,
	barWidth = AsciiBarChartStackedDefaults.barWidth,
	gap,
	width = AsciiBarChartStackedDefaults.width,
	height = AsciiBarChartStackedDefaults.height,
	colors = AsciiBarChartStackedDefaults.colors,
	gradientColors,
	gradientDirection = AsciiBarChartStackedDefaults.gradientDirection,
	gradientMode = AsciiBarChartStackedDefaults.gradientMode,
	title,
	titleAlign = AsciiBarChartStackedDefaults.titleAlign,
	titleColor,
	axisColor,
	labels,
	labelColors = AsciiBarChartStackedDefaults.labelColors,
	labelGradientColors,
	dataLabels,
	dataLabelColors = AsciiBarChartStackedDefaults.dataLabelColors,
	dataLabelGradientColors,
}: AsciiBarChartStackedOptions): string {
	const dataPointsAmt = data.length;
	if (dataPointsAmt === 0) return "";

	// Clamp negative segment values to 0 so totals and segment ratios stay well-defined
	const stackTotals = data.map((stack) =>
		stack.reduce((acc, v) => acc + Math.max(v, 0), 0),
	);
	const autoMax = autoMaxNumerical(stackTotals);
	const aMaxStr = String(autoMax);
	const toporbottom = placement === "top" || placement === "bottom";
	const barSurfaceNoAxis = Math.max(1, toporbottom ? width - 1 : height - 1);
	const sum =
		dataLabels === "percentage" || typeof dataLabels === "function"
			? sumArray(stackTotals)
			: 0;
	const numGaps = dataPointsAmt + 1;

	// Sub 1 for axis char; keep at least 1 cell per bar so bars never vanish
	const maxBarWidth = Math.max(1, Math.floor(barSurfaceNoAxis / dataPointsAmt));
	const actualBarWidth = clamp(Math.floor(barWidth), 1, maxBarWidth);
	const barsTotalWidth = dataPointsAmt * actualBarWidth;
	const spaceLeftForGap = barSurfaceNoAxis - barsTotalWidth;
	const trueGap = asciiAutoBarGap(spaceLeftForGap, numGaps, gap);

	const realWidth = toporbottom
		? Math.max(
				barsTotalWidth,
				clamp(numGaps * trueGap + barsTotalWidth, 1, width),
			)
		: Math.max(1, Math.floor(width));
	const realHeight = toporbottom
		? Math.max(1, Math.floor(height))
		: Math.max(
				barsTotalWidth,
				clamp(numGaps * trueGap + barsTotalWidth, 1, height),
			);

	const rawDataLabels = dataLabels
		? stackTotals.map((total, i) => getDataLabelText(dataLabels, total, sum, i))
		: [];
	const maxHorizontalDataLabelLen =
		!toporbottom && rawDataLabels.length > 0
			? Math.max(0, ...rawDataLabels.map((l) => Array.from(l).length))
			: 0;
	const horizontalDataLabelReserve =
		!toporbottom && maxHorizontalDataLabelLen > 0
			? Math.min(maxHorizontalDataLabelLen + 1, Math.max(0, realWidth - 1))
			: 0;

	const adjacentSurface = Math.max(
		1,
		toporbottom ? realHeight - 1 : realWidth - horizontalDataLabelReserve,
	);

	const barLocs: [number, number, number, number][] = [];
	const stackSegmentLocs: [number, number, number, number][][] = [];
	const barDataLabels: {
		text: string;
		coords: [number, number];
		index: number;
	}[] = [];
	const maxVerticalLabelLen = Math.max(
		actualBarWidth,
		actualBarWidth + trueGap - 1,
	);

	for (let i = 0; i < dataPointsAmt; i++) {
		const stackTotal = stackTotals[i];
		let realBarLen = 0;
		if (stackTotal > 0 && autoMax > 0) {
			const stackAsP = Math.round(
				clamp(asPercent(stackTotal, autoMax), 0, 100),
			);
			realBarLen = Math.max(1, Math.round(adjacentSurface * (stackAsP / 100)));
		}

		const barLoc = asciiCalcBarCoords(
			placement,
			trueGap,
			actualBarWidth,
			realBarLen,
			i,
			realHeight,
			realWidth,
		);
		barLocs.push(barLoc);

		const segmentLens = asciiCalcStackedSegmentLens(
			data[i],
			stackTotal,
			realBarLen,
		);
		const segCoords = asciiCalcStackedBarCoords(
			placement,
			trueGap,
			actualBarWidth,
			segmentLens,
			i,
			realHeight,
			realWidth,
		);
		stackSegmentLocs.push(segCoords);

		if (dataLabels) {
			const rawLabel = rawDataLabels[i];
			const text = toporbottom
				? truncateString(rawLabel, maxVerticalLabelLen)
				: rawLabel;
			const baseCoords = asciiCalcBarDataLabelCoords(
				placement,
				toporbottom,
				[barLoc[0], barLoc[1]],
				[barLoc[2], barLoc[3]],
			);
			const coords: [number, number] = toporbottom
				? baseCoords
				: placement === "left"
					? [baseCoords[0] + (realBarLen > 0 ? 1 : 0), baseCoords[1]]
					: [baseCoords[0] - (realBarLen > 0 ? 1 : 0), baseCoords[1]];
			barDataLabels.push({ text, coords, index: i });
		}
	}

	const barGradientStops =
		gradientColors && gradientColors.length > 0
			? parseAsciiGradientStops(gradientColors)
			: [];
	const dataLabelGradientStops =
		dataLabelGradientColors && dataLabelGradientColors.length > 0
			? parseAsciiGradientStops(dataLabelGradientColors)
			: [];
	const labelGradientStops =
		labelGradientColors && labelGradientColors.length > 0
			? parseAsciiGradientStops(labelGradientColors)
			: [];

	const chartCanvas = createRect(realHeight, realWidth, " ");

	for (let i = 0; i < stackSegmentLocs.length; i++) {
		const segments = stackSegmentLocs[i];
		for (let si = 0; si < segments.length; si++) {
			const [x1, y1, x2, y2] = segments[si];
			if (x2 <= x1 || y2 <= y1) continue;

			const corner1: [number, number] = [x1, y1];
			const corner2: [number, number] = [x2, y2];
			const segChar = getChosenChar(getOnlyItemOrWrap(barCharacter, si));

			if (barGradientStops.length > 0) {
				fillAreaIn2DArrayWithGradient(
					chartCanvas,
					corner1,
					corner2,
					segChar,
					barGradientStops,
					gradientDirection,
					gradientMode,
				);
			} else {
				const segColor = getOnlyItemOrWrap(colors, si);
				fillAreaIn2DArrayWithChar(
					chartCanvas,
					corner1,
					corner2,
					colorString(segChar, segColor),
				);
			}
		}
	}

	if (barDataLabels.length > 0) {
		const labelAlign = toporbottom
			? "center"
			: placement === "left"
				? "left"
				: "right";
		for (const { text, coords, index } of barDataLabels) {
			const style: WriteTextStyleOptions =
				dataLabelGradientStops.length > 0
					? {
							gradientStops: dataLabelGradientStops,
							gradientDirection,
							gradientMode,
						}
					: { color: getOnlyItemOrWrap(dataLabelColors, index) };
			writeTextIn2DArray(chartCanvas, text, coords, labelAlign, style);
		}
	}

	return assembleAsciiBarChart({
		chartCanvas,
		barLocs,
		placement,
		realWidth,
		realHeight,
		aMaxStr,
		maxVerticalLabelLen,
		labels,
		labelColors,
		labelGradientStops,
		gradientDirection,
		gradientMode,
		axisColor,
		title,
		titleAlign,
		titleColor,
	});
}
