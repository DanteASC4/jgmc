import type {
	DataLabelOption,
	LegendOptions,
	ResolvedLegendItem,
} from "$types";
import { getDataLabelText, getOnlyItemOrWrap } from "./common.ts";
import { stackedToSummed, sumArray } from "./utils/general-operations.ts";

export const LegendDefaults = {
	orientation: "row",
	swatchShape: "square",
	styled: true,
	defaultColor: "#ffffff",
} as const;

const normalizeColorPalette = (
	fillColors?: LegendOptions["fillColors"],
	colors?: LegendOptions["colors"],
): string | string[] => {
	if (fillColors !== undefined) {
		if (Array.isArray(fillColors)) {
			if (fillColors.length === 0) return LegendDefaults.defaultColor;
			if (Array.isArray(fillColors[0])) {
				return fillColors[0].length > 0
					? fillColors[0]
					: LegendDefaults.defaultColor;
			}
			return fillColors as string[];
		}
		return fillColors;
	}
	if (colors !== undefined) {
		if (Array.isArray(colors) && colors.length === 0) {
			return LegendDefaults.defaultColor;
		}
		return colors;
	}
	return LegendDefaults.defaultColor;
};

const normalizeLegendData = (
	data?: number[] | number[][],
): number[] | undefined => {
	if (!data) return undefined;
	if (data.length === 0) return [];
	if (Array.isArray(data[0])) {
		return stackedToSummed(data as number[][]);
	}
	return data as number[];
};

/**
 * Resolves shared chart/legend options into render-ready legend items.
 */
export const resolveLegendItems = ({
	labels,
	fillColors,
	colors,
	data,
	showValues,
}: LegendOptions): ResolvedLegendItem[] => {
	const numericData = normalizeLegendData(data);
	const labelCount = labels?.length ?? 0;
	const dataCount = numericData?.length ?? 0;
	const count = labelCount > 0 ? Math.max(labelCount, dataCount) : dataCount;

	if (count === 0) return [];

	const palette = normalizeColorPalette(fillColors, colors);
	const valueFormat: DataLabelOption | undefined =
		showValues === true ? "literal" : showValues || undefined;
	const sum = valueFormat && numericData ? sumArray(numericData) : 0;

	const items: ResolvedLegendItem[] = new Array(count);
	for (let i = 0; i < count; i++) {
		const color = getOnlyItemOrWrap(palette, i);
		const value =
			numericData && i < numericData.length ? numericData[i] : undefined;
		const valueText =
			valueFormat && value !== undefined
				? getDataLabelText(valueFormat, value, sum, i)
				: undefined;

		items[i] = {
			label: labels?.[i] ?? "",
			color,
			index: i,
			...(value !== undefined ? { value } : {}),
			...(valueText !== undefined ? { valueText } : {}),
		};
	}

	return items;
};
