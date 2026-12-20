import type { AsciiBarChartOptions } from "$types";

export const asciiCalcBarDims = (
	placement: AsciiBarChartOptions["placement"],
	dataPoint: number,
	barWidth: number,
) => {
	let trueBarHeight = dataPoint;
	let trueBarWidth = barWidth;

	if (placement === "left") {
		const tempS = trueBarWidth;
		trueBarWidth = trueBarHeight;
		trueBarHeight = tempS;
	} else if (placement === "top") {
		// Nothing
	} else if (placement === "right") {
		// Width -> height
		// Datapoint -> width
		// x = containerWidth - dataPoint
		// y = x
		const tempS = trueBarWidth;
		trueBarWidth = trueBarHeight;
		trueBarHeight = tempS;
	} else if (placement === "bottom") {
		// Nothing
	}

	return [trueBarHeight, trueBarWidth];
};
