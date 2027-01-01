import type {
	DataLabelOption,
	LinearGradientType,
	Optional,
	Prettify,
} from "@jgmc/core";

export type AsciiBarCharacter =
	"solid" | "light" | "medium" | "dark" | (string & {});

export type AsciiBasicColors =
	| "black"
	| "red"
	| "green"
	| "yellow"
	| "blue"
	| "magenta"
	| "cyan"
	| "white"
	| "gray";

export type HexString = `#${string}`;
export type RGBObj = { r: number; g: number; b: number };

export type AsciiColor = AsciiBasicColors | HexString | RGBObj;
export type AsciiColors = AsciiColor[];

export type AsciiGradientColor =
	AsciiColor | `${AsciiBasicColors | HexString}:${number}%`;

export type AsciiGradientDirection =
	"left-to-right" | "right-to-left" | "top-to-bottom" | "bottom-to-top";

export type AsciiGradientMode = LinearGradientType;

export type AsciiTitleAlign = "left" | "center" | "right";

export type AsciiIntensity = "dim" | "normal" | "bold";

export type AsciiTitleUnderline = "none" | "single" | "double";

export type AsciiTitleOptions = {
	/**
	 * Optional title displayed at the top of the chart.
	 */
	title: string;
	/**
	 * Horizontal alignment of the chart `title`.
	 * Defaults to `"center"` if not supplied.
	 */
	titleAlign: AsciiTitleAlign;
	/**
	 * Optional color for the chart `title`.
	 */
	titleColor: AsciiColor;
	/**
	 * Text intensity for the chart `title` (`"dim"`, `"normal"`, or `"bold"`).
	 * Defaults to `"bold"` when `intensity` is `"normal"`, or inherits `intensity` when omitted.
	 */
	titleIntensity: AsciiIntensity;
	/**
	 * ANSI underline style for the chart `title` (`"none"`, `"single"`, or `"double"`).
	 * Defaults to `"none"` if not supplied.
	 */
	titleUnderline: AsciiTitleUnderline;
	/**
	 * Overall ANSI intensity applied to the chart (`"dim"`, `"normal"`, or `"bold"`).
	 * Defaults to `"normal"` if not supplied.
	 */
	intensity: AsciiIntensity;
};

export type AsciiBarChartOptionsBase = {
	/**
	 * Which edge of the chart the bars grow from.
	 * Defaults to `"bottom"` if not supplied.
	 */
	placement: "top" | "right" | "bottom" | "left";
	/**
	 * The character used to represent bars in the resulting ASCII chart. Can be any string or one of the built-in options:
	 *
	 * - `"solid"`: `"█"`
	 * - `"light"`: `"░"`
	 * - `"medium"`: `"▒"`
	 * - `"dark"`: `"▓"`
	 *
	 * Defaults to `"solid"` if not supplied.
	 */
	barCharacter: AsciiBarCharacter;
	/**
	 * The width (thickness) of each bar in characters.
	 * Defaults to `3` if not supplied.
	 */
	barWidth: number;
	/**
	 * The number of spaces between each bar.
	 * Calculated automatically to fit the chart if not supplied.
	 */
	gap: number;
	/**
	 * Controls the height of the resulting ASCII chart plot area in characters.
	 * Defaults to `24` if not supplied.
	 */
	height: number;
	/**
	 * Controls the width of the resulting ASCII chart plot area in characters.
	 * Defaults to `80` if not supplied.
	 */
	width: number;
	/**
	 * Color(s) for the bars. Accepts a single color or an array that alternates across bars.
	 * Defaults to `"white"` if not supplied.
	 */
	colors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for the bars (e.g. `["#ff00ff", "#00ffff"]` or `["#ff00ff:0%", "#00ffff:100%"]`).
	 * Takes precedence over `colors` when supplied.
	 */
	gradientColors: AsciiGradientColor[];
	/**
	 * Direction of gradients applied to bars, data labels, and labels.
	 * Defaults to `"left-to-right"` when gradients are supplied.
	 */
	gradientDirection: AsciiGradientDirection;
	/**
	 * Controls whether gradients interpolate per element (`"individual"`) or across the full chart (`"continuous"`).
	 * Defaults to `"individual"` when gradients are supplied.
	 */
	gradientMode: AsciiGradientMode;
	/**
	 * Optional color for axis lines and min/max scale markers.
	 */
	axisColor: AsciiColor;
	/**
	 * Optional category labels displayed opposite each bar's base along the axis.
	 */
	labels: string[];
	/**
	 * Color(s) for category `labels`. Accepts a single color or an array that alternates across labels.
	 * Defaults to `"white"` if not supplied.
	 */
	labelColors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for category `labels`.
	 * Takes precedence over `labelColors` when supplied.
	 */
	labelGradientColors: AsciiGradientColor[];
	/**
	 * Controls data labels placed past each bar's tip:
	 * - `"literal"`: displays the value as-is
	 * - `"percentage"`: displays the percentage of the dataset sum
	 * - A custom formatter function `(value, index, sum) => string`
	 */
	dataLabels: DataLabelOption;
	/**
	 * Color(s) for `dataLabels`. Accepts a single color or an array that alternates across bars.
	 * Defaults to `"white"` if not supplied.
	 */
	dataLabelColors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for `dataLabels`.
	 * Takes precedence over `dataLabelColors` when supplied.
	 */
	dataLabelGradientColors: AsciiGradientColor[];
} & AsciiTitleOptions;

