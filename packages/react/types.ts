import type {
	BarChartNumericalOptions,
	BarChartStackedOptions,
	DonutChartOptions,
	GradientColor,
	ImageLabel,
	LegendOptions,
	LinearGradientDirection,
	LinearGradientType,
	LineChartOptions,
	PieChartOptions,
	StringOrNumber,
	TooltipOptions,
} from "@jgmc/core";
import type React from "react";
import type { Ref } from "react";

export type UseReactClassName<T> = Omit<T, "class"> & {
	className?: string;
};

export type BarChartProps = UseReactClassName<BarChartNumericalOptions> &
	React.SVGProps<SVGSVGElement> & {
		ref?: Ref<SVGSVGElement>;
	};

export type BarChartStackedProps = UseReactClassName<BarChartStackedOptions> &
	React.SVGProps<SVGSVGElement> & {
		ref?: Ref<SVGSVGElement>;
	};

export type DonutChartProps = UseReactClassName<DonutChartOptions>;

export type LineChartProps = UseReactClassName<
	Omit<LineChartOptions, "strokeColors">
>;

export type PieChartProps = UseReactClassName<PieChartOptions>;

export type LegendProps = UseReactClassName<LegendOptions>;

export type ReactTooltipOptions = UseReactClassName<TooltipOptions> & {
	container?: HTMLElement;
};

//? The "custom" is added here to differentiate from the standard SVGProps
export type SvgPropsCustom = {
	width: number;
	height: number;
	vWidth: number;
	vHeight: number;
	id?: string;
	className?: string;
	children?: React.ReactNode;
};

export type RectProps = {
	x: number;
	y: number;
	width: StringOrNumber;
	height: StringOrNumber;
	fill: string;
	stroke?: string;
	strokeWidth?: StringOrNumber;
};

export type PathProps = Omit<React.SVGProps<SVGPathElement>, "strokeWidth"> & {
	d: string;
	fill?: string;
	stroke?: string;
	strokeWidth?: StringOrNumber;
};

export type TextLabelProps = {
	label: string;
	x: number;
	y: number;
	labelColor: string;
	fontSize?: number;
	fontFamily?: string;
	fontWeight?: StringOrNumber;
};

export type ImageLabelProps = {
	imgLabel: ImageLabel;
	x: number;
	y: number;
	labelColor: string;
	subgrouping?: boolean;
	width?: number;
	height?: number;
};

export type StopProps = {
	color: string;
	offset: number;
};

export type LinearGradientProps = {
	colors: GradientColor[];
	gDir: LinearGradientDirection;
	gMode: LinearGradientType;
	gId: string;
	gMask?: React.ReactNode;
	gMaskId?: string;
};

export type BarChartMaskProps = {
	maskId: string;
	children: React.ReactNode[];
};

export type PathChartMaskProps = {
	maskId: string;
	children: React.ReactNode[];
};
