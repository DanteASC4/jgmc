//    ███    █▄      ███      ▄█   ▄█        ▄█      ███     ▄██   ▄
//    ███    ███ ▀█████████▄ ███  ███       ███  ▀█████████▄ ███   ██▄
//    ███    ███    ▀███▀▀██ ███▌ ███       ███▌    ▀███▀▀██ ███▄▄▄███
//    ███    ███     ███   ▀ ███▌ ███       ███▌     ███   ▀ ▀▀▀▀▀▀███
//    ███    ███     ███     ███▌ ███       ███▌     ███     ▄██   ███
//    ███    ███     ███     ███  ███       ███      ███     ███   ███
//    ███    ███     ███     ███  ███▌    ▄ ███      ███     ███   ███
//    ████████▀     ▄████▀   █▀   █████▄▄██ █▀      ▄████▀    ▀█████▀
//                                ▀

export type Optional<T> = {
	[K in keyof T]?: T[K];
};

export type Prettify<T> = {
	[K in keyof T]: T[K];
} & {};

type MakeRange<
	N extends number,
	Result extends Array<unknown> = [],
> = Result["length"] extends N
	? Result
	: MakeRange<N, [...Result, Result["length"]]>;

type MaxP = MakeRange<101>;

type Percentage = `${MaxP[number]}%`;

export type StringOrNumber = string | number;

//       ▄▄▄▄███▄▄▄▄    ▄█     ▄████████  ▄████████
//     ▄██▀▀▀███▀▀▀██▄ ███    ███    ███ ███    ███
//     ███   ███   ███ ███▌   ███    █▀  ███    █▀
//     ███   ███   ███ ███▌   ███        ███
//     ███   ███   ███ ███▌ ▀███████████ ███
//     ███   ███   ███ ███           ███ ███    █▄
//     ███   ███   ███ ███     ▄█    ███ ███    ███
//      ▀█   ███   █▀  █▀    ▄████████▀  ████████▀

/**
 * Used for resulting path's [`stroke-linecap`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-linecap) attribute
 */
export type LineCaps = "round" | "butt" | "square";
/**
 * Controls whether resulting lines are drawn straight or smooth
 */
export type LineTypes = "straight" | "smooth";

//     ▄██████▄     ▄███████▄     ███      ▄█   ▄██████▄  ███▄▄▄▄      ▄████████
//    ███    ███   ███    ███ ▀█████████▄ ███  ███    ███ ███▀▀▀██▄   ███    ███
//    ███    ███   ███    ███    ▀███▀▀██ ███▌ ███    ███ ███   ███   ███    █▀
//    ███    ███   ███    ███     ███   ▀ ███▌ ███    ███ ███   ███   ███
//    ███    ███ ▀█████████▀      ███     ███▌ ███    ███ ███   ███ ▀███████████
//    ███    ███   ███            ███     ███  ███    ███ ███   ███          ███
//    ███    ███   ███            ███     ███  ███    ███ ███   ███    ▄█    ███
//     ▀██████▀   ▄████▀         ▄████▀   █▀    ▀██████▀   ▀█   █▀   ▄████████▀
//

export type ChartOptions = {
	/**
	 * Optional `id` attribute applied to the root `<svg>` element.
	 */
	id: string;
	/**
	 * Optional `class` attribute appended to the root `<svg>` element alongside the default `jgmc-svg` class.
	 */
	class: string;
	/**
	 * Controls the resulting SVG `width` attribute.
	 *
	 * Used in some calculations. Leave blank if you get unexpected results.
	 *
	 * Instead use CSS to change the SVG width to any value with no issues!
	 */
	width: number;
	/**
	 * Controls the resulting SVG `height` attribute.
	 *
	 * Used in some calculations. Leave blank if you get unexpected results.
	 *
	 * Instead use CSS to change the SVG height to any value with no issues!
	 */
	height: number;
	/**
	 * Controls the "viewBox" width of resulting SVG
	 *
	 * Defaults to width if unset.
	 *
	 * **WARN** This is an advanced option & can lead to unexpected results, docs demo usage page is TODO!
	 */
	vWidth: number;
	/**
	 * Controls the "viewBox" height of resulting SVG
	 *
	 * Defaults to height if unset.
	 *
	 * **WARN** This is an advanced option & can lead to unexpected results, docs demo usage page is TODO!
	 */
	vHeight: number;
};

export type ImageLabel = {
	/**
	 * image source, absolute or relative
	 */
	href: string;
	/**
	 * image alt text
	 */
	alt: string;
	/**
	 * text placed above the image
	 */
	topText?: string;
	/**
	 * text placed below the image
	 */
	bottomText?: string;
	/**
	 * If set used for the image element's height
	 */
	height?: number;
	/**
	 * If set used for the image element's width
	 */
	width?: number;
};

