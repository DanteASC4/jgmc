<script lang="ts">
	import {
		calcDonutSliceCentroidCoords,
		classNames,
		decimalPercentsToStarts,
		DonutChartDefaults,
		type DonutChartOptions,
		getCoordsForCircularCharts,
		getDataLabelText,
		getOnlyItemOrWrap,
		mergeClassNames,
		midpoint,
		sumArray,
		sumPrevAngleRads,
	} from "@jgmc/core";
	import ImageLabel from "./creating/ImageLabel.svelte";
	import LinearGradient from "./creating/LinearGradient.svelte";
	import TextLabel from "./creating/TextLabel.svelte";

	let {
		data,
		id,
		class: className,
		size = DonutChartDefaults.size,
		padding = DonutChartDefaults.padding,
		labels,
		labelColors = DonutChartDefaults.labelColors,
		dataLabels,
		imageLabels,
		centerLabel,
		centerLabelColor = DonutChartDefaults.centerLabelColor,
		centerLabelFontSize = DonutChartDefaults.centerLabelFontSize,
		centerLabelFontWeight = DonutChartDefaults.centerLabelFontWeight,
		centerLabelFontFamily = DonutChartDefaults.centerLabelFontFamily,
		vWidth,
		vHeight,
		fillColors = DonutChartDefaults.fillColors,
		strokeColors,
		strokeWidths,
		gradientColors,
		gradientMode,
		gradientDirection,
	}: DonutChartOptions = $props();

	const quarterTurnAngle = 0.25 * (Math.PI * 2);

	const sum = $derived(sumArray(data));
	const svgClass = $derived(mergeClassNames(classNames.svgEle, className));
	const viewWidth = $derived(vWidth ?? size);
	const viewHeight = $derived(vHeight ?? size);

	const isGradient = $derived(!!gradientColors && gradientColors.length > 0);
	const gradientInitId = $props.id();
	const gradientId = $derived(`${gradientInitId}-gradient`);
	const trueGradientMode: DonutChartOptions["gradientMode"] = $derived(
		gradientMode ?? "individual",
	);
	const gradientMaskId = $derived(`${gradientInitId}-mask`);

	const hasNormalLabels = $derived(Array.isArray(labels) && labels.length > 0);
	const hasImageLabels = $derived(
		Array.isArray(imageLabels) && imageLabels.length > 0,
	);
	const hasLabels = $derived(hasNormalLabels || !!dataLabels || hasImageLabels);

	const subgrouping = $derived(
		imageLabels?.some((item) => item.topText || item.bottomText) ?? false,
	);

	const radius = $derived(size / 2);
	const totalLength = $derived(2 * Math.PI * radius);
	const halfLength = $derived(totalLength * 0.5);
	const center: [number, number] = $derived([
		radius + padding,
		radius + padding,
	]);

	const centerLabelText = $derived(
		centerLabel ? (centerLabel === "sum" ? `${sum}` : centerLabel) : undefined,
	);

	const slices = $derived.by(() => {
		const asDecimalPercentages = data.map((n) => n / sum);
		asDecimalPercentages.unshift(0);

		const asStarts = decimalPercentsToStarts(asDecimalPercentages);
		const asDists = asStarts.map((d) => d * totalLength);

		const asCoords: [number, number, number][] = getCoordsForCircularCharts(
			asDists,
			asDecimalPercentages,
			radius,
			quarterTurnAngle,
			center,
		);
		asDecimalPercentages.shift();
		asCoords.pop();

		const calcs = [];

		for (let i = 0; i < asCoords.length; i++) {
			const coord = asCoords[i];
			const coordTo = i === asCoords.length - 1 ? asCoords[0] : asCoords[i + 1];
			const largeArcFlag = coord[2] >= halfLength ? "1" : "0";

			let color = getOnlyItemOrWrap(fillColors, i);
			if (isGradient) {
				color =
					trueGradientMode === "continuous"
						? "transparent"
						: `url('#${gradientId}')`;
			}
			const strokeColor = strokeColors
				? getOnlyItemOrWrap(strokeColors, i)
				: undefined;
			const strokeWidth = strokeWidths
				? getOnlyItemOrWrap(strokeWidths, i)
				: undefined;

			const midpointStart = midpoint(coord[0], coord[1], center[0], center[1]);
			const midpointEnd = midpoint(
				coordTo[0],
				coordTo[1],
				center[0],
				center[1],
			);

			const d = `M ${coord[0]} ${coord[1]} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${coordTo[0]} ${coordTo[1]} L ${midpointEnd[0]} ${midpointEnd[1]} A ${radius * 0.5} ${radius * 0.5} 0 ${largeArcFlag} 0 ${midpointStart[0]} ${midpointStart[1]} L ${coord[0]} ${coord[1]} Z`;

			let labelX = 0;
			let labelY = 0;
			let labelColor = "";
			let imgLabel = undefined;
			let dataLabelText = undefined;
			let labelText = undefined;

			if (hasLabels) {
				labelColor = getOnlyItemOrWrap(labelColors, i);
				const arcLength = coord[2];
				const prevAngleRads = sumPrevAngleRads(
					i,
					asCoords,
					asDecimalPercentages,
					totalLength,
					radius,
				);
				const centroidCoords = calcDonutSliceCentroidCoords(
					arcLength,
					prevAngleRads,
					radius,
					center,
					quarterTurnAngle,
				);
				labelX = centroidCoords[0];
				labelY = centroidCoords[1];

				if (imageLabels?.[i]) {
					imgLabel = imageLabels[i];
				} else if (dataLabels) {
					dataLabelText = getDataLabelText(dataLabels, data[i], sum, i);
				} else if (labels?.[i]) {
					labelText = labels[i];
				}
			}

			calcs.push({
				d,
				color,
				strokeColor,
				strokeWidth,
				labelX,
				labelY,
				labelColor,
				imgLabel,
				dataLabelText,
				labelText,
			});
		}

		return calcs;
	});
