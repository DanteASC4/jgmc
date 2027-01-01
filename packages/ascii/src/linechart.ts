import { clamp, getDataLabelText, getOnlyItemOrWrap } from "@jgmc/core";
import type {
	AsciiColor,
	AsciiGradientDirection,
	AsciiGradientMode,
	AsciiLineChartOptions,
} from "$types";
import { createRect } from "./creating/barparts.ts";
import {
	ANSI_FG_CLOSE,
	type AsciiGradientStop,
	applyAsciiIntensity,
	colorString,
	colorStringWithGradient,
	computeGradientT,
	formatAsciiTitleRow,
	getAnsiFgOpen,
	getAnsiRgbOpen,
	joinStyledRow,
	parseAsciiGradientStops,
	sampleGradientRgb,
	spaces,
	type WriteTextStyleOptions,
	writeTextIn2DArray,
} from "./creating/common.ts";
import { AsciiLineChartDefaults } from "./defaults.ts";
import {
	assignNonOverlappingRows,
	bresenhamLine,
	mapValueToY,
	normalizeLineSeries,
	resolveLineBounds,
	sampleSeriesRows,
} from "./math/lines.ts";

const BRAILLE_BITS = [
	[0x01, 0x08],
	[0x02, 0x10],
	[0x04, 0x20],
	[0x40, 0x80],
] as const;

type SeriesBounds = {
	minX: number;
	maxX: number;
	minY: number;
	maxY: number;
};

const formatTick = (n: number): string => {
	if (Number.isInteger(n)) return String(n);
	return String(Number(n.toFixed(1)));
};

const getGradientAnsiOpen = (
	col: number,
	row: number,
	realWidth: number,
	realHeight: number,
	bounds: SeriesBounds,
	stops: AsciiGradientStop[],
	direction: AsciiGradientDirection,
	mode: AsciiGradientMode,
): string => {
	const originX = mode === "continuous" ? 0 : bounds.minX;
	const originY = mode === "continuous" ? 0 : bounds.minY;
	const spanX =
		mode === "continuous"
			? realWidth
			: Math.max(1, bounds.maxX - bounds.minX + 1);
	const spanY =
		mode === "continuous"
			? realHeight
			: Math.max(1, bounds.maxY - bounds.minY + 1);
	const t = computeGradientT(
		col,
		row,
		originX,
		originY,
		spanX,
		spanY,
		direction,
	);
	return getAnsiRgbOpen(sampleGradientRgb(stops, t));
};

/**
 * Renders a single- or multi-series line chart as an ANSI-styled terminal / ASCII string.
 * Supports high-resolution 2x4 Unicode Braille (`"braille"`) and crisp box-drawing (`"box"`) styles,
 * optional area fill, solid or 24-bit RGB gradient coloring, Y-axis scale ticks, X-axis category labels,
 * collision-free right-side series/data labels, and aligned titles.
 */
