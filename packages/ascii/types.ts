import type { Optional, Prettify } from "@jgmc/core";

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

type HexString = `#${string}`;
type RGBObj = { r: number; g: number; b: number };

export type AsciiColors = (AsciiBasicColors | HexString | RGBObj)[];

export type AsciiBarChartOptionsBase = {
	/**
	 * Defaults to `"bottom"` if not supplied
	 */
	placement: "top" | "right" | "bottom" | "left";
	/**
	 * The character used to represent bars in the resulting ASCII chart. Can be any string or one of the built-in options:
	 *
	 * - "solid": "█"
	 * - "light": "░"
	 * - "medium": "▒"
	 * - "dark": "▓"
	 *
	 * Defaults to "solid" if not supplied.
	 */
	barCharacter: AsciiBarCharacter;
	/**
	 * The width of each bar in characters.
	 *
	 * Defaults to `3` if not supplied.
	 */
	barWidth: number;
	/**
	 * The number of spaces between each bar.
	 *
	 * Defaults to `3` if not supplied.
	 */
	gap: number;
	/**
	 * Controls the height of the resulting ASCII chart in characters.
	 *
	 * Defaults to `24` if not supplied.
	 */
	height: number;
	/**
	 * Controls the width of the resulting ASCII chart in characters.
	 *
	 * Defaults to `80` if not supplied.
	 */
	width: number;
	/**
	 * Used as the color for the bars in the resulting ASCII chart. Can be an array to allow for alternating colors.
	 *
	 * Defaults to `["white"]` if not supplied.
	 *
	 * Accepted color values are:
	 * - Any basic ANSI color
	 * 	- "black"
	 * 	- "red"
	 * 	- "green"
	 * 	- "yellow"
	 * 	- "blue"
	 * 	- "magenta"
	 * 	- "cyan"
	 * 	- "white"
	 * 	- "gray"
	 * - Any valid hex color string (e.g. "#ff0000")
	 * - An object with r,g,b for each color value
	 * 	- `{ r: 255, g: 0, b: 0 }`
	 */
	colors: AsciiColors;
	title: string;
	/**
	 * Used to determine the format of data labels in the resulting ASCII chart. Can be a custom formatting function, or one of the following presets:
	 * - "literal": displays the given number in-place
	 * - "percentage": displays the value as a percentage of the sum of all values in the `data` array
	 * - A custom function which takes the value and index of each data point, and returns a string to be displayed as the data label for that point. The function can optionally take additional arguments for more advanced use cases.
	 */
	dataLabels:
		| "literal"
		| "percentage"
		| ((v: number, i: number, ...args: unknown[]) => string);
	/**
	 * Used as the color for the data labels in the resulting ASCII chart. Can be an array to allow for alternating colors.
	 *
	 * Defaults to `["white"]` if not supplied.
	 *
	 * Accepted color values are:
	 * - Any basic ANSI color
	 * 	- "black"
	 * 	- "red"
	 * 	- "green"
	 * 	- "yellow"
	 * 	- "blue"
	 * 	- "magenta"
	 * 	- "cyan"
	 * 	- "white"
	 * 	- "gray"
	 * - Any valid hex color string (e.g. "#ff0000")
	 * - An object with r,g,b for each color value
	 * 	- `{ r: 255, g: 0, b: 0 }`
	 */
	dataLabelColors: AsciiColors;
};

export type AsciiBarChartOptions = Prettify<
	Optional<AsciiBarChartOptionsBase> & {
		/**
		 * A single array of numbers, each number representing a bar.
		 */
		readonly data: number[];
	}
>;
