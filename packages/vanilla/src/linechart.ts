import {
	autoMaxNumerical,
	autoMinNumerical,
	autoOffset,
	buildAreaPath,
	calcSmoothControlPoints,
	classNames,
	genCoordsStraight,
	getDataLabelText,
	getOnlyItemOrWrap,
	LineChartDefaults,
	type LineChartOptions,
	randId,
	roundUpTo100,
} from "@jgmc/core";
import {
	createLinearGradient,
	createPathChartMask,
} from "./creating/gradients.ts";
import { createImageLabel, createTextLabel } from "./creating/labels.ts";
import { createPath, createSvg } from "./creating/svg.ts";

export function linechart({
	data,
	id,
	class: className,
	labels,
	labelColors = LineChartDefaults.labelColors,
	dataLabels,
	imageLabels,
	height,
	width,
	vWidth,
	vHeight,
	min = LineChartDefaults.min,
	max,
	lineType = LineChartDefaults.lineType,
	fullWidthLine = LineChartDefaults.fullWidthLine,
	cap = [LineChartDefaults.cap],
	thickness,
	colors = LineChartDefaults.colors,
	fillColors,
	strokeWidths,
	gradientColors,
	gradientMode,
	gradientDirection,
	area = LineChartDefaults.area,
	areaGradientColors,
	areaGradientMode,
	areaGradientDirection,
}: Omit<LineChartOptions, "strokeColors">): string {
	// Arrays, arrays everywhere!
	if (data.every((item) => typeof item === "number")) data = [data];
	// if (labels.every((l) => typeof l === "string")) labels = [labels];
	if (typeof colors === "string") colors = [colors];
	// if (typeof labelColors === "string") labelColors = [labelColors];
	if (typeof thickness === "number") thickness = [thickness];
	if (typeof lineType === "string") lineType = [lineType];
	if (typeof cap === "string") cap = [cap];
	const asNumerical = data.flat();
	if (!min) {
		min = asNumerical.some((v) => v < 0) ? autoMinNumerical(asNumerical) : 0;
	}
	if (!max) max = autoMaxNumerical(asNumerical);
	if (!height) height = max + 10;
	if (min < 0) height += min * -1;
	if (!width) width = roundUpTo100(max > height ? max : height) + 100;

	// TODO when making negative numbers work

	if (!vWidth) vWidth = width;
	if (!vHeight) vHeight = height;

	let isGradient = false;
	let gradientId: string | null = null;
	let gradientDef: string | null = null;
	let gradientBg: string | null = null;

	if (gradientColors) {
		isGradient = true;
		gradientId = randId();
		if (!gradientMode) gradientMode = "individual";
	}

	const isAreaGradient = Boolean(
		areaGradientColors && areaGradientColors.length > 0,
	);
	const hasArea = Boolean(area || fillColors || isAreaGradient);
	let areaGradientId: string | null = null;
	let areaGradientDef: string | null = null;
	let areaGradientBg: string | null = null;
	const resolvedAreaGradientMode =
		areaGradientMode ?? LineChartDefaults.areaGradientMode;
	const resolvedAreaGradientDirection =
		areaGradientDirection ?? LineChartDefaults.areaGradientDirection;
	if (isAreaGradient) {
		areaGradientId = randId();
	}
	const hasNormalLabels = Array.isArray(labels) && labels.length > 0;
	const hasImageLabels = Array.isArray(imageLabels) && imageLabels.length > 0;
	const hasLabels = hasNormalLabels || !!dataLabels || hasImageLabels;

	const subgrouping = imageLabels?.some(
		(item) => item.topText || item.bottomText,
	);
	const sum =
		dataLabels === "percentage" || typeof dataLabels === "function"
			? asNumerical.reduce((a, b) => a + b, 0)
			: 0;
	const imageLabelOffset = 25;
	const labelOffset = 15;

	const createdAreas: string[] = [];
	const createdMaskingAreas: string[] = [];
	const createdLines: string[] = [];
	const createdMaskingLines: string[] = [];
	const createdLabels: string[] = [];
	const createdDataLabels: string[] = [];

	for (let i = 0; i < data.length; i++) {
		const lineData = data[i];
		const thick = thickness
			? getOnlyItemOrWrap(thickness, i)
			: strokeWidths
				? getOnlyItemOrWrap(strokeWidths, i)
				: 3;
		const dataPointsAmt = lineData.length;
		const offset = autoOffset(width, dataPointsAmt - (fullWidthLine ? 1 : 0));
		let lineColor = getOnlyItemOrWrap(colors, i);
		if (isGradient && gradientId) {
			if (gradientMode === "continuous") lineColor = "transparent";
			else lineColor = `url('#${gradientId}')`;
		}
		const lineCap = getOnlyItemOrWrap(cap, i);
		const lineTypeForLine = getOnlyItemOrWrap(lineType, i);
		const labelColor = getOnlyItemOrWrap(labelColors, i);
		const coords = genCoordsStraight(lineData, offset, vHeight, min);
		let theLine = "";
		let drawAttr = "";
		if (lineTypeForLine === "straight") {
			drawAttr += `M 0, ${coords[0][1]} L`;
			for (let i = 0; i < coords.length; i++) {
				drawAttr += ` ${coords[i][0]}, ${coords[i][1]}`;
			}
			// theLine += createPath(drawAttr, lineColor, thick, lineCap);
			theLine += createPath(drawAttr, {
				fill: "none",
				stroke: lineColor,
				strokeWidth: thick,
				linecap: lineCap,
			});
			createdLines.push(theLine);
			if (gradientMode === "continuous" && gradientId) {
				createdMaskingLines.push(
					createPath(drawAttr, {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: thick,
						linecap: lineCap,
					}),
				);
			}
		} else {
			drawAttr += `M ${coords[0][0]},${coords[0][1]} `;
			for (let i = 0; i < coords.length - 1; i++) {
				const fromC = coords[i];
				const toC = coords[i + 1];

				const controls = calcSmoothControlPoints(fromC, toC);

				if (i === 0) {
					drawAttr += `C ${controls[0]},${controls[1]} ${controls[2]},${
						controls[3]
					} ${toC[0]},${toC[1]} `;
				} else {
					drawAttr += ` ${controls[0]},${controls[1]} ${controls[2]},${
						controls[3]
					} ${toC[0]},${toC[1]} `;
				}
			}

			theLine += createPath(
				drawAttr,
				{
					fill: "none",
					linecap: lineCap,
					stroke: lineColor,
					strokeWidth: thick,
				},
				[["stroke-linejoin", "round"]],
			);
			createdLines.push(theLine);
			if (gradientMode === "continuous" && gradientId) {
				createdMaskingLines.push(
					createPath(
						drawAttr,
						{
							fill: "none",
							linecap: lineCap,
							stroke: "#ffffff",
							strokeWidth: thick,
						},
						[["stroke-linejoin", "round"]],
					),
				);
			}
		}

		if (hasArea) {
			const areaDrawAttr = buildAreaPath(drawAttr, coords, vHeight);
			let areaFill: string;
			if (isAreaGradient && areaGradientId) {
				areaFill =
					resolvedAreaGradientMode === "continuous"
						? "transparent"
						: `url('#${areaGradientId}')`;
			} else if (fillColors) {
				areaFill = getOnlyItemOrWrap(fillColors, i);
			} else {
				areaFill =
					isGradient && gradientMode !== "continuous"
						? lineColor
						: getOnlyItemOrWrap(colors, i);
			}

			createdAreas.push(
				createPath(areaDrawAttr, { fill: areaFill, stroke: "none" }, [
					["class", classNames.areaEle],
				]),
			);
			if (
				isAreaGradient &&
				resolvedAreaGradientMode === "continuous" &&
				areaGradientId
			) {
				createdMaskingAreas.push(
					createPath(areaDrawAttr, { fill: "#ffffff", stroke: "none" }, [
						["class", classNames.areaEle],
					]),
				);
			}
		}

		// Only the last point gets labels
		if (hasLabels) {
			if (imageLabels?.[i]) {
				const lastCoord = coords[coords.length - 1];
				const imageLabel = imageLabels[i];

				const halfHeight = (imageLabel.height ?? 50) / 2;
				const topPad = Math.max(halfHeight, imageLabel.topText ? 28 : 0);
				const bottomPad = Math.max(halfHeight, imageLabel.bottomText ? 28 : 0);
				const labelY = Math.max(
					topPad,
					Math.min(vHeight - bottomPad, lastCoord[1]),
				);

				createdLabels.push(
					createImageLabel(
						imageLabel,
						lastCoord[0] + imageLabelOffset + (subgrouping ? 20 : 0),
						labelY,
						labelColor,
						subgrouping,
						imageLabel.width,
						imageLabel.height,
					),
				);
			} else if (labels?.[i]) {
				const lastCoord = coords[coords.length - 1];
				const label = labels[i];
				createdLabels.push(
					createTextLabel(
						label,
						lastCoord[0] + labelOffset,
						lastCoord[1] - labelOffset,
						labelColor,
					),
				);
			}

			if (dataLabels) {
				const lastCoord = coords[coords.length - 1];
				const dataLabel = data[i][data[i].length - 1];
				const dataLabelText = getDataLabelText(dataLabels, dataLabel, sum, i);
				createdDataLabels.push(
					createTextLabel(
						dataLabelText,
						lastCoord[0] + labelOffset,
						lastCoord[1] - labelOffset,
						labelColor,
					),
				);
			}
		}
	}

	if (isGradient && gradientColors && gradientMode && gradientId) {
		if (gradientMode === "individual") {
			const [gradDef, gradBg] = createLinearGradient(
				gradientColors,
				gradientDirection,
				gradientMode,
				gradientId,
			);
			gradientDef = gradDef;
			gradientBg = gradBg;
		} else if (gradientMode === "continuous") {
			const [maskId, theMask] = createPathChartMask(createdMaskingLines);
			const [gradDef, gradBg] = createLinearGradient(
				gradientColors,
				gradientDirection,
				gradientMode,
				gradientId,
				theMask,
				maskId,
			);
			gradientDef = gradDef;
			gradientBg = gradBg;
		}
	}

	if (isAreaGradient && areaGradientColors && areaGradientId) {
		if (resolvedAreaGradientMode === "individual") {
			const [gradDef, gradBg] = createLinearGradient(
				areaGradientColors,
				resolvedAreaGradientDirection,
				resolvedAreaGradientMode,
				areaGradientId,
			);
			areaGradientDef = gradDef;
			areaGradientBg = gradBg;
		} else if (resolvedAreaGradientMode === "continuous") {
			const [maskId, theMask] = createPathChartMask(createdMaskingAreas);
			const [gradDef, gradBg] = createLinearGradient(
				areaGradientColors,
				resolvedAreaGradientDirection,
				resolvedAreaGradientMode,
				areaGradientId,
				theMask,
				maskId,
			);
			areaGradientDef = gradDef;
			areaGradientBg = gradBg;
		}
	}

	let svgBody = "";

	if (areaGradientDef) svgBody += areaGradientDef;
	if (areaGradientBg) svgBody += areaGradientBg;
	if (hasArea) svgBody += createdAreas.join("");
	if (gradientDef) svgBody += gradientDef;
	if (gradientBg) svgBody += gradientBg;
	svgBody += createdLines.join("");
	if (hasLabels) svgBody += createdLabels.join("");
	if (dataLabels) svgBody += createdDataLabels.join("");

	const svg = createSvg(vWidth, vHeight, width, height, svgBody, id, className);

	return svg;
}
