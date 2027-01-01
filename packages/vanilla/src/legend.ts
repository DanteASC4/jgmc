import {
	classNames,
	esc,
	LegendDefaults,
	type LegendOptions,
	type LegendSwatchShape,
	mergeClassNames,
	resolveLegendItems,
} from "@jgmc/core";

const getSwatchStyle = (
	color: string,
	swatchShape: LegendSwatchShape,
	styled: boolean,
): string => {
	const safeColor = esc(color);
	if (!styled) {
		return `background-color:${safeColor};`;
	}
	if (swatchShape === "circle") {
		return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-size,0.75rem);height:var(--jgmc-swatch-size,0.75rem);border-radius:9999px;background-color:${safeColor};`;
	}
	if (swatchShape === "line") {
		return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-width,1rem);height:var(--jgmc-swatch-thickness,0.1875rem);border-radius:var(--jgmc-swatch-radius,9999px);background-color:${safeColor};`;
	}
	return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-size,0.75rem);height:var(--jgmc-swatch-size,0.75rem);border-radius:var(--jgmc-swatch-radius,0.125rem);background-color:${safeColor};`;
};

/**
 * Generates a standalone HTML legend string sharing `labels`, `fillColors`/`colors`,
 * and `data` with chart configs.
 */
export function legend(options: LegendOptions): string {
	const {
		id,
		class: className,
		orientation = LegendDefaults.orientation,
		swatchShape = LegendDefaults.swatchShape,
		styled = LegendDefaults.styled,
	} = options;

	const items = resolveLegendItems(options);
	const rootClass = esc(mergeClassNames(classNames.legendEle, className));
	const idAttr = id ? ` id="${esc(id)}"` : "";
	const defaultGap = orientation === "column" ? "0.5rem" : "0.75rem";
	const rootStyle = styled
		? ` style="display:flex;flex-wrap:wrap;flex-direction:${orientation};gap:var(--jgmc-legend-gap,${defaultGap});list-style:none;margin:0;padding:0;"`
		: "";
	const itemStyle = styled
		? ' style="display:inline-flex;align-items:center;gap:var(--jgmc-legend-item-gap,0.375rem);"'
		: "";
	const valueStyle = styled
		? ' style="opacity:var(--jgmc-legend-value-opacity,0.75);"'
		: "";

	let body = "";
	for (let i = 0; i < items.length; i++) {
		const item = items[i];
		const swatchStyle = getSwatchStyle(item.color, swatchShape, styled);
		const valueHtml =
			item.valueText !== undefined
				? `<span class="${classNames.legendValueEle}"${valueStyle}>${esc(item.valueText)}</span>`
				: "";

		body += `<li class="${classNames.legendItemEle}"${itemStyle}><span class="${classNames.legendSwatchEle}" aria-hidden="true" style="${swatchStyle}"></span><span class="${classNames.legendLabelEle}">${esc(item.label)}</span>${valueHtml}</li>`;
	}

	return `<ul${idAttr} class="${rootClass}"${rootStyle}>${body}</ul>`;
}