</script>

<svg
	xmlns:xlink="http://www.w3.org/1999/xlink"
	xmlns="http://www.w3.org/2000/svg"
	id={id || undefined}
	class={svgClass}
	width={size}
	height={size}
	viewBox={`0 0 ${viewWidth + padding * 2} ${viewHeight + padding * 2}`}
>
	<title>Donut Chart</title>
	{#if isGradient && gradientColors}
		<LinearGradient
			{gradientColors}
			direction={gradientDirection}
			mode={trueGradientMode}
			{gradientId}
			{gradientMaskId}
		>
			{#each slices as { d }}
				<path class={classNames.pathEle} {d} fill="#ffffff" />
			{/each}
		</LinearGradient>
	{/if}
	{#each slices as { d, color, strokeColor, strokeWidth }}
		<path
			class={classNames.pathEle}
			{d}
			fill={color}
			stroke={strokeColor}
			stroke-width={strokeWidth}
		/>
	{/each}
	{#if hasLabels}
		{#each slices as { imgLabel, labelText, dataLabelText, labelX, labelY, labelColor }}
			{#if imgLabel}
				<ImageLabel
					{imgLabel}
					x={labelX}
					y={labelY}
					{labelColor}
					{subgrouping}
				/>
			{:else if dataLabelText}
				<TextLabel label={dataLabelText} x={labelX} y={labelY} {labelColor} />
			{:else if labelText}
				<TextLabel label={labelText} x={labelX} y={labelY} {labelColor} />
			{/if}
		{/each}
	{/if}
	{#if centerLabelText}
		<TextLabel
			label={centerLabelText}
			x={center[0]}
			y={center[1]}
			labelColor={centerLabelColor}
			fontSize={centerLabelFontSize}
			fontFamily={centerLabelFontFamily}
			fontWeight={centerLabelFontWeight}
		/>
	{/if}
</svg>
