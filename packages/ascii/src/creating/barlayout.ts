import { getOnlyItemOrWrap } from "@jgmc/core";
import { rgb24 } from "@std/fmt/colors";
import type {
	AsciiBarChartOptionsBase,
	AsciiColor,
	AsciiColors,
	AsciiGradientDirection,
	AsciiGradientMode,
	AsciiIntensity,
	AsciiTitleAlign,
	AsciiTitleUnderline,
} from "$types";
import { createRect } from "./barparts.ts";
import {
	type AsciiGradientStop,
	applyAsciiIntensity,
	colorString,
	colorStringWithGradient,
	formatAsciiTitleRow,
	joinStyledRow,
	sampleGradientRgb,
	spaces,
	truncateString,
	type WriteTextStyleOptions,
	writeTextIn2DArray,
} from "./common.ts";

export type AssembleAsciiBarChartParams = {
	chartCanvas: string[][];
	barLocs: [number, number, number, number][];
	placement: AsciiBarChartOptionsBase["placement"];
	realWidth: number;
	realHeight: number;
	aMaxStr: string;
	maxVerticalLabelLen: number;
	labels?: string[];
	labelColors: AsciiColor | AsciiColors;
	labelGradientStops: AsciiGradientStop[];
	gradientDirection: AsciiGradientDirection;
	gradientMode: AsciiGradientMode;
	intensity: AsciiIntensity;
	axisColor?: AsciiColor;
	title?: string;
	titleAlign: AsciiTitleAlign;
	titleColor?: AsciiColor;
	titleIntensity?: AsciiIntensity;
	titleUnderline: AsciiTitleUnderline;
};

/**
 * Assembles the final ANSI-styled ASCII bar chart string by attaching axes,
 * scale markers, category labels, and an aligned title around `chartCanvas`.
 */
