<script lang="ts">
	import {
		autoMaxNumerical,
		BarChartStackedDefaults,
		type BarChartStackedOptions,
		calcAutoGap,
		calcBarCoords,
		calcBarDims,
		calcBarLabelCoords,
		calcDataLabelCoords,
		calcEvenWidth,
		calcImageLabelOffset,
		calcTrueVDims,
		classNames,
		getDataLabelText,
		getOnlyItemOrWrap,
		mergeClassNames,
		stackedToSummed,
		sumArray,
	} from "@jgmc/core";
	import ImageLabel from "./creating/ImageLabel.svelte";
	import LinearGradient from "./creating/LinearGradient.svelte";
	import TextLabel from "./creating/TextLabel.svelte";

	let {
		data,
		id,
		class: className,
		labels = [],
		labelColors = BarChartStackedDefaults.labelColors,
		dataLabels,
		imageLabels,
		height = BarChartStackedDefaults.height,
		width = BarChartStackedDefaults.width,
		vWidth,
		vHeight,
		gap,
		max,
		placement = BarChartStackedDefaults.placement,
		barWidth,
		fillColors,
		strokeColors,
		strokeWidths,
		gradientColors,
		gradientMode,
		gradientDirection,
	}: BarChartStackedOptions = $props();

	const hasNormalLabels = $derived(Array.isArray(labels) && labels.length > 0);
	const svgClass = $derived(mergeClassNames(classNames.svgEle, className));
	const hasImageLabels = $derived(
		Array.isArray(imageLabels) && imageLabels.length > 0,
	);
	const hasLabels = $derived(hasNormalLabels || !!dataLabels || hasImageLabels);

	const dataPointsAmt = $derived(
		hasLabels
			? Math.max(
					data.length,
					labels ? labels.length : imageLabels ? imageLabels.length : 0,
				)
			: data.length,
	);

	const paddedData = $derived.by(() => {
		const trueData = [...data];
		if (trueData.length < dataPointsAmt) {
			const diff = dataPointsAmt - trueData.length;
			for (let i = 0; i < diff; i++) {
				trueData.push([]);
			}
		}
		return trueData;
	});

	const paddedLabels = $derived.by(() => {
		const trueLabels = hasNormalLabels ? [...labels] : [];
		if (hasNormalLabels && trueLabels.length < dataPointsAmt) {
			const diff = dataPointsAmt - trueLabels.length;
			for (let i = 0; i < diff; i++) {
				trueLabels.push("");
			}
		}
		return trueLabels;
	});

	const asNumerical = $derived(stackedToSummed(paddedData));
	const largest = $derived(autoMaxNumerical(asNumerical));
	const viewWidth = $derived(vWidth ?? width);
	const viewHeight = $derived(vHeight ?? height);
	const topOrBot = $derived(placement === "top" || placement === "bottom");
	const exceedsWidth = $derived(asNumerical.some((v) => v > viewWidth));
	const exceedsHeight = $derived(asNumerical.some((v) => v > viewHeight));

	const evenWidth = $derived(
		calcEvenWidth(topOrBot, width, height, dataPointsAmt),
	);
	const resolvedBarWidth = $derived(barWidth ?? evenWidth);
	const trueGap = $derived(
		calcAutoGap(topOrBot, width, height, dataPointsAmt, gap),
	);

	const [trueVWidth, trueVHeight] = $derived(
		calcTrueVDims(
			topOrBot,
			viewWidth,
			viewHeight,
			exceedsWidth,
			exceedsHeight,
			largest,
			max,
		),
	);

	const isGradient = $derived(!!gradientColors && gradientColors.length > 0);
	const gradientInitId = $props.id();
	const gradientId = $derived(`${gradientInitId}-gradient`);
	const trueGradientMode: BarChartStackedOptions["gradientMode"] = $derived(
		gradientMode ?? "individual",
	);
	const gradientMaskId = $derived(`${gradientInitId}-mask`);

	const subgrouping = $derived(
		imageLabels?.some((item) => item.topText || item.bottomText) ?? false,
	);
	const sum = $derived(sumArray(asNumerical));

	const chartData = $derived.by(() => {
		const segments = [];
		const bars = [];

		for (let i = 0; i < dataPointsAmt; i++) {
			const datap = paddedData[i];
			const datapNum = asNumerical[i];

			let color: string | string[] = BarChartStackedDefaults.fillColors;
			if (isGradient) {
				color =
					trueGradientMode === "continuous"
						? "transparent"
						: `url('#${gradientId}')`;
			} else if (fillColors && fillColors.length > 0) {
				color = getOnlyItemOrWrap(fillColors, i);
			}

			const labelColor = getOnlyItemOrWrap(labelColors, i);
			const strokeColor = strokeColors
				? getOnlyItemOrWrap(strokeColors, i)
				: undefined;
			const strokeWidth = strokeWidths
				? getOnlyItemOrWrap(strokeWidths, i)
				: undefined;

			const [trueBarHeight, trueBarWidth] = calcBarDims(
				placement,
				datapNum,
				evenWidth,
				resolvedBarWidth,
			);
			const [barX, barY] = calcBarCoords(
				i,
				placement,
				trueGap,
				trueVWidth,
				trueVHeight,
				evenWidth,
				resolvedBarWidth,
				trueBarWidth,
				trueBarHeight,
			);

			let offset = 0;
			for (let si = 0; si < datap.length; si++) {
				const subDatap = datap[si];
				const segColor =
					typeof color === "string" ? color : color[si % color.length];

				if (topOrBot) {
					segments.push({
						x: barX,
						y: barY + offset,
						width: trueBarWidth,
						height: subDatap,
						color: segColor,
						strokeColor,
						strokeWidth,
					});
				} else {
					segments.push({
						x: barX + offset,
						y: barY,
						width: subDatap,
						height: trueBarHeight,
						color: segColor,
						strokeColor,
						strokeWidth,
					});
				}
				offset += subDatap;
			}

			const [labelX, labelY] = calcBarLabelCoords(
				placement,
				barX,
				barY,
				trueBarWidth,
				trueBarHeight,
			);
			const [xOffset, yOffset] = calcImageLabelOffset(placement);
			const [dataLabelX, dataLabelY] = calcDataLabelCoords(
				placement,
				barX,
				barY,
				trueBarWidth,
				trueBarHeight,
			);

			bars.push({
				index: i,
				labelColor,
				imgLabel: imageLabels?.[i],
				label: hasNormalLabels ? paddedLabels[i] : undefined,
				labelX,
				labelY,
				imgLabelX: labelX + xOffset,
				imgLabelY: labelY + yOffset,
				dataLabelText: dataLabels
					? getDataLabelText(dataLabels, datapNum, sum, i)
					: undefined,
				dataLabelX,
				dataLabelY,
			});
		}

		return { segments, bars };
	});