export type DataLabelFormatter = (
	value: number,
	index: number,
	sum: number,
) => string;

export type DataLabelOption = "literal" | "percentage" | DataLabelFormatter;

// TODO rename "Labels" -> "LabelOptions"
export type Labels = {
	/**
	 * Defaults to `#ffffff`
	 * Will alternate between colors if there are less colors than the number of drawn labels.
	 */
	labelColors: string | string[];
	/**
	 * An array of strings attached to various datasets of charts. See chart's themselves for specifics.
	 */
	labels: string[];
	/**
	 * - `"literal"` makes data labels display the given number in-place
	 * - `"percentage"` makes data labels display their value as a percentage of the sum of all values in the `data` array
	 * - A custom formatter function `(value, index, sum) => string` to format each data label
	 */
	dataLabels: DataLabelOption;
	/**
	 * An alternative label format, allowing images, alt text, top text, and bottom text.
	 *
	 * Takes precedence over `labels` if supplied.
	 *
	 * @see {@link ImageLabel}
	 */
	imageLabels: ImageLabel[];
};

export type GradientColor = string | `${string}:${Percentage}`;

export type LinearGradientDirection =
	| "left-to-right"
	| "right-to-left"
	| "top-to-bottom"
	| "bottom-to-top"
	| `${number}`;

export type LinearGradientType = "individual" | "continuous";

export type LinearGradientOptions = {
	/**
	 * Array of CSS color values, optionally with a percentage to control the stop position for said color.
	 * If percentage is not supplied, colors will be spaced evenly across the gradient.
	 *
	 * Examples of valid color strings:
	 * - `"red"`
	 * - `"#ff0000"`
	 * - `"rgb(255, 0, 0)"`
	 * - `"red:0%"` (if percentage is supplied, it must be in the form of a string with a colon separating the color and percentage)
	 * - `"rgb(255, 0, 0):50%"`
	 */
	gradientColors: GradientColor[];
	/**
	 * Defaults to `"individual"` when `gradientColors` is supplied.
	 *
	 * Accepted values:
	 * - "individual"
	 *   - each color in `gradientColors` is applied to a separate segment of the chart (e.g. each bar gets its own gradient, or each line gets its own gradient).
	 * - "continuous"
	 *   - the gradient is applied across the entire chart, with colors transitioning smoothly from one to the next based on their specified percentages or their position in the array.
	 *
	 */
	gradientMode: LinearGradientType;
	/**
	 * Defaults to `"left-to-right"` when `gradientColors` is supplied but no `gradientDirection` is given.
	 *
	 * Accepted values:
	 * - "left-to-right"
	 * - "right-to-left"
	 * - "top-to-bottom"
	 * - "bottom-to-top"
	 * - any valid CSS angle value (e.g. "45deg", "90deg", etc.)
	 */
	gradientDirection: LinearGradientDirection;
};

// TODO use this to allow multiple gradients
export type ManyLinearGradientOptions = {
	gradientColors: GradientColor[][];
	gradientMode: Extract<LinearGradientType, "individual">;
	gradientDirection: LinearGradientDirection;
};

export type GeneralChartStyleOptions = {
	/**
	 * A single or array of [CSS color values](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Color_values)
	 * Used as the "fill" on resulting chart elements.
	 * Colors are applied in provided order, if there are fewer colors than chart elements, colors will alternate by wrapping around.
	 *
	 * Defaults to `"#ffffff"` if not supplied.
	 */
	fillColors: string | string[];
	/**
	 * A single or array of [CSS color values](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Color_values)
	 * Used as the stroke on resulting bars.
	 * Colors are applied in provided order, if there are fewer colors than chart elements, colors will alternate by wrapping around.
	 *
	 * No default value if not supplied.
	 */
	strokeColors: string | string[];
	/**
	 * A single or array of [CSS length units](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length)
	 * Used as the "stroke-width" on resulting bars.
	 * Lengths are applied in provided order, if there are fewer lengths than chart elements, lengths will alternate by wrapping around.
	 *
	 * No default value if not supplied.
	 */
	strokeWidths: StringOrNumber | StringOrNumber[];
};

//  ▄████████    ▄█    █▄       ▄████████    ▄████████     ███        ▄████████
// ███    ███   ███    ███     ███    ███   ███    ███ ▀█████████▄   ███    ███
// ███    █▀    ███    ███     ███    ███   ███    ███    ▀███▀▀██   ███    █▀
// ███         ▄███▄▄▄▄███▄▄   ███    ███  ▄███▄▄▄▄██▀     ███   ▀   ███
// ███        ▀▀███▀▀▀▀███▀  ▀███████████ ▀▀███▀▀▀▀▀       ███     ▀███████████
// ███    █▄    ███    ███     ███    ███ ▀███████████     ███              ███
// ███    ███   ███    ███     ███    ███   ███    ███     ███        ▄█    ███
// ████████▀    ███    █▀      ███    █▀    ███    ███    ▄████▀    ▄████████▀
//                                          ███    ███

