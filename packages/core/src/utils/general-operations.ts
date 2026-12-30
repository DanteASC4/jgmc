import { randomIntegerBetween } from "@std/random";
import { roundToTen } from "../common.ts";

/**
 * Sums an array of numbers and returns the result. Does not mutate the original array.
 *
 * Example:
 * ```
 * const arr = [1, 2, 3];
 * const result = sumArray(arr);
 *
 * console.log(result); // 6
 * console.log(arr); // [1, 2, 3]
 * ```
 * @param arr Array of numbers to sum
 * @returns Sum of the numbers in the array
 */
export const sumArray = (arr: number[]): number =>
	arr.reduce((c, p) => c + p, 0);

/**
 * Sums each sub array of a 2D array and returns an array of the summed values. Does not mutate the original array.
 *
 * Example:
 * ```
 * const arr = [
 *   [1, 2, 3],
 *   [4, 5, 6],
 * ]
 *
 * const result = stackedToSummed(arr);
 * console.log(result); // [6, 15]
 * console.log(arr); // [[1, 2, 3], [4, 5, 6]]
 * ```
 * @param arr 2D array of numbers to have each sub array summed
 * @returns Array of summed numbers
 */
export const stackedToSummed = (arr: number[][]): number[] => {
	return arr.slice().map((a) => sumArray(a));
};

/**
 * Finds the maximum value in an array of numbers and rounds it to the nearest ten for auto maxing purposes. If the max is between 0 and 4, it will return 10 instead to avoid having a max of 0 which would break the chart.
 *
 * Example:
 * ```
 * const data = [12, 25, 7, 3];
 * const result = autoMaxNumerical(data);
 *
 * console.log(result); // 30
 * ```
 *
 * Example with max between 0 and 4:
 * ```
 * const data = [0, 1, 2, 3];
 * const result = autoMaxNumerical(data);
 *
 * console.log(result); // 10
 * ```
 * @param data Array of numbers to find the max of and round to the nearest ten for auto maxing purposes. If the max is between 0 and 4, it will return 10 instead to avoid having a max of 0 which would break the chart.
 * @returns Rounded maximum value
 */
export const autoMaxNumerical = (data: number[]): number => {
	const max = Math.max(...data);
	if (max > 0 && max <= 4) return 10;
	return roundToTen(max);
};

/**
 * Finds the minimum value in an array of numbers and rounds it to the nearest ten.
 *
 * Example:
 * ```
 * const data = [12, 25, 7, 3];
 * const result = autoMinNumerical(data);
 *
 * console.log(result); // 0
 * ```
 * @param data Array of numbers to find the minimum from & round to 10
 * @returns Rounded minimum value
 */
export const autoMinNumerical = (data: number[]): number => {
	return roundToTen(Math.min(...data));
};

/**
 * Finds the maximum value in a 2D array of numbers and rounds it to the nearest ten for auto maxing purposes. If the max is between 0 and 4, it will return 10 instead to avoid having a max of 0 which would break the chart.
 *
 * Example:
 * ```
 * const data = [
 *   [1, 2, 3],
 *   [4, 5, 6],
 * ]
 *
 * const result = autoMaxStacked(data);
 * console.log(result); // 20
 * ```
 *
 * Example with max between 0 and 4:
 * ```
 * const data = [
 *   [0, 1],
 *   [2, 3],
 * ]
 *
 * const result = autoMaxStacked(data);
 * console.log(result); // 10
 * ```
 * @param data 2D array of numbers to find the maximum from & round to 10
 * @returns Rounded maximum value
 */
export const autoMaxStacked = (data: number[][]): number => {
	const summed = stackedToSummed(data.slice());
	return roundToTen(Math.max(...summed));
};

/**
 * Generates a random string of the specified length consisting of uppercase letters, lowercase letters, and numbers. Default length is 8.
 *
 * Example:
 * ```
 * const id = randId(10);
 * console.log(id); // "aB3dE5fG1h" (example output, will be different each time)
 * ```
 * @param len Desired length of the random ID string. Default is 8.
 * @returns Random string of the specified length consisting of uppercase letters, lowercase letters, and numbers.
 */
export const randId = (len = 8): string => {
	const alphabet =
		"abdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
	let id = "";
	for (let i = 0; i < len; i++) {
		id += alphabet[randomIntegerBetween(0, alphabet.length - 1)];
	}

	return id;
};

/**
 * Util for checking if all items in an array are 0.
 * Returns true if all items are 0, false otherwise.
 *
 * @param arr Array of numbers
 * @returns Boolean determined by whether all items are 0
 */
export const isAllZeros = (arr: number[]): boolean => arr.every((n) => n === 0);

/**
 * Util for checking if all items in a nested array of numbers are 0.
 * Returns true if all items are 0, false otherwise.
 *
 * @param arr Array of numbers, potentially nested
 * @returns Boolean determined by whether all items are 0
 */
export const isAllZerosFlattened = (arr: number[][]): boolean =>
	arr.flat(Infinity).every((n) => n === 0);

export const clamp = (v: number, min: number, max: number): number => Math.min(Math.max(v,min),max);