import {
	asPercent,
	autoMaxNumerical,
	clamp,
	getDataLabelText,
	getOnlyItemOrWrap,
	sumArray,
} from "@jgmc/core";
import type { AsciiBarChartOptions } from "$types";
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
} from "./math/bars.ts";

const AsciiBarChartDefaults = {
	placement: "bottom",
	barCharacter: "solid",
	barWidth: 3,
	width: 80,
	height: 24,
	colors: "white",
	dataLabelColors: "white",
	labelColors: "white",
	gradientDirection: "left-to-right",
	gradientMode: "individual",
	titleAlign: "center",
} as const;

/**
 * Renders a bar chart as an ANSI-styled terminal / ASCII string.
 * Supports all four placements (`"bottom"`, `"top"`, `"left"`, `"right"`),
 * solid or 24-bit RGB gradient coloring for bars, data labels, and category labels,
 * axis lines with scale markers, and aligned titles.
 */
export function asciiBarchart({
	data,
	placement = AsciiBarChartDefaults.placement,
	barCharacter = AsciiBarChartDefaults.barCharacter,
	barWidth = AsciiBarChartDefaults.barWidth,
	gap,
	width = AsciiBarChartDefaults.width,
	height = AsciiBarChartDefaults.height,
	colors = AsciiBarChartDefaults.colors,
	gradientColors,
	gradientDirection = AsciiBarChartDefaults.gradientDirection,
	gradientMode = AsciiBarChartDefaults.gradientMode,
	title,
	titleAlign = AsciiBarChartDefaults.titleAlign,
	titleColor,
	axisColor,
	labels,
	labelColors = AsciiBarChartDefaults.labelColors,
	labelGradientColors,
	dataLabels,
	dataLabelColors = AsciiBarChartDefaults.dataLabelColors,
	dataLabelGradientColors,
}: AsciiBarChartOptions): string {
	const dataPointsAmt = data.length;
	if (dataPointsAmt === 0) return "";

	const chosenChar = getChosenChar(barCharacter);
	const autoMax = autoMaxNumerical(data);
	const aMaxStr = String(autoMax);
	const toporbottom = placement === "top" || placement === "bottom";
	const barSurfaceNoAxis = Math.max(1, toporbottom ? width - 1 : height - 1);
	const sum =
		dataLabels === "percentage" || typeof dataLabels === "function"
			? sumArray(data)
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
		? data.map((v, i) => getDataLabelText(dataLabels, v, sum, i))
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
		const dataP = data[i];
		let realBarLen = 0;
		if (dataP > 0 && autoMax > 0) {
			const dataPAsP = Math.round(clamp(asPercent(dataP, autoMax), 0, 100));
			realBarLen = Math.max(1, Math.round(adjacentSurface * (dataPAsP / 100)));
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

	for (let i = 0; i < barLocs.length; i++) {
		const [x1, y1, x2, y2] = barLocs[i];
		const corner1: [number, number] = [x1, y1];
		const corner2: [number, number] = [x2, y2];

		if (barGradientStops.length > 0) {
			fillAreaIn2DArrayWithGradient(
				chartCanvas,
				corner1,
				corner2,
				chosenChar,
				barGradientStops,
				gradientDirection,
				gradientMode,
			);
		} else {
			const barColor = getOnlyItemOrWrap(colors, i);
			fillAreaIn2DArrayWithChar(
				chartCanvas,
				corner1,
				corner2,
				colorString(chosenChar, barColor),
			);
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
