import { randomIntegerBetween } from "@std/random";

const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Returns an array of 2-5 positive numbers with each valuing anywhere from 10-300.
 * Optional params override both the length range and value range.
 */
export const randomDataArray = (aMin = 2, aMax = 5, vMin = 10, vMax = 300) => {
	const dataPoints = randomIntegerBetween(aMin, aMax);
	const dataArray: number[] = [];

	for (let i = 0; i < dataPoints; i++) {
		dataArray.push(randomIntegerBetween(vMin, vMax));
	}

	return dataArray;
};

/**
 * Returns an array of random numeric arrays (for stacked bar charts or multi-series line charts).
 */
export const randomStackedDataArray = (
	amount?: number,
	aMin?: number,
	aMax?: number,
	vMin?: number,
	vMax?: number,
) => {
	const data: number[][] = [];
	let dataPoints = 0;
	const amt = amount ?? randomIntegerBetween(2, 5);

	for (let i = 0; i < amt; i++) {
		const dataArr = randomDataArray(aMin, aMax, vMin, vMax);
		dataPoints += dataArr.length;
		data.push(dataArr);
	}

	return { dataArray: data, totalDatapoints: dataPoints };
};

/**
 * Returns `seriesCount` equal-length random numeric series (for multi-line charts).
 */
export const randomMultiSeriesData = (
	seriesCount = 3,
	pointsMin = 2,
	pointsMax = 5,
	vMin = 10,
	vMax = 300,
) => {
	const points = randomIntegerBetween(pointsMin, pointsMax);
	const series: number[][] = [];

	for (let s = 0; s < seriesCount; s++) {
		series.push(randomDataArray(points, points, vMin, vMax));
	}

	return series;
};

export const randShortString = () => {
	let str = "";
	const len = randomIntegerBetween(1, 5);
	for (let i = 0; i < len; i++) {
		str += alphabet[randomIntegerBetween(0, alphabet.length - 1)];
	}
	return str;
};

/**
 * Formats a millisecond duration into ms, µs, or ns.
 */
export function formatTime(ms: number): string {
	if (ms >= 1) {
		return `${ms.toFixed(2)}ms`;
	}

	const microseconds = ms * 1000;
	if (microseconds >= 1) {
		return `${microseconds.toFixed(2)}µs`;
	}

	const nanoseconds = microseconds * 1000;
	return `${nanoseconds.toFixed(2)}ns`;
}
