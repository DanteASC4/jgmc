export const decimalPercentsToStarts = (
	decimalPercents: number[],
): number[] => {
	const result = new Array<number>(decimalPercents.length);
	let prevSum = 0;
	for (let i = 0; i < decimalPercents.length; i++) {
		const p = decimalPercents[i];
		const v = p + prevSum;
		result[i] = v < 0 ? 1 + v : v;
		prevSum += p;
	}
	return result;
};

export const getCoordsForCircularCharts = (
	asDists: number[],
	asDecimalPercentages: number[],
	radius: number,
	quarterTurnAngle: number,
	center: [number, number],
): [number, number, number][] => {
	return asDists.map((d, i) => {
		const angle = d / radius - quarterTurnAngle;
		return [
			center[0] + radius * Math.cos(angle),
			center[1] + radius * Math.sin(angle),
			asDecimalPercentages[(i + 1) % asDecimalPercentages.length] *
				asDists[asDists.length - 1],
		] as [number, number, number];
	});
};