export type AsciiBarChartOptions = Prettify<
	Optional<AsciiBarChartOptionsBase> & {
		/**
		 * A single array of numbers, each number representing a bar.
		 */
		readonly data: number[];
	}
>;

export type AsciiBarChartStackedOptions = Prettify<
	Optional<
		Omit<AsciiBarChartOptionsBase, "barCharacter"> & {
			/**
			 * The character(s) used to represent bar segments in the resulting ASCII chart.
			 * Accepts a single character (applied to all segments) or an array that cycles per segment.
			 *
			 * Built-in presets: `"solid"` (`"█"`), `"light"` (`"░"`), `"medium"` (`"▒"`), `"dark"` (`"▓"`).
			 * Defaults to `"solid"` if not supplied.
			 */
			barCharacter: AsciiBarCharacter | AsciiBarCharacter[];
		}
	> & {
		/**
		 * A 2D array of numbers, each sub-array representing a stacked bar's segments from base to tip.
		 */
		readonly data: number[][];
	}
>;

export type AsciiLineChartStyle = "braille" | "box";

export type AsciiLineChartOptionsBase = {
	/**
	 * Rendering style for the plotted lines:
	 * - `"braille"`: 2x4 sub-pixel Unicode Braille dots (`⣿`) for high-resolution curves and slopes
	 * - `"box"`: crisp single-cell box-drawing characters (`─`, `│`, `╭`, `╮`, `╰`, `╯`)
	 *
	 * Defaults to `"braille"` if not supplied.
	 */
	style: AsciiLineChartStyle;
	/**
	 * Controls the height of the plot area in character rows.
	 * Defaults to `14` if not supplied.
	 */
	height: number;
	/**
	 * Controls the width of the plot area in character columns.
	 * Defaults to `60` if not supplied.
	 */
	width: number;
	/**
	 * Minimum Y-axis value. Defaults to `0` for non-negative datasets,
	 * or auto-calculated when negative values are present.
	 */
	min: number;
	/**
	 * Maximum Y-axis value. Defaults to the auto-scaled maximum of `data`.
	 */
	max: number;
	/**
	 * Color(s) for the lines. Accepts a single color or an array that cycles across series.
	 * Defaults to `["cyan", "magenta", "yellow", "green", "blue", "red"]` if not supplied.
	 */
	colors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for the lines.
	 * Takes precedence over `colors` when supplied.
	 */
	gradientColors: AsciiGradientColor[];
	/**
	 * Direction of gradients applied to lines, labels, and data labels.
	 * Defaults to `"left-to-right"` when gradients are supplied.
	 */
	gradientDirection: AsciiGradientDirection;
	/**
	 * Controls whether gradients interpolate per line (`"individual"`) or across the full plot (`"continuous"`).
	 * Defaults to `"individual"` when gradients are supplied.
	 */
	gradientMode: AsciiGradientMode;
	/**
	 * When `true`, renders a filled area under each line down to the baseline.
	 * Automatically enabled when `fillColors` or `areaGradientColors` is supplied.
	 * Defaults to `false`.
	 */
	area: boolean;
	/**
	 * Color(s) for the filled area under each line. Cycles across series.
	 */
	fillColors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for the filled area under each line.
	 * Takes precedence over `fillColors` when supplied.
	 */
	areaGradientColors: AsciiGradientColor[];
	/**
	 * Direction of the area linear gradient.
	 * Defaults to `"top-to-bottom"` when `areaGradientColors` is supplied.
	 */
	areaGradientDirection: AsciiGradientDirection;
	/**
	 * Controls whether `areaGradientColors` interpolates per series (`"individual"`) or across the full plot (`"continuous"`).
	 * Defaults to `"individual"` when `areaGradientColors` is supplied.
	 */
	areaGradientMode: AsciiGradientMode;
	/**
	 * Optional color for axis lines and Y-axis scale ticks.
	 */
	axisColor: AsciiColor;
	/**
	 * Optional per-series labels placed at the right endpoint of each line.
	 */
	labels: string[];
	/**
	 * Color(s) for per-series `labels`. Defaults to matching each line's color when omitted.
	 */
	labelColors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for per-series `labels`.
	 * Takes precedence over `labelColors` when supplied.
	 */
	labelGradientColors: AsciiGradientColor[];
	/**
	 * Optional X-axis category labels distributed evenly along the bottom axis.
	 */
	xLabels: string[];
	/**
	 * Color(s) for `xLabels`. Defaults to `axisColor` or `"white"` when omitted.
	 */
	xLabelColors: AsciiColor | AsciiColors;
	/**
	 * Controls endpoint data labels placed at the right end of each line:
	 * - `"literal"`: displays the line's final value as-is
	 * - `"percentage"`: displays the final value as a percentage of all plotted values
	 * - A custom formatter function `(value, index, sum) => string`
	 */
	dataLabels: DataLabelOption;
	/**
	 * Color(s) for `dataLabels`. Defaults to matching each line's color when omitted.
	 */
	dataLabelColors: AsciiColor | AsciiColors;
	/**
	 * Linear gradient color stops for `dataLabels`.
	 * Takes precedence over `dataLabelColors` when supplied.
	 */
	dataLabelGradientColors: AsciiGradientColor[];
} & AsciiTitleOptions;

export type AsciiLineChartOptions = Prettify<
	Optional<AsciiLineChartOptionsBase> & {
		/**
		 * A single series (`number[]`) or multiple series (`number[][]`) of numeric data points.
		 */
		readonly data: number[] | number[][];
	}
>;
