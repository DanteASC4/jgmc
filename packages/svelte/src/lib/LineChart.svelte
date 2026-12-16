<script lang="ts">
	import {
		autoMaxNumerical,
		autoMinNumerical,
		autoOffset,
		buildAreaPath,
		calcSmoothControlPoints,
		classNames,
		genCoordsStraight,
		getDataLabelText,
		getOnlyItemOrWrap,
		LineChartDefaults,
		type LineChartOptions,
		mergeClassNames,
		roundUpTo100,
	} from "@jgmc/core";
	import ImageLabel from "./creating/ImageLabel.svelte";
	import LinearGradient from "./creating/LinearGradient.svelte";
	import TextLabel from "./creating/TextLabel.svelte";

	let {
		data,
		id,
		class: className,
		labels,
		labelColors = LineChartDefaults.labelColors,
		dataLabels,
		imageLabels,
		height,
		width,
		vWidth,
		vHeight,
		min = LineChartDefaults.min,
		max,
		lineType = LineChartDefaults.lineType,
		fullWidthLine = LineChartDefaults.fullWidthLine,
		cap = [LineChartDefaults.cap],
		thickness,
		colors = LineChartDefaults.colors,
		fillColors,
		strokeWidths,
		gradientColors,
		gradientMode,
		gradientDirection,
		area = LineChartDefaults.area,
		areaGradientColors,
		areaGradientMode,
		areaGradientDirection,
	}: Omit<LineChartOptions, "strokeColors"> = $props();

	const imageLabelOffset = 25;
	const labelOffset = 15;
	const svgClass = $derived(mergeClassNames(classNames.svgEle, className));

	const linesData = $derived(
		data.every((item) => typeof item === "number")
			? [data as number[]]
			: (data as number[][]),
	);
	const normColors = $derived(typeof colors === "string" ? [colors] : colors);
	const normThickness = $derived(
		typeof thickness === "number" ? [thickness] : thickness,
	);
	const normLineType = $derived(
		typeof lineType === "string" ? [lineType] : lineType,
	);
	const normCap = $derived(typeof cap === "string" ? [cap] : cap);

	const asNumerical = $derived(linesData.flat());
	const resolvedMin = $derived(
		min || (asNumerical.some((v) => v < 0) ? autoMinNumerical(asNumerical) : 0),
	);
	const resolvedMax = $derived(max || autoMaxNumerical(asNumerical));
	const resolvedHeight = $derived(
		(height || resolvedMax + 10) + (resolvedMin < 0 ? resolvedMin * -1 : 0),
	);
	const resolvedWidth = $derived(
		width ||
			roundUpTo100(
				resolvedMax > resolvedHeight ? resolvedMax : resolvedHeight,
			) + 100,
	);
	const viewWidth = $derived(vWidth || resolvedWidth);
	const viewHeight = $derived(vHeight || resolvedHeight);

	const isGradient = $derived(!!gradientColors && gradientColors.length > 0);
	const gradientInitId = $props.id();
	const gradientId = $derived(`${gradientInitId}-gradient`);
	const trueGradientMode: LineChartOptions["gradientMode"] = $derived(
		gradientMode ?? "individual",
	);
	const gradientMaskId = $derived(`${gradientInitId}-mask`);

	const isAreaGradient = $derived(
		!!areaGradientColors && areaGradientColors.length > 0,
	);
	const hasArea = $derived(Boolean(area || fillColors || isAreaGradient));
	const areaGradientId = $derived(`${gradientInitId}-area-gradient`);
	const trueAreaGradientMode: NonNullable<
		LineChartOptions["areaGradientMode"]
	> = $derived(areaGradientMode ?? LineChartDefaults.areaGradientMode);
	const trueAreaGradientDirection = $derived(
		areaGradientDirection ?? LineChartDefaults.areaGradientDirection,
	);
	const areaGradientMaskId = $derived(`${gradientInitId}-area-mask`);

	const hasNormalLabels = $derived(Array.isArray(labels) && labels.length > 0);
	const hasImageLabels = $derived(
		Array.isArray(imageLabels) && imageLabels.length > 0,
	);
	const hasLabels = $derived(hasNormalLabels || !!dataLabels || hasImageLabels);

	const subgrouping = $derived(
		imageLabels?.some((item) => item.topText || item.bottomText) ?? false,
	);
	const sum = $derived(
		dataLabels === "percentage" || typeof dataLabels === "function"
			? asNumerical.reduce((a, b) => a + b, 0)
			: 0,
	);

	const lines = $derived.by(() => {
		const calcs = [];

		for (let i = 0; i < linesData.length; i++) {
			const lineData = linesData[i];
			if (lineData.length === 0) continue;

			const thick = normThickness
				? getOnlyItemOrWrap(normThickness, i)
				: strokeWidths
					? getOnlyItemOrWrap(strokeWidths, i)
					: 3;
			const dataPointsAmt = lineData.length;
			const offset = autoOffset(
				resolvedWidth,
				dataPointsAmt - (fullWidthLine ? 1 : 0),
			);

			let lineColor = getOnlyItemOrWrap(normColors, i);
			if (isGradient) {
				lineColor =
					trueGradientMode === "continuous"
						? "transparent"
						: `url('#${gradientId}')`;
			}

			const lineCap = getOnlyItemOrWrap(normCap, i);
			const lineTypeForLine = getOnlyItemOrWrap(normLineType, i);
			const labelColor = getOnlyItemOrWrap(labelColors, i);
			const coords = genCoordsStraight(
				lineData,
				offset,
				viewHeight,
				resolvedMin,
			);

			let d = "";
			let strokeLinejoin: "round" | undefined = undefined;

			if (lineTypeForLine === "straight") {
				d += `M 0, ${coords[0][1]} L`;
				for (let j = 0; j < coords.length; j++) {
					d += ` ${coords[j][0]}, ${coords[j][1]}`;
				}
			} else {
				d += `M ${coords[0][0]},${coords[0][1]} `;
				for (let j = 0; j < coords.length - 1; j++) {
					const fromC = coords[j];
					const toC = coords[j + 1];
					const controls = calcSmoothControlPoints(fromC, toC);

					if (j === 0) {
						d += `C ${controls[0]},${controls[1]} ${controls[2]},${controls[3]} ${toC[0]},${toC[1]} `;
					} else {
						d += ` ${controls[0]},${controls[1]} ${controls[2]},${controls[3]} ${toC[0]},${toC[1]} `;
					}
				}
				strokeLinejoin = "round";
			}

			let areaD = "";
			let areaFill = "none";
			if (hasArea) {
				areaD = buildAreaPath(d, coords, viewHeight);
				if (isAreaGradient) {
					areaFill =
						trueAreaGradientMode === "continuous"
							? "transparent"
							: `url('#${areaGradientId}')`;
				} else if (fillColors) {
					areaFill = getOnlyItemOrWrap(fillColors, i);
				} else {
					areaFill =
						isGradient && trueGradientMode !== "continuous"
							? lineColor
							: getOnlyItemOrWrap(normColors, i);
				}
			}

			let imgLabel = undefined;
			let imgLabelX = 0;
			let imgLabelY = 0;
			let labelText = undefined;
			let labelX = 0;
			let labelY = 0;
			let dataLabelText = undefined;
			let dataLabelX = 0;
			let dataLabelY = 0;

			// Only the last point gets labels
			if (hasLabels) {
				const lastCoord = coords[coords.length - 1];

				if (imageLabels?.[i]) {
					imgLabel = imageLabels[i];
					const halfHeight = (imgLabel.height ?? 50) / 2;
					const topPad = Math.max(halfHeight, imgLabel.topText ? 28 : 0);
					const bottomPad = Math.max(halfHeight, imgLabel.bottomText ? 28 : 0);
					const posY = Math.max(
						topPad,
						Math.min(viewHeight - bottomPad, lastCoord[1]),
					);

					imgLabelX = lastCoord[0] + imageLabelOffset + (subgrouping ? 20 : 0);
					imgLabelY = posY;
				} else if (labels?.[i]) {
					labelText = labels[i];
					labelX = lastCoord[0] + labelOffset;
					labelY = lastCoord[1] - labelOffset;
				}

				if (dataLabels) {
					const lastVal = lineData[lineData.length - 1];
					dataLabelText = getDataLabelText(dataLabels, lastVal, sum, i);
					dataLabelX = lastCoord[0] + labelOffset;
					dataLabelY = lastCoord[1] - labelOffset;
				}
			}

			calcs.push({
				d,
				areaD,
				areaFill,
				lineColor,
				thick,
				lineCap,
				strokeLinejoin,
				labelColor,
				imgLabel,
				imgLabelX,
				imgLabelY,
				labelText,
				labelX,
				labelY,
				dataLabelText,
				dataLabelX,
				dataLabelY,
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
	width={resolvedWidth}
	height={resolvedHeight}
	viewBox={`0 0 ${viewWidth} ${viewHeight}`}
>
	<title>Line Chart</title>
	{#if isAreaGradient && areaGradientColors}
		<LinearGradient
			gradientColors={areaGradientColors}
			direction={trueAreaGradientDirection}
			mode={trueAreaGradientMode}
			gradientId={areaGradientId}
			gradientMaskId={areaGradientMaskId}
		>
			{#each lines as { areaD }}
				<path
					class={classNames.areaEle}
					d={areaD}
					fill="#ffffff"
					stroke="none"
				/>
			{/each}
		</LinearGradient>
	{/if}
	{#if hasArea}
		{#each lines as { areaD, areaFill }}
			<path
				class={classNames.areaEle}
				d={areaD}
				fill={areaFill}
				stroke="none"
			/>
		{/each}
	{/if}
	{#if isGradient && gradientColors}
		<LinearGradient
			{gradientColors}
			direction={gradientDirection}
			mode={trueGradientMode}
			{gradientId}
			{gradientMaskId}
		>
			{#each lines as { d, thick, lineCap, strokeLinejoin }}
				<path
					class={classNames.pathEle}
					{d}
					fill="none"
					stroke="#ffffff"
					stroke-width={thick}
					stroke-linecap={lineCap}
					stroke-linejoin={strokeLinejoin}
				/>
			{/each}
		</LinearGradient>
	{/if}
	{#each lines as { d, lineColor, thick, lineCap, strokeLinejoin }}
		<path
			class={classNames.pathEle}
			{d}
			fill="none"
			stroke={lineColor}
			stroke-width={thick}
			stroke-linecap={lineCap}
			stroke-linejoin={strokeLinejoin}
		/>
	{/each}
	{#if hasLabels}
		{#each lines as { imgLabel, imgLabelX, imgLabelY, labelText, labelX, labelY, labelColor }}
			{#if imgLabel}
				<ImageLabel
					{imgLabel}
					x={imgLabelX}
					y={imgLabelY}
					{labelColor}
					{subgrouping}
				/>
			{:else if labelText}
				<TextLabel label={labelText} x={labelX} y={labelY} {labelColor} />
			{/if}
		{/each}
		{#if dataLabels}
			{#each lines as { dataLabelText, dataLabelX, dataLabelY, labelColor }}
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
