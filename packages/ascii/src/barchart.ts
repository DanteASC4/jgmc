import {
	asPercent,
	autoBarWidth,
	autoMaxNumerical,
	clamp,
	getDataLabelText,
	sumArray,
} from "@jgmc/core";
import { bold } from "@std/fmt/colors";
import type { AsciiBarChartOptions } from "$types";
import {
	createHorizontalBar,
	createRect,
	createVerticalBar,
	getChosenChar,
	literalDataLabel,
	percentageDataLabel,
} from "./creating/barparts.ts";
import {
	colorString,
	fillAreaIn2DArrayWithChar,
	insertEveryN,
	spaces,
	truncateString,
	writeTextIn2DArray,
} from "./creating/common.ts";
import {
	asciiAutoBarGap,
	asciiCalcBarCoords,
	asciiCalcBarDataLabelCoords,
	asciiCalcBarDims,
	checkBounds,
} from "./math/bars.ts";

// import { getDataLabelText } from "../../core/src/common.ts";

const AsciiBarChartDefaults = {
	placement: "bottom",
	barCharacter: "solid",
	barWidth: 3,
	gap: 3,
	width: 80,
	height: 24,
	color: "white",
	dataLabelColors: "white",
} as const;

export function asciiBarchart({
	data,
	placement = AsciiBarChartDefaults.placement,
	barCharacter = AsciiBarChartDefaults.barCharacter,
	barWidth = AsciiBarChartDefaults.barWidth,
	gap,
	width = AsciiBarChartDefaults.width,
	height = AsciiBarChartDefaults.height,
	colors = [AsciiBarChartDefaults.color],
	title,
	dataLabels,
	dataLabelColors = [AsciiBarChartDefaults.dataLabelColors],
}: AsciiBarChartOptions): string {
	const dataPointsAmt = data.length;
	if (dataPointsAmt === 0) return "";

	const chosenChar = getChosenChar(barCharacter);
	const autoMax = autoMaxNumerical(data);
	const aMaxLen = String(autoMax).length;
	const toporbottom = placement === "top" || placement === "bottom";
	const barSurfaceNoAxis = Math.max(1, toporbottom ? width - 1 : height - 1);
	const sum = sumArray(data);
	const numGaps = dataPointsAmt + 1;
	// ? Sub 1 for axis char; keep at least 1 cell per bar so bars never vanish
	const maxBarWidth = Math.max(1, Math.floor(barSurfaceNoAxis / dataPointsAmt));
	// ? Clamp bar width to [1, maxBarWidth] so chart stays valid and avoids overflow
	const actualBarWidth = clamp(Math.floor(barWidth), 1, maxBarWidth);
	const barsTotalWidth = dataPointsAmt * actualBarWidth;
	const spaceLeftForGap = barSurfaceNoAxis - barsTotalWidth;
	const trueGap = asciiAutoBarGap(spaceLeftForGap, numGaps, gap);

	// ? Enforce a minimum contrstraint on the cross axis based on bar placement so there's always at least enough space to show stuff
	const realWidth = toporbottom
		? Math.max(
				barsTotalWidth,
				clamp(numGaps * trueGap + barsTotalWidth, 1, width),
			)
		: width;
	const realHeight = toporbottom
		? height
		: Math.max(
				barsTotalWidth,
				clamp(numGaps * trueGap + barsTotalWidth, 1, height),
			);

	const adjacentSurface = Math.max(
		1,
		toporbottom ? realHeight - 1 : realWidth - 1,
	);
	const barLocs: [number, number, number, number][] = [];
	const barDataLabels: { text: string; coords: [number, number] }[] = [];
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
			const rawLabel = getDataLabelText(dataLabels, dataP, sum, i);
			const text = toporbottom
				? truncateString(rawLabel, maxVerticalLabelLen)
				: rawLabel;
			const coords = asciiCalcBarDataLabelCoords(
				placement,
				toporbottom,
				[barLoc[0], barLoc[1]],
				[barLoc[2], barLoc[3]],
			);
			barDataLabels.push({ text, coords });
		}
	}

	console.log(`      wxh`);
	console.log(`give: ${width}x${height}`);
	// console.log(`true: ${trueWidth}x${trueHeight}`)
	console.log(`real: ${realWidth}x${realHeight}`);
	console.log(`actualBarWidth: ${actualBarWidth}`);
	console.log(`userBarWidth: ${barWidth}`);
	console.log(`maxBarWidth: ${maxBarWidth}`);
	console.log(`barsTotalWidth: ${barsTotalWidth}`);
	console.log(`spaceLeftForGap: ${spaceLeftForGap}`);
	console.log(`barSurfaceNoAxis: ${barSurfaceNoAxis}`);
	console.log(`numGaps: ${numGaps}`);
	console.log(`trueGap: ${trueGap}`);
	console.log(`userGap: ${gap}`);

	const thechart = createRect(realHeight, realWidth, "@");
	for (const loc of barLocs) {
		const corner1: [number, number] = [loc[0], loc[1]];
		const corner2: [number, number] = [loc[2], loc[3]];
		console.log(
			`(${corner1[0]},${corner1[1]}) -> (${corner2[0]},${corner2[1]})`,
		);
		fillAreaIn2DArrayWithChar(thechart, corner1, corner2, chosenChar);
	}

	if (barDataLabels.length > 0) {
		const labelAlign = toporbottom
			? "center"
			: placement === "left"
				? "left"
				: "right";
		for (const { text, coords } of barDataLabels) {
			writeTextIn2DArray(thechart, text, coords, labelAlign);
		}
	}

	console.log(thechart.map((l) => l.join("")).join("\n"));

	return "0";
}
