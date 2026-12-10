<script lang="ts">
	import {
		autoMaxNumerical,
		BarChartStackedDefaults,
		calcEvenWidth,
		stackedToSummed,
		type BarChartStackedOptions,
	} from "@jgmc/core";

	let {
		data,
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
	const hasImageLabels = $derived(
		Array.isArray(imageLabels) && imageLabels.length > 0,
	);
	const hasLabels = $derived(hasNormalLabels || !!dataLabels || hasImageLabels);
	const asNumerical = $derived(stackedToSummed(data));
	const largest = $derived(autoMaxNumerical(asNumerical));
	const viewWidth = $derived(vWidth ?? width);
	const viewHeight = $derived(vHeight ?? height);
	const topOrBot = $derived(placement === "top" || placement === "bottom");
	const exceedsWidth = $derived(asNumerical.some((v) => v > viewWidth));
	const exceedsHeight = $derived(asNumerical.some((v) => v > viewHeight));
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
	const evenWidth = $derived(calcEvenWidth(topOrBot, width, height, dataPointsAmt));
</script>
