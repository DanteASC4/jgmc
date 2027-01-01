import { getOnlyItemOrWrap } from "@jgmc/core";
import { bold, rgb24 } from "@std/fmt/colors";
import type {
	AsciiBarChartOptionsBase,
	AsciiColor,
	AsciiColors,
	AsciiGradientDirection,
	AsciiGradientMode,
	AsciiTitleAlign,
} from "$types";
import { createRect } from "./barparts.ts";
import {
	type AsciiGradientStop,
	colorString,
	colorStringWithGradient,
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
	axisColor?: AsciiColor;
	title?: string;
	titleAlign: AsciiTitleAlign;
	titleColor?: AsciiColor;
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
	axisColor,
	title,
	titleAlign,
	titleColor,
}: AssembleAsciiBarChartParams): string => {
	const dataPointsAmt = barLocs.length;
	const toporbottom = placement === "top" || placement === "bottom";
	const aMaxLen = aMaxStr.length;

	const styleAxis = (s: string): string =>
		axisColor !== undefined ? colorString(s, axisColor) : s;

	const hasCategoryLabels = Boolean(labels && labels.length > 0);
	const outputLines: string[] = [];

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
	if (title && title.length > 0) {
		const safeTitle = truncateString(title, Math.max(1, chartVisualWidth));
		const safeTitleLen = Array.from(safeTitle).length;
		let padLeft = 0;
		if (titleAlign === "center") {
			padLeft = Math.floor((chartVisualWidth - safeTitleLen) / 2);
		} else if (titleAlign === "right") {
			padLeft = chartVisualWidth - safeTitleLen;
		}
		const styledTitle =
			titleColor !== undefined
				? bold(colorString(safeTitle, titleColor))
				: bold(safeTitle);
		outputLines.push(`${spaces(padLeft)}${styledTitle}`);
	}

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
		outputLines.push(styleAxis(aMaxStr));
		for (const row of chartCanvas) {
			outputLines.push(`${styleAxis("▕")}${joinStyledRow(row)}`);
		}
		outputLines.push(styleAxis(`0${"▔".repeat(realWidth)}`));
		const labelLine = buildVerticalLabelsLine();
		if (labelLine) outputLines.push(labelLine);
	} else if (placement === "top") {
		const labelLine = buildVerticalLabelsLine();
		if (labelLine) outputLines.push(labelLine);
		outputLines.push(styleAxis(`0${"▁".repeat(realWidth)}`));
		for (const row of chartCanvas) {
			outputLines.push(`${styleAxis("▕")}${joinStyledRow(row)}`);
		}
		outputLines.push(styleAxis(aMaxStr));
	} else if (placement === "left") {
		const topAxis =
			realWidth >= aMaxLen
				? `0${"▁".repeat(realWidth - aMaxLen)}${aMaxStr}`
				: `0${"▁".repeat(realWidth)}`;
		outputLines.push(`${spaces(leftPrefixWidth)}${styleAxis(topAxis)}`);
		for (let y = 0; y < realHeight; y++) {
			const prefix = horizontalRowLabels[y] ?? "";
			outputLines.push(
				`${prefix}${styleAxis("▕")}${joinStyledRow(chartCanvas[y])}`,
			);
		}
	} else {
		// placement === "right"
		const topAxis =
			realWidth >= aMaxLen
				? `${aMaxStr}${"▁".repeat(realWidth - aMaxLen)}0`
				: `${"▁".repeat(realWidth)}0`;
		outputLines.push(styleAxis(topAxis));
		for (let y = 0; y < realHeight; y++) {
			const suffix = horizontalRowLabels[y] ?? "";
			outputLines.push(
				`${joinStyledRow(chartCanvas[y])}${styleAxis("▏")}${suffix}`,
			);
		}
	}

	return outputLines.join("\n");
};