</script>

<svg
	xmlns:xlink="http://www.w3.org/1999/xlink"
	xmlns="http://www.w3.org/2000/svg"
	id={id || undefined}
	class={svgClass}
	{width}
	{height}
	viewBox={`0 0 ${trueVWidth} ${trueVHeight}`}
>
	<title>Stacked Bar Chart</title>
	{#if isGradient && gradientColors}
		<LinearGradient
			{gradientColors}
			direction={gradientDirection}
			mode={trueGradientMode}
			{gradientId}
			{gradientMaskId}
		>
			{#each chartData.segments as { x, y, width, height, strokeColor, strokeWidth }}
				<rect
					class={classNames.rectEle}
					{x}
					{y}
					{width}
					{height}
					fill="#ffffff"
					stroke={strokeColor}
					stroke-width={strokeWidth}
				/>
			{/each}
		</LinearGradient>
	{/if}
	{#each chartData.segments as { x, y, width, height, color, strokeColor, strokeWidth }}
		<rect
			class={classNames.rectEle}
			{x}
			{y}
			{width}
			{height}
			fill={color}
			stroke={strokeColor}
			stroke-width={strokeWidth}
		/>
	{/each}
	{#if hasLabels}
		{#each chartData.bars as { imgLabel, label, labelX, labelY, imgLabelX, imgLabelY, labelColor }}
			{#if imgLabel}
				<ImageLabel
					{imgLabel}
					x={imgLabelX}
					y={imgLabelY}
					{labelColor}
					{subgrouping}
				/>
			{:else if label}
				<TextLabel {label} x={labelX} y={labelY} {labelColor} />
			{/if}
		{/each}
		{#if dataLabels}
			{#each chartData.bars as { dataLabelText, dataLabelX, dataLabelY, labelColor }}
				{#if dataLabelText}
					<TextLabel
						label={dataLabelText}
						x={dataLabelX}
						y={dataLabelY}
						{labelColor}
					/>
				{/if}
			{/each}
		{/if}
	{/if}
</svg>
