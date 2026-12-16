/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { classNames, mergeClassNames } from "@jgmc/core";
import { memo } from "react";
import type { PathProps, RectProps, SvgPropsCustom } from "$types";

export const Svg = memo(function Svg({
	width,
	height,
	vWidth,
	vHeight,
	id,
	className,
	children,
}: SvgPropsCustom) {
	return (
		// biome-ignore lint/a11y/noSvgWithoutTitle: Title added where used
		<svg
			xmlnsXlink="http://www.w3.org/1999/xlink"
			xmlns="http://www.w3.org/2000/svg"
			id={id || undefined}
			className={mergeClassNames(classNames.svgEle, className)}
			width={width}
			height={height}
			viewBox={`0 0 ${vWidth} ${vHeight}`}
		>
			{children}
		</svg>
	);
});

export const Rect = memo(function Rect({
	x,
	y,
	width,
	height,
	fill,
	stroke,
	strokeWidth,
}: RectProps) {
	return (
		<rect
			className={classNames.rectEle}
			x={x}
			y={y}
			width={width}
			height={height}
			fill={fill}
			stroke={stroke}
			strokeWidth={strokeWidth}
		/>
	);
});

export const Path = memo(function Path({
	d,
	fill,
	stroke,
	strokeWidth,
	strokeLinecap,
	strokeLinejoin,
	className = classNames.pathEle,
}: PathProps) {
	return (
		<path
			className={className}
			d={d}
			fill={fill}
			stroke={stroke}
			strokeWidth={strokeWidth}
			strokeLinecap={strokeLinecap}
			strokeLinejoin={strokeLinejoin}
		/>
	);
});