export type BarChartOptionsBase = {
	/**
	 * Defaults to `"bottom"` if not supplied
	 */
	placement: "top" | "right" | "bottom" | "left";
	/**
	 * When not supplied this is calculated automatically using the following formula:
	 * ```
	 * barWidth = surfaceLength / numBars / 2
	 * ```
	 * Which results in an even width for each bar, based on the available space for the surface the bars are being attached to.
	 */
	barWidth: number;
	/**
	 * When not supplied, defaults to largest datapoint in the supplied `data` array.
	 *
	 * Will override the SVG `viewBox` height if supplied.
	 *
	 * **WARN** This is an advanced option & can lead to unexpected results, docs demo usage page is TODO!
	 */
	max: number;
	/**
	 * When not supplied this is calculated automatically using the following formula:
	 * ```
	 * gap = surfaceLength / numBars / 4
	 * ```
	 * Which results in even spacing between all bars based on the available space for the surface the bars are being attached to.
	 */
	gap: number;
} & LinearGradientOptions &
	Labels &
	GeneralChartStyleOptions &
	ChartOptions;

type CircleChartCenterLabelOptions = {
	centerLabel: "sum" | string;
	centerLabelColor: string;
	centerLabelFontSize: number | number;
	centerLabelFontWeight: string | number;
	centerLabelFontFamily: string;
};

export type PieChartOptionsBase = {
	/**
	 * Defaults to `300`
	 */
	size: number;
	/**
	 * Defaults to `15`
	 */
	padding: number;
} & LinearGradientOptions &
	Labels &
	CircleChartCenterLabelOptions &
	GeneralChartStyleOptions &
	Omit<ChartOptions, "width" | "height">;

export type DonutChartOptionsBase = {
	/**
	 * Defaults to `300`
	 */
	size: number;
	/**
	 * Defaults to `15`
	 */
	padding: number;
} & LinearGradientOptions &
	Labels &
	CircleChartCenterLabelOptions &
	GeneralChartStyleOptions &
	Omit<ChartOptions, "width" | "height">;

export type LineChartOptionsBase = {
	/**
	 * When not supplied defaults to `0` or a negative value if present in given data.
	 *
	 * **WARN** This is an advanced option & can lead to unexpected results, leave unset if results are undesirable!
	 */
	min: number;
	/**
	 * When not supplied, defaults to largest datapoint in the supplied `data` array.
	 *
	 * Will override the SVG `viewBox` height if supplied.
	 *
	 * **WARN** This is an advanced option & can lead to unexpected results, leave unset if results are undesirable!
	 */
	max: number;
	/**
	 * Used for resulting path's `stroke-width`
	 */
	thickness: number | number[];
	/**
	 * Used for resulting path's [`stroke-linecap`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-linecap) attribute
	 */
	cap: LineCaps | LineCaps[];
	/**
	 * Controls whether resulting lines are drawn straight or smooth
	 * Defaults to `"straight"`
	 */
	lineType: LineTypes | LineTypes[];
	/**
	 * Decides whether the drawn line reaches the end of it's containing SVG box,
	 * Defaults to false
	 */
	fullWidthLine: boolean;
	/**
	 * Used for the resulting path's `stroke` attribute, effectively coloring the line
	 * Defaults to `#ffffff`
	 * Will alternate between colors if there are less colors than the number of drawn lines.
	 */
	colors: string | string[];
	/**
	 * When `true`, renders a filled area under each line using the line's color.
	 * Automatically enabled when `fillColors` or `areaGradientColors` is provided.
	 * Defaults to `false`.
	 */
	area: boolean;
	/**
	 * Array of CSS color values (optionally with `:percentage` stops) for a linear gradient filling the area under each line.
	 * Takes precedence over `fillColors` when supplied.
	 */
	areaGradientColors: GradientColor[];
	/**
	 * Controls whether `areaGradientColors` is applied individually per line area or continuously across all areas.
	 * Defaults to `"individual"` when `areaGradientColors` is supplied.
	 */
	areaGradientMode: LinearGradientType;
	/**
	 * Direction of the area linear gradient.
	 * Defaults to `"top-to-bottom"` when `areaGradientColors` is supplied.
	 */
	areaGradientDirection: LinearGradientDirection;
} & ChartOptions &
	LinearGradientOptions &
	GeneralChartStyleOptions &
	Labels;

