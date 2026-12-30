export const decrementButEnforceMinOf1 = (n: number): number =>
	Math.max(n - 1, 1);