export const assembleAsciiBarChart = ({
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
	intensity,
	axisColor,
	title,
	titleAlign,
	titleColor,
	titleIntensity,
	titleUnderline,
}: AssembleAsciiBarChartParams): string => {
	const dataPointsAmt = barLocs.length;
	const toporbottom = placement === "top" || placement === "bottom";
	const aMaxLen = aMaxStr.length;

	const styleAxis = (s: string): string =>
		axisColor !== undefined ? colorString(s, axisColor) : s;

	const hasCategoryLabels = Boolean(labels && labels.length > 0);
	const bodyLines: string[] = [];

	// Precompute horizontal category label columns so title width and axis prefix align
	let leftLabelMaxLen = 0;
	let rightLabelMaxLen = 0;
	const horizontalRowLabels: string[] = [];

	if (!toporbottom && hasCategoryLabels && labels) {
		const visibleLabels = labels.slice(0, dataPointsAmt);
		const maxLen = Math.max(
			0,
			...visibleLabels.map((l) => Array.from(l ?? "").length),
		);
		if (placement === "left") leftLabelMaxLen = maxLen;
		else rightLabelMaxLen = maxLen;

		for (let y = 0; y < realHeight; y++) {
			horizontalRowLabels.push(
				placement === "left" && leftLabelMaxLen > 0
					? spaces(leftLabelMaxLen + 1)
					: "",
			);
		}

		for (let i = 0; i < dataPointsAmt; i++) {
			const raw = labels[i];
			if (!raw) continue;
			const [, y1, , y2] = barLocs[i];
			const midY = Math.floor((y1 + y2 - 1) / 2);
			if (midY < 0 || midY >= realHeight) continue;

			let styled: string;
			if (labelGradientStops.length > 0) {
				if (
					gradientMode === "continuous" &&
					(gradientDirection === "top-to-bottom" ||
						gradientDirection === "bottom-to-top")
				) {
					const rawT = realHeight > 1 ? midY / (realHeight - 1) : 0;
					const t = gradientDirection === "bottom-to-top" ? 1 - rawT : rawT;
					styled = rgb24(raw, sampleGradientRgb(labelGradientStops, t));
				} else {
					styled = colorStringWithGradient(
						raw,
						labelGradientStops,
						gradientDirection,
					);
				}
			} else {
				styled = colorString(raw, getOnlyItemOrWrap(labelColors, i));
			}

			if (placement === "left") {
				const pad = spaces(leftLabelMaxLen - Array.from(raw).length);
				horizontalRowLabels[midY] = `${pad}${styled} `;
			} else {
				horizontalRowLabels[midY] = ` ${styled}`;
			}
		}
	}

	const leftPrefixWidth =
		placement === "left" && leftLabelMaxLen > 0 ? leftLabelMaxLen + 1 : 0;
	const rightSuffixWidth =
		placement === "right" && rightLabelMaxLen > 0 ? rightLabelMaxLen + 1 : 0;
	const chartVisualWidth = leftPrefixWidth + 1 + realWidth + rightSuffixWidth;

	// Title row
	const titleLine =
		title && title.length > 0
			? formatAsciiTitleRow(title, chartVisualWidth, {
					align: titleAlign,
					color: titleColor,
					intensity,
					titleIntensity,
					underline: titleUnderline,
				})
			: null;

	// Vertical category labels row helper (for "top" and "bottom")
	const buildVerticalLabelsLine = (): string | null => {
		if (!hasCategoryLabels || !labels) return null;
		const labelCanvas = createRect(1, realWidth, " ");
		for (let i = 0; i < dataPointsAmt; i++) {
			const raw = labels[i];
			if (!raw) continue;
			const [x1, , x2] = barLocs[i];
			const midX = Math.floor((x1 + x2 - 1) / 2);
			const text = truncateString(raw, maxVerticalLabelLen);
			const style: WriteTextStyleOptions =
				labelGradientStops.length > 0
					? {
							gradientStops: labelGradientStops,
							gradientDirection,
							gradientMode,
						}
					: { color: getOnlyItemOrWrap(labelColors, i) };
			writeTextIn2DArray(labelCanvas, text, [midX, 0], "center", style);
		}
		return ` ${joinStyledRow(labelCanvas[0])}`;
	};

	if (placement === "bottom") {
		bodyLines.push(styleAxis(aMaxStr));
		for (const row of chartCanvas) {
			bodyLines.push(`${styleAxis("▕")}${joinStyledRow(row)}`);
		}
		bodyLines.push(styleAxis(`0${"▔".repeat(realWidth)}`));
		const labelLine = buildVerticalLabelsLine();
		if (labelLine) bodyLines.push(labelLine);
	} else if (placement === "top") {
		const labelLine = buildVerticalLabelsLine();
		if (labelLine) bodyLines.push(labelLine);
		bodyLines.push(styleAxis(`0${"▁".repeat(realWidth)}`));
		for (const row of chartCanvas) {
			bodyLines.push(`${styleAxis("▕")}${joinStyledRow(row)}`);
		}
		bodyLines.push(styleAxis(aMaxStr));
	} else if (placement === "left") {
		const topAxis =
			realWidth >= aMaxLen
				? `0${"▁".repeat(realWidth - aMaxLen)}${aMaxStr}`
				: `0${"▁".repeat(realWidth)}`;
		bodyLines.push(`${spaces(leftPrefixWidth)}${styleAxis(topAxis)}`);
		for (let y = 0; y < realHeight; y++) {
			const prefix = horizontalRowLabels[y] ?? "";
			bodyLines.push(
				`${prefix}${styleAxis("▕")}${joinStyledRow(chartCanvas[y])}`,
			);
		}
	} else {
		// placement === "right"
		const topAxis =
			realWidth >= aMaxLen
				? `${aMaxStr}${"▁".repeat(realWidth - aMaxLen)}0`
				: `${"▁".repeat(realWidth)}0`;
		bodyLines.push(styleAxis(topAxis));
		for (let y = 0; y < realHeight; y++) {
			const suffix = horizontalRowLabels[y] ?? "";
			bodyLines.push(
				`${joinStyledRow(chartCanvas[y])}${styleAxis("▏")}${suffix}`,
			);
		}
	}

	const styledBody =
		intensity === "normal"
			? bodyLines
			: bodyLines.map((line) => applyAsciiIntensity(line, intensity));

	return titleLine !== null
		? [titleLine, ...styledBody].join("\n")
		: styledBody.join("\n");
};
