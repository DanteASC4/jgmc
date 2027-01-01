import type {
	AsciiBarChartOptions,
	AsciiBarChartStackedOptions,
	AsciiColors,
	AsciiLineChartOptions,
} from "$types";

export const DEFAULT_ASCII_SERIES_COLORS: AsciiColors = [
	"cyan",
	"magenta",
	"yellow",
	"green",
	"blue",
	"red",
];

export const AsciiBarChartDefaults = {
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
	intensity: "normal",
	titleAlign: "center",
	titleUnderline: "none",
} as const satisfies {
	[K in keyof AsciiBarChartOptions]?: AsciiBarChartOptions[K];
};

export const AsciiBarChartStackedDefaults = {
	placement: "bottom",
	barCharacter: "solid",
	barWidth: 3,
	width: 80,
	height: 24,
	colors: DEFAULT_ASCII_SERIES_COLORS,
	dataLabelColors: "white",
	labelColors: "white",
	gradientDirection: "left-to-right",
	gradientMode: "individual",
	intensity: "normal",
	titleAlign: "center",
	titleUnderline: "none",
} as const satisfies {
	[K in keyof AsciiBarChartStackedOptions]?: AsciiBarChartStackedOptions[K];
};

export const AsciiLineChartDefaults = {
	style: "braille",
	width: 60,
	height: 14,
	colors: DEFAULT_ASCII_SERIES_COLORS,
	gradientDirection: "left-to-right",
	gradientMode: "individual",
	area: false,
	areaGradientDirection: "top-to-bottom",
	areaGradientMode: "individual",
	intensity: "normal",
	titleAlign: "center",
	titleUnderline: "none",
} as const satisfies {
	[K in keyof AsciiLineChartOptions]?: AsciiLineChartOptions[K];
};
