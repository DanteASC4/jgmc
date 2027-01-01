<script lang="ts">
	import {
		classNames,
		LegendDefaults,
		type LegendOptions,
		type LegendSwatchShape,
		mergeClassNames,
		resolveLegendItems,
	} from "@jgmc/core";

	let {
		labels,
		fillColors,
		colors,
		data,
		showValues,
		id,
		class: className,
		orientation = LegendDefaults.orientation,
		swatchShape = LegendDefaults.swatchShape,
		styled = LegendDefaults.styled,
	}: LegendOptions = $props();

	const items = $derived(
		resolveLegendItems({ labels, fillColors, colors, data, showValues }),
	);
	const rootClass = $derived(mergeClassNames(classNames.legendEle, className));
	const rootStyle = $derived(
		styled
			? `display:flex;flex-wrap:wrap;flex-direction:${orientation};gap:var(--jgmc-legend-gap,${orientation === "column" ? "0.5rem" : "0.75rem"});list-style:none;margin:0;padding:0;`
			: undefined,
	);
	const itemStyle = $derived(
		styled
			? "display:inline-flex;align-items:center;gap:var(--jgmc-legend-item-gap,0.375rem);"
			: undefined,
	);
	const valueStyle = $derived(
		styled ? "opacity:var(--jgmc-legend-value-opacity,0.75);" : undefined,
	);

	const getSwatchStyle = (
		color: string,
		shape: LegendSwatchShape,
		isStyled: boolean,
	): string => {
		if (!isStyled) return `background-color:${color};`;
		if (shape === "circle") {
			return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-size,0.75rem);height:var(--jgmc-swatch-size,0.75rem);border-radius:9999px;background-color:${color};`;
		}
		if (shape === "line") {
			return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-width,1rem);height:var(--jgmc-swatch-thickness,0.1875rem);border-radius:var(--jgmc-swatch-radius,9999px);background-color:${color};`;
		}
		return `display:inline-block;flex-shrink:0;width:var(--jgmc-swatch-size,0.75rem);height:var(--jgmc-swatch-size,0.75rem);border-radius:var(--jgmc-swatch-radius,0.125rem);background-color:${color};`;
	};
</script>

<ul id={id || undefined} class={rootClass} style={rootStyle}>
	{#each items as item (item)}
		<li class={classNames.legendItemEle} style={itemStyle}>
			<span
				class={classNames.legendSwatchEle}
				aria-hidden="true"
				style={getSwatchStyle(item.color, swatchShape, styled)}
			></span>
			<span class={classNames.legendLabelEle}>{item.label}</span>
			{#if item.valueText !== undefined}
				<span class={classNames.legendValueEle} style={valueStyle}
					>{item.valueText}</span
				>
			{/if}
		</li>
	{/each}
</ul>