export function asciiLinechart({
	data,
	style = AsciiLineChartDefaults.style,
	width = AsciiLineChartDefaults.width,
	height = AsciiLineChartDefaults.height,
	min,
	max,
	colors = AsciiLineChartDefaults.colors,
	gradientColors,
	gradientDirection = AsciiLineChartDefaults.gradientDirection,
	gradientMode = AsciiLineChartDefaults.gradientMode,
	area = AsciiLineChartDefaults.area,
	fillColors,
	areaGradientColors,
	areaGradientDirection = AsciiLineChartDefaults.areaGradientDirection,
	areaGradientMode = AsciiLineChartDefaults.areaGradientMode,
	intensity = AsciiLineChartDefaults.intensity,
	title,
	titleAlign = AsciiLineChartDefaults.titleAlign,
	titleColor,
	titleIntensity,
	titleUnderline = AsciiLineChartDefaults.titleUnderline,
	axisColor,
	labels,
	labelColors,
	labelGradientColors,
	xLabels,
	xLabelColors,
	dataLabels,
	dataLabelColors,
	dataLabelGradientColors,
}: AsciiLineChartOptions): string {
	const series = normalizeLineSeries(data);
	if (series.length === 0 || series.every((s) => s.length === 0)) return "";

	const realWidth = Math.max(2, Math.floor(width));
	const realHeight = Math.max(2, Math.floor(height));

	const { min: resolvedMin, max: resolvedMax } = resolveLineBounds(
		series,
		min,
		max,
	);

	const lineGradientStops =
		gradientColors && gradientColors.length > 0
			? parseAsciiGradientStops(gradientColors)
			: [];
	const areaGradientStops =
		areaGradientColors && areaGradientColors.length > 0
			? parseAsciiGradientStops(areaGradientColors)
			: [];
	const labelGradientStops =
		labelGradientColors && labelGradientColors.length > 0
			? parseAsciiGradientStops(labelGradientColors)
			: [];
	const dataLabelGradientStops =
		dataLabelGradientColors && dataLabelGradientColors.length > 0
			? parseAsciiGradientStops(dataLabelGradientColors)
			: [];

	const hasArea = Boolean(area || fillColors || areaGradientStops.length > 0);
	const baselineVal = clamp(0, resolvedMin, resolvedMax);

	const seriesBounds: SeriesBounds[] = series.map(() => ({
		minX: realWidth - 1,
		maxX: 0,
		minY: realHeight - 1,
		maxY: 0,
	}));

	const updateBounds = (s: number, col: number, row: number): void => {
		const b = seriesBounds[s];
		if (col < b.minX) b.minX = col;
		if (col > b.maxX) b.maxX = col;
		if (row < b.minY) b.minY = row;
		if (row > b.maxY) b.maxY = row;
	};

	const getLineAnsiOpen = (s: number, col: number, row: number): string => {
		if (lineGradientStops.length > 0) {
			return getGradientAnsiOpen(
				col,
				row,
				realWidth,
				realHeight,
				seriesBounds[s],
				lineGradientStops,
				gradientDirection,
				gradientMode,
			);
		}
		return getAnsiFgOpen(getOnlyItemOrWrap(colors, s));
	};

	const getAreaAnsiOpen = (s: number, col: number, row: number): string => {
		if (areaGradientStops.length > 0) {
			return getGradientAnsiOpen(
				col,
				row,
				realWidth,
				realHeight,
				seriesBounds[s],
				areaGradientStops,
				areaGradientDirection,
				areaGradientMode,
			);
		}
		if (fillColors !== undefined) {
			return getAnsiFgOpen(getOnlyItemOrWrap(fillColors, s));
		}
		if (lineGradientStops.length > 0) {
			return getGradientAnsiOpen(
				col,
				row,
				realWidth,
				realHeight,
				seriesBounds[s],
				lineGradientStops,
				gradientDirection,
				gradientMode,
			);
		}
		return getAnsiFgOpen(getOnlyItemOrWrap(colors, s));
	};

	let renderPlotRow: (row: number) => string;

	if (style === "braille") {
		const subWidth = realWidth * 2;
		const subHeight = realHeight * 4;
		const baselineSubY = mapValueToY(
			baselineVal,
			resolvedMin,
			resolvedMax,
			subHeight - 1,
		);

		const lineMasks: number[][] = Array.from({ length: realHeight }, () =>
			new Array<number>(realWidth).fill(0),
		);
		const lineSeries: number[][] = Array.from({ length: realHeight }, () =>
			new Array<number>(realWidth).fill(-1),
		);
		const areaMasks: number[][] | null = hasArea
			? Array.from({ length: realHeight }, () =>
					new Array<number>(realWidth).fill(0),
				)
			: null;
		const areaSeries: number[][] | null = hasArea
			? Array.from({ length: realHeight }, () =>
					new Array<number>(realWidth).fill(-1),
				)
			: null;

		const setLineDot = (s: number, px: number, py: number): void => {
			if (px < 0 || px >= subWidth || py < 0 || py >= subHeight) return;
			const col = px >> 1;
			const row = py >> 2;
			lineMasks[row][col] |= BRAILLE_BITS[py & 3][px & 1];
			lineSeries[row][col] = s;
			updateBounds(s, col, row);
		};

		const setAreaDot = (s: number, px: number, py: number): void => {
			if (
				!areaMasks ||
				!areaSeries ||
				px < 0 ||
				px >= subWidth ||
				py < 0 ||
				py >= subHeight
			) {
				return;
			}
			const col = px >> 1;
			const row = py >> 2;
			areaMasks[row][col] |= BRAILLE_BITS[py & 3][px & 1];
			areaSeries[row][col] = s;
			updateBounds(s, col, row);
		};

		for (let s = 0; s < series.length; s++) {
			const values = series[s];
			if (values.length === 0) continue;

			const pts: [number, number][] = values.map((v, idx) => {
				const px =
					values.length > 1
						? Math.round((idx / (values.length - 1)) * (subWidth - 1))
						: 0;
				const py = mapValueToY(v, resolvedMin, resolvedMax, subHeight - 1);
				return [px, py];
			});

			if (pts.length === 1) {
				const [px, py] = pts[0];
				setLineDot(s, px, py);
				if (px + 1 < subWidth) setLineDot(s, px + 1, py);
				continue;
			}

			if (areaMasks && areaSeries) {
				for (let i = 0; i < pts.length - 1; i++) {
					const [x0, y0] = pts[i];
					const [x1, y1] = pts[i + 1];
					const startX = Math.min(x0, x1);
					const endX = Math.max(x0, x1);
					const dx = x1 - x0;
					for (let px = startX; px <= endX; px++) {
						const t = dx === 0 ? 0 : (px - x0) / dx;
						const lineY = Math.round(y0 + (y1 - y0) * t);
						const yLo = Math.min(lineY, baselineSubY);
						const yHi = Math.max(lineY, baselineSubY);
						// Start on matching parity and step by 2 for checkerboard stipple
						const firstPy = yLo + ((px + yLo) & 1);
						for (let py = firstPy; py <= yHi; py += 2) {
							setAreaDot(s, px, py);
						}
					}
				}
			}

			for (let i = 0; i < pts.length - 1; i++) {
				const [x0, y0] = pts[i];
				const [x1, y1] = pts[i + 1];
				for (const [px, py] of bresenhamLine(x0, y0, x1, y1)) {
					setLineDot(s, px, py);
				}
			}
		}

		renderPlotRow = (row: number): string => {
			let out = "";
			let activeOpen = "";
			const lMaskRow = lineMasks[row];
			const lSeriesRow = lineSeries[row];
			const aMaskRow = areaMasks ? areaMasks[row] : null;
			const aSeriesRow = areaSeries ? areaSeries[row] : null;

			for (let col = 0; col < realWidth; col++) {
				const lMask = lMaskRow[col];
				const aMask = aMaskRow ? aMaskRow[col] : 0;
				const combined = lMask | aMask;
				if (combined === 0) {
					out += " ";
					continue;
				}

				const open =
					lMask !== 0
						? getLineAnsiOpen(lSeriesRow[col], col, row)
						: aSeriesRow
							? getAreaAnsiOpen(aSeriesRow[col], col, row)
							: "";
				if (open !== activeOpen) {
					out += open !== "" ? open : ANSI_FG_CLOSE;
					activeOpen = open;
				}
				out += String.fromCharCode(0x2800 + combined);
			}

			if (activeOpen !== "") out += ANSI_FG_CLOSE;
			return out;
		};
	} else {
		// style === "box"
		const baselineRow = mapValueToY(
			baselineVal,
			resolvedMin,
			resolvedMax,
			realHeight - 1,
		);
		const cellChar = createRect(realHeight, realWidth, " ");
		// 0 = empty, 1 = area, 2 = line
		const cellKind: number[][] = Array.from({ length: realHeight }, () =>
			new Array<number>(realWidth).fill(0),
		);
		const cellSeries: number[][] = Array.from({ length: realHeight }, () =>
			new Array<number>(realWidth).fill(-1),
		);

		const paintLine = (s: number, col: number, row: number, ch: string) => {
			cellChar[row][col] = ch;
			cellKind[row][col] = 2;
			cellSeries[row][col] = s;
			updateBounds(s, col, row);
		};

		const paintArea = (s: number, col: number, row: number) => {
			if (cellKind[row][col] === 2) return;
			cellChar[row][col] = "░";
			cellKind[row][col] = 1;
			cellSeries[row][col] = s;
			updateBounds(s, col, row);
		};

		for (let s = 0; s < series.length; s++) {
			const values = series[s];
			if (values.length === 0) continue;

			const rows = sampleSeriesRows(
				values,
				realWidth,
				realHeight,
				resolvedMin,
				resolvedMax,
			);

			if (hasArea) {
				for (let col = 0; col < realWidth; col++) {
					const rowY = rows[col];
					if (rowY === baselineRow) continue;
					const yLo = Math.min(rowY, baselineRow);
					const yHi = Math.max(rowY, baselineRow);
					for (let r = yLo; r <= yHi; r++) {
						if (r === rowY) continue;
						paintArea(s, col, r);
					}
				}
			}

			paintLine(s, 0, rows[0], "─");
			for (let col = 1; col < realWidth; col++) {
				const prevY = rows[col - 1];
				const currY = rows[col];
				if (currY === prevY) {
					paintLine(s, col, currY, "─");
				} else if (currY < prevY) {
					paintLine(s, col, prevY, "╯");
					for (let r = currY + 1; r < prevY; r++) {
						paintLine(s, col, r, "│");
					}
					paintLine(s, col, currY, "╭");
				} else {
					paintLine(s, col, prevY, "╮");
					for (let r = prevY + 1; r < currY; r++) {
						paintLine(s, col, r, "│");
					}
					paintLine(s, col, currY, "╰");
				}
			}
		}

		renderPlotRow = (row: number): string => {
			let out = "";
			let activeOpen = "";
			const kindRow = cellKind[row];
			const charRow = cellChar[row];
			const seriesRow = cellSeries[row];

			for (let col = 0; col < realWidth; col++) {
				const kind = kindRow[col];
				if (kind === 0) {
					out += " ";
					continue;
				}

				const s = seriesRow[col];
				const open =
					kind === 2
						? getLineAnsiOpen(s, col, row)
						: getAreaAnsiOpen(s, col, row);
				if (open !== activeOpen) {
					out += open !== "" ? open : ANSI_FG_CLOSE;
					activeOpen = open;
				}
				out += charRow[col];
			}

			if (activeOpen !== "") out += ANSI_FG_CLOSE;
			return out;
		};
	}

	// Right-side endpoint annotations (labels and/or dataLabels per series)
	const flat = series.flat();
	const sum =
		dataLabels === "percentage" || typeof dataLabels === "function"
			? flat.reduce((a, b) => a + b, 0)
			: 0;
	const hasEndpointLabels = Boolean(labels && labels.length > 0);
	const hasEndpointAnnotations = hasEndpointLabels || Boolean(dataLabels);
	const rowAnnotations = new Map<number, string>();

	if (hasEndpointAnnotations) {
		const activeSeriesIndices: number[] = [];
		const preferredRows: number[] = [];
		for (let s = 0; s < series.length; s++) {
			const values = series[s];
			if (values.length === 0) continue;
			const hasLabel = Boolean(labels?.[s]);
			if (!hasLabel && !dataLabels) continue;
			activeSeriesIndices.push(s);
			preferredRows.push(
				mapValueToY(
					values[values.length - 1],
					resolvedMin,
					resolvedMax,
					realHeight - 1,
				),
			);
		}

		const assignedRows = assignNonOverlappingRows(preferredRows, realHeight);
		for (let idx = 0; idx < activeSeriesIndices.length; idx++) {
			const s = activeSeriesIndices[idx];
			const targetRow = assignedRows[idx];
			if (targetRow < 0) continue;

			const parts: string[] = [];
			const fallbackColor: AsciiColor = getOnlyItemOrWrap(colors, s);

			const rawLabel = labels?.[s];
			if (rawLabel) {
				if (labelGradientStops.length > 0) {
					parts.push(
						colorStringWithGradient(
							rawLabel,
							labelGradientStops,
							gradientDirection,
						),
					);
				} else {
					const color =
						labelColors !== undefined
							? getOnlyItemOrWrap(labelColors, s)
							: fallbackColor;
					parts.push(colorString(rawLabel, color));
				}
			}

			if (dataLabels) {
				const lastVal = series[s][series[s].length - 1];
				const dlText = getDataLabelText(dataLabels, lastVal, sum, s);
				if (dataLabelGradientStops.length > 0) {
					parts.push(
						colorStringWithGradient(
							dlText,
							dataLabelGradientStops,
							gradientDirection,
						),
					);
				} else {
					const color =
						dataLabelColors !== undefined
							? getOnlyItemOrWrap(dataLabelColors, s)
							: labelColors !== undefined
								? getOnlyItemOrWrap(labelColors, s)
								: fallbackColor;
					parts.push(colorString(dlText, color));
				}
			}

			if (parts.length > 0) {
				rowAnnotations.set(targetRow, ` ${parts.join(" ")}`);
			}
		}
	}

	// Y-axis tick map
	const tickMap = new Map<number, string>();
	tickMap.set(0, formatTick(resolvedMax));
	if (realHeight >= 5) {
		const midRow = Math.floor((realHeight - 1) / 2);
		tickMap.set(midRow, formatTick((resolvedMin + resolvedMax) / 2));
	}
	tickMap.set(realHeight - 1, formatTick(resolvedMin));

	const yLabelWidth = Math.max(...[...tickMap.values()].map((t) => t.length));
	const styleAxis = (s: string): string =>
		axisColor !== undefined ? colorString(s, axisColor) : s;

	const bodyLines: string[] = [];
	const chartVisualWidth = yLabelWidth + 2 + realWidth;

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

	// Plot rows with Y-axis
	for (let row = 0; row < realHeight; row++) {
		const tick = tickMap.get(row);
		const yPrefix =
			tick !== undefined
				? `${styleAxis(`${spaces(yLabelWidth - tick.length)}${tick} ┤`)}`
				: `${spaces(yLabelWidth + 1)}${styleAxis("│")}`;
		const suffix = rowAnnotations.get(row) ?? "";
		bodyLines.push(`${yPrefix}${renderPlotRow(row)}${suffix}`);
	}

	// Bottom X-axis
	bodyLines.push(
		`${spaces(yLabelWidth + 1)}${styleAxis(`└${"─".repeat(realWidth)}`)}`,
	);

	// Optional X-axis labels row
	if (xLabels && xLabels.length > 0) {
		const xLabelCanvas = createRect(1, realWidth, " ");
		const nLabels = xLabels.length;
		for (let i = 0; i < nLabels; i++) {
			const raw = xLabels[i];
			if (!raw) continue;
			const col =
				nLabels > 1 ? Math.round((i / (nLabels - 1)) * (realWidth - 1)) : 0;
			const align = i === 0 ? "left" : i === nLabels - 1 ? "right" : "center";
			const color =
				xLabelColors !== undefined
					? getOnlyItemOrWrap(xLabelColors, i)
					: axisColor;
			const textStyle: WriteTextStyleOptions | undefined =
				color !== undefined ? { color } : undefined;
			writeTextIn2DArray(xLabelCanvas, raw, [col, 0], align, textStyle);
		}
		bodyLines.push(
			`${spaces(yLabelWidth + 2)}${joinStyledRow(xLabelCanvas[0])}`,
		);
	}

	const styledBody =
		intensity === "normal"
			? bodyLines
			: bodyLines.map((line) => applyAsciiIntensity(line, intensity));

	return titleLine !== null
		? [titleLine, ...styledBody].join("\n")
		: styledBody.join("\n");
}
