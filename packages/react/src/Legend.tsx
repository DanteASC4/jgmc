/** @jsxRuntime automatic */
/** @jsxImportSource react */
import {
	classNames,
	LegendDefaults,
	type LegendSwatchShape,
	mergeClassNames,
	resolveLegendItems,
} from "@jgmc/core";
import type { CSSProperties } from "react";
import type { LegendProps } from "$types";

const getSwatchStyle = (
	color: string,
	swatchShape: LegendSwatchShape,
	styled: boolean,
): CSSProperties => {
	if (!styled) {
		return { backgroundColor: color };
	}
	if (swatchShape === "circle") {
		return {
			display: "inline-block",
			flexShrink: 0,
			width: "var(--jgmc-swatch-size, 0.75rem)",
			height: "var(--jgmc-swatch-size, 0.75rem)",
			borderRadius: "9999px",
			backgroundColor: color,
		};
	}
	if (swatchShape === "line") {
		return {
			display: "inline-block",
			flexShrink: 0,
			width: "var(--jgmc-swatch-width, 1rem)",
			height: "var(--jgmc-swatch-thickness, 0.1875rem)",
			borderRadius: "var(--jgmc-swatch-radius, 9999px)",
			backgroundColor: color,
		};
	}
	return {
		display: "inline-block",
		flexShrink: 0,
		width: "var(--jgmc-swatch-size, 0.75rem)",
		height: "var(--jgmc-swatch-size, 0.75rem)",
		borderRadius: "var(--jgmc-swatch-radius, 0.125rem)",
		backgroundColor: color,
	};
};

export const Legend = ({
	labels,
	fillColors,
	colors,
	data,
	showValues,
	id,
	className,
	orientation = LegendDefaults.orientation,
	swatchShape = LegendDefaults.swatchShape,
	styled = LegendDefaults.styled,
}: LegendProps) => {
	const items = resolveLegendItems({
		labels,
		fillColors,
		colors,
		data,
		showValues,
	});

	const rootStyle: CSSProperties | undefined = styled
		? {
				display: "flex",
				flexWrap: "wrap",
				flexDirection: orientation,
				gap:
					orientation === "column"
						? "var(--jgmc-legend-gap, 0.5rem)"
						: "var(--jgmc-legend-gap, 0.75rem)",
				listStyle: "none",
				margin: 0,
				padding: 0,
			}
		: undefined;

	const itemStyle: CSSProperties | undefined = styled
		? {
				display: "inline-flex",
				alignItems: "center",
				gap: "var(--jgmc-legend-item-gap, 0.375rem)",
			}
		: undefined;

	const valueStyle: CSSProperties | undefined = styled
		? {
				opacity: "var(--jgmc-legend-value-opacity, 0.75)",
			}
		: undefined;

	return (
		<ul
			id={id || undefined}
			className={mergeClassNames(classNames.legendEle, className)}
			style={rootStyle}
		>
			{items.map((item) => (
				<li
					key={`legend-${item.index}`}
					className={classNames.legendItemEle}
					style={itemStyle}
				>
					<span
						className={classNames.legendSwatchEle}
						aria-hidden="true"
						style={getSwatchStyle(item.color, swatchShape, styled)}
					/>
					<span className={classNames.legendLabelEle}>{item.label}</span>
					{item.valueText !== undefined ? (
						<span className={classNames.legendValueEle} style={valueStyle}>
							{item.valueText}
						</span>
					) : null}
				</li>
			))}
		</ul>
	);
};