export type BarChartNumericalOptions = Prettify<
	Optional<BarChartOptionsBase> & {
		/**
		 * A single array of numbers, each number representing a bar.
		 */
		readonly data: number[];
	}
>;

export type BarChartStackedOptions = Prettify<
	Optional<BarChartOptionsBase> & {
		/**
		 * A 2D array of numbers, each sub-array representing a stack of bars.
		 */
		readonly data: number[][];
	}
>;

export type PieChartOptions = Prettify<
	Optional<PieChartOptionsBase> & {
		/**
		 * A single array of numbers, each number representing a slice of the pie.
		 */
		readonly data: number[];
	}
>;

export type DonutChartOptions = Prettify<
	Optional<DonutChartOptionsBase> & {
		/**
		 * A single array of numbers, each number representing a slice of the pie.
		 */
		readonly data: number[];
	}
>;

// STUB - is this even used anywhere?
export type BarChartOptions = BarChartNumericalOptions | BarChartStackedOptions;

export type LineChartOptions = Prettify<
	Optional<LineChartOptionsBase> & {
		/**
		 * Array of numbers representing the data points for each line.
		 * If multiple arrays are provided, each array will be used for a separate line.
		 * If a single array is provided, it will be used for one lines.
		 */
		readonly data: number[][] | number[];
		// readonly labels?: string[][] | string[]; // Pretty sure this is a mistake since now have the `Labels` type (inb4 errors)
	}
>;

export type LegendOrientation = "row" | "column";

export type LegendSwatchShape = "square" | "circle" | "line";

export type LegendOptions = {
	/**
	 * Labels for each legend item (matches the `labels` option passed to charts).
	 */
	labels?: string[];
	/**
	 * Fill colors for legend swatches (matches `fillColors` passed to bar, pie, and donut charts).
	 */
	fillColors?: string | string[] | (string | string[])[];
	/**
	 * Line/series colors for legend swatches (matches `colors` passed to line charts).
	 */
	colors?: string | string[];
	/**
	 * Optional chart data values (matches `data` passed to charts).
	 */
	readonly data?: number[] | number[][];
	/**
	 * Show formatted data values alongside legend labels.
	 * Pass `true` (same as `"literal"`), `"literal"`, `"percentage"`, or a custom `DataLabelFormatter`.
	 */
	showValues?: boolean | DataLabelOption;
	/**
	 * Optional `id` attribute applied to the root legend element.
	 */
	id?: string;
	/**
	 * Optional extra CSS class appended alongside `jgmc-legend`.
	 */
	class?: string;
	/**
	 * Layout direction of legend items. Defaults to `"row"`.
	 */
	orientation?: LegendOrientation;
	/**
	 * Visual shape of each color swatch. Defaults to `"square"`.
	 */
	swatchShape?: LegendSwatchShape;
	/**
	 * When `true` (default), emits minimal CSS-variable-backed inline styles so the legend
	 * looks clean without an external stylesheet. Set `false` for pure CSS control.
	 */
	styled?: boolean;
};

export type ResolvedLegendItem = {
	label: string;
	color: string;
	index: number;
	value?: number;
	valueText?: string;
};

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export type TooltipContext = {
	value: number;
	index: number;
	sum: number;
	label?: string;
	barIndex?: number;
	segmentIndex?: number;
	barTotal?: number;
};

export type TooltipFormatter = (ctx: TooltipContext) => string;

export type TooltipOptions = {
	/**
	 * Chart data array (matches `data` passed to bar, stacked bar, pie, or donut charts).
	 */
	readonly data: number[] | number[][];
	/**
	 * Optional labels array (matches `labels` passed to charts).
	 */
	labels?: string[];
	/**
	 * Custom formatter returning plain text for the tooltip.
	 * Defaults to `"Label: Value"` when a label is present, otherwise `"Value"`.
	 */
	format?: TooltipFormatter;
	/**
	 * Preferred tooltip placement around the active chart element. Defaults to `"top"`.
	 */
	placement?: TooltipPlacement;
	/**
	 * When `true` (default), injects a shared zero-specificity `:where(.jgmc-tooltip)` stylesheet.
	 * Set `false` to style `.jgmc-tooltip` entirely yourself.
	 */
	styled?: boolean;
	/**
	 * Optional extra CSS class appended alongside `jgmc-tooltip`.
	 */
	class?: string;
	/**
	 * Optional `id` attribute applied to the tooltip element.
	 */
	id?: string;
	/**
	 * When `true` (default), adds `tabindex="0"` to interactive chart shapes for keyboard focus tooltips.
	 */
	focusable?: boolean;
};

export type RectLike = {
	top: number;
	left: number;
	right: number;
	bottom: number;
	width: number;
	height: number;
};
