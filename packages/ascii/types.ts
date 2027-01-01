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
};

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
