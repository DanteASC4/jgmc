import {
	autoMaxNumerical,
	BarChartStackedDefaults,
	type BarChartStackedOptions,
	calcAutoGap,
	calcBarCoords,
	calcBarDims,
	calcBarLabelCoords,
	calcDataLabelCoords,
	calcEvenWidth,
	calcImageLabelOffset,
	calcTrueVDims,
	getDataLabelText,
	getOnlyItemOrWrap,
	randId,
	stackedToSummed,
} from "@jgmc/core";
import {
	createBarChartMask,
	createLinearGradient,
} from "./creating/gradients.ts";
import { createImageLabel, createTextLabel } from "./creating/labels.ts";
import { createRect, createSvg } from "./creating/svg.ts";

export function barchartStacked({
	data,
	id,
	class: className,
	labels = [],
	labelColors = BarChartStackedDefaults.labelColors,
	dataLabels,
	imageLabels,
	height = BarChartStackedDefaults.height,
	width = BarChartStackedDefaults.width,
	vWidth,
	vHeight,
	gap,
	max,
	placement = BarChartStackedDefaults.placement,
	barWidth,
	fillColors,
	strokeColors,
	strokeWidths,
	gradientColors,
	gradientMode,
	gradientDirection,
}: BarChartStackedOptions): string {
	const hasNormalLabels = Array.isArray(labels) && labels.length > 0;
	const hasImageLabels = Array.isArray(imageLabels) && imageLabels.length > 0;
	const hasLabels = hasNormalLabels || !!dataLabels || hasImageLabels;

	const dataPointsAmt = hasLabels
		? Math.max(
				data.length,
				labels ? labels.length : imageLabels ? imageLabels.length : 0,
			)
		: data.length;

	const paddedData = [...data];
	if (paddedData.length < dataPointsAmt) {
		const diff = dataPointsAmt - paddedData.length;
		for (let i = 0; i < diff; i++) {
			paddedData.push([]);
		}
	}

	const paddedLabels = labels ? [...labels] : [];
	if (labels && paddedLabels.length < dataPointsAmt) {
		const diff = dataPointsAmt - paddedLabels.length;
		for (let i = 0; i < diff; i++) {
			paddedLabels.push("");
		}
	}

	const asNumerical = stackedToSummed(paddedData);
	const largest = autoMaxNumerical(asNumerical);
	if (!vWidth) vWidth = width;
	if (!vHeight) vHeight = height;
	const topOrBot = placement === "top" || placement === "bottom";
	const exceedsWidth = asNumerical.some((v) => v > vWidth);
	const exceedsHeight = asNumerical.some((v) => v > vHeight);

	const evenWidth = calcEvenWidth(topOrBot, width, height, dataPointsAmt);

	if (!barWidth) {
		barWidth = evenWidth;
	}

	if (!gap) {
		gap = calcAutoGap(topOrBot, width, height, dataPointsAmt, gap);
	}

	const [trueVWidth, trueVHeight] = calcTrueVDims(
		topOrBot,
		vWidth,
		vHeight,
		exceedsWidth,
		exceedsHeight,
		largest,
		max,
	);

	let isGradient = false;
	let gradientId: string | null = null;
	let gradientDef: string | null = null;
	let gradientBg: string | null = null;

	if (gradientColors) {
		isGradient = true;
		gradientId = randId();
		if (!gradientMode) gradientMode = "individual";
	}

	const subgrouping = imageLabels?.some(
		(item) => item.topText || item.bottomText,
	);
	const sum =
		dataLabels === "percentage" || typeof dataLabels === "function"
			? asNumerical.reduce((a, b) => a + b, 0)
			: 0;
	const createdBars = [];
	const createdMaskingBars = [];
	const createdLabels = [];
	const createdDataLabels = [];

	for (let i = 0; i < paddedData.length; i++) {
		const datap = paddedData[i];
		const datapNum = asNumerical[i];

		let color: string | string[] = ["#ffffff", "#aaaaaa"];

		if (isGradient && gradientId) {
			if (gradientMode === "continuous") color = "transparent";
			else color = `url('#${gradientId}')`;
		} else if (fillColors && fillColors.length > 0) {
			color = fillColors[i % fillColors.length];
		}

		const labelColor = getOnlyItemOrWrap(labelColors, i);

		const strokeColor = getOnlyItemOrWrap(strokeColors, i);

		const strokeWidth = strokeWidths
			? getOnlyItemOrWrap(strokeWidths, i)
			: undefined;

		const dataLabelColor = labelColor;

		const [trueBarHeight, trueBarWidth] = calcBarDims(
			placement,
			datapNum,
			evenWidth,
			barWidth ?? evenWidth,
		);
		const [barX, barY] = calcBarCoords(
			i,
			placement,
			gap,
			trueVWidth,
			trueVHeight,
			evenWidth,
			barWidth ?? evenWidth,
			trueBarWidth,
			trueBarHeight,
		);

		for (let si = 0; si < datap.length; si++) {
			const subDatap = datap[si];
			const offset = datap.slice(0, si).reduce((c, p) => c + p, 0);
			const segColor =
				typeof color === "string" ? color : color[si % color.length];

			let barSeg = "";
			if (topOrBot) {
				barSeg = createRect(
					barX,
					barY + offset,
					trueBarWidth,
					subDatap,
					segColor,
					strokeColor,
					strokeWidth,
				);
				if (gradientMode === "continuous" && gradientId) {
					createdMaskingBars.push(
						createRect(
							barX,
							barY + offset,
							trueBarWidth,
							subDatap,
							"#ffffff",
							strokeColor,
							strokeWidth,
						),
					);
				}
			} else {
				barSeg = createRect(
					barX + offset,
					barY,
					subDatap,
					trueBarHeight,
					segColor,
					strokeColor,
					strokeWidth,
				);
				if (gradientMode === "continuous" && gradientId) {
					createdMaskingBars.push(
						createRect(
							barX + offset,
							barY,
							subDatap,
							trueBarHeight,
							"#ffffff",
							strokeColor,
							strokeWidth,
						),
					);
				}
			}
			createdBars.push(barSeg);
		}

		if (hasLabels) {
			if (imageLabels?.[i]) {
				const [labelX, labelY] = calcBarLabelCoords(
					placement,
					barX,
					barY,
					trueBarWidth,
					trueBarHeight,
				);
				const imageLabel = imageLabels[i];
				const [xOffset, yOffset] = calcImageLabelOffset(placement);

				createdLabels.push(
					createImageLabel(
						imageLabel,
						labelX + xOffset,
						labelY + yOffset,
						labelColor,
						subgrouping,
						imageLabel.width,
						imageLabel.height,
					),
				);
			} else if (hasNormalLabels && paddedLabels?.[i]) {
				const label = paddedLabels[i];
				const [labelX, labelY] = calcBarLabelCoords(
					placement,
					barX,
					barY,
					trueBarWidth,
					trueBarHeight,
				);
				createdLabels.push(createTextLabel(label, labelX, labelY, labelColor));
			}

			if (dataLabels) {
				const [dataLabelX, dataLabelY] = calcDataLabelCoords(
					placement,
					barX,
					barY,
					trueBarWidth,
					trueBarHeight,
				);
				const dataLabelText = getDataLabelText(dataLabels, datapNum, sum, i);

				const dataLabel = createTextLabel(
					dataLabelText,
					dataLabelX,
					dataLabelY,
					dataLabelColor,
				);
				createdDataLabels.push(dataLabel);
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
			const [maskId, theMask] = createBarChartMask(createdMaskingBars);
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

	let svgBody = "";

	if (gradientDef) svgBody += gradientDef;
	if (gradientBg) svgBody += gradientBg;
	svgBody += createdBars.join("");
	if (hasLabels) svgBody += createdLabels.join("");
	if (dataLabels) svgBody += createdDataLabels.join("");

	const svg = createSvg(
		trueVWidth,
		trueVHeight,
		width,
		height,
		svgBody,
		id,
		className,
	);

	return svg;
}
