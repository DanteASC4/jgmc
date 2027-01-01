import type {
	RectLike,
	TooltipContext,
	TooltipFormatter,
	TooltipPlacement,
} from "$types";
import { sumArray } from "./utils/general-operations.ts";

export const TooltipDefaults = {
	placement: "top",
	styled: true,
	focusable: true,
	offset: 8,
} as const;

/**
 * Zero-specificity default stylesheet for `.jgmc-tooltip`.
 * Wrapped in `:where(...)` so any user CSS rule overrides it without `!important`.
 */
export const TOOLTIP_BASE_CSS = `:where(.jgmc-tooltip){position:fixed;inset:auto;margin:0;padding:var(--jgmc-tooltip-padding,0.25rem 0.5rem);border:var(--jgmc-tooltip-border,none);border-radius:var(--jgmc-tooltip-radius,0.25rem);background:var(--jgmc-tooltip-bg,#111827);color:var(--jgmc-tooltip-color,#f9fafb);font-size:var(--jgmc-tooltip-font-size,0.8125rem);line-height:1.3;white-space:nowrap;pointer-events:none;box-shadow:var(--jgmc-tooltip-shadow,0 2px 8px rgba(0,0,0,0.2));}`;

/**
 * Maps flat (`number[]`) or stacked (`number[][]`) chart data into a flat list
 * of tooltip contexts matching the DOM order of rendered `.jgmc-rect` / `.jgmc-path` shapes.
 */
export const resolveTooltipEntries = (
	data: number[] | number[][],
	labels?: string[],
): TooltipContext[] => {
	if (data.length === 0) return [];

	if (Array.isArray(data[0])) {
		const stacked = data as number[][];
		const barTotals = stacked.map((bar) => sumArray(bar));
		const grandTotal = sumArray(barTotals);
		const entries: TooltipContext[] = [];
		let flatIndex = 0;

		for (let barIndex = 0; barIndex < stacked.length; barIndex++) {
			const bar = stacked[barIndex];
			const barTotal = barTotals[barIndex];
			const label = labels?.[barIndex];

			for (let segmentIndex = 0; segmentIndex < bar.length; segmentIndex++) {
				entries.push({
					value: bar[segmentIndex],
					index: flatIndex++,
					sum: grandTotal,
					...(label !== undefined ? { label } : {}),
					barIndex,
					segmentIndex,
					barTotal,
				});
			}
		}

		return entries;
	}

	const flat = data as number[];
	const sum = sumArray(flat);
	const entries: TooltipContext[] = new Array(flat.length);

	for (let i = 0; i < flat.length; i++) {
		const label = labels?.[i];
		entries[i] = {
			value: flat[i],
			index: i,
			sum,
			...(label !== undefined ? { label } : {}),
		};
	}

	return entries;
};

/**
 * Formats a tooltip context into plain text using either a custom formatter
 * or the default `"Label: Value"` / `"Value"` format.
 */
export const formatTooltipText = (
	ctx: TooltipContext,
	format?: TooltipFormatter,
): string => {
	if (format) return format(ctx);
	return ctx.label ? `${ctx.label}: ${ctx.value}` : `${ctx.value}`;
};

const rawCoordsForPlacement = (
	targetRect: RectLike,
	tipRect: { width: number; height: number },
	placement: TooltipPlacement,
	offset: number,
): { top: number; left: number } => {
	switch (placement) {
		case "bottom":
			return {
				top: targetRect.bottom + offset,
				left: targetRect.left + (targetRect.width - tipRect.width) / 2,
			};
		case "left":
			return {
				top: targetRect.top + (targetRect.height - tipRect.height) / 2,
				left: targetRect.left - tipRect.width - offset,
			};
		case "right":
			return {
				top: targetRect.top + (targetRect.height - tipRect.height) / 2,
				left: targetRect.right + offset,
			};
		default:
			return {
				top: targetRect.top - tipRect.height - offset,
				left: targetRect.left + (targetRect.width - tipRect.width) / 2,
			};
	}
};

/**
 * Computes viewport coordinates for a fixed tooltip relative to a target element's
 * bounding rect, automatically flipping to the opposite side and clamping within
 * the viewport when `viewport` dimensions are provided.
 */
export const calcTooltipCoords = (
	targetRect: RectLike,
	tipRect: { width: number; height: number },
	placement: TooltipPlacement = TooltipDefaults.placement,
	offset: number = TooltipDefaults.offset,
	viewport?: { width: number; height: number },
): { top: number; left: number; placement: TooltipPlacement } => {
	let resolvedPlacement = placement;
	let coords = rawCoordsForPlacement(targetRect, tipRect, placement, offset);

	if (viewport) {
		const pad = offset;
		if (
			placement === "top" &&
			coords.top < pad &&
			targetRect.bottom + offset + tipRect.height <= viewport.height - pad
		) {
			resolvedPlacement = "bottom";
			coords = rawCoordsForPlacement(targetRect, tipRect, "bottom", offset);
		} else if (
			placement === "bottom" &&
			coords.top + tipRect.height > viewport.height - pad &&
			targetRect.top - offset - tipRect.height >= pad
		) {
			resolvedPlacement = "top";
			coords = rawCoordsForPlacement(targetRect, tipRect, "top", offset);
		} else if (
			placement === "left" &&
			coords.left < pad &&
			targetRect.right + offset + tipRect.width <= viewport.width - pad
		) {
			resolvedPlacement = "right";
			coords = rawCoordsForPlacement(targetRect, tipRect, "right", offset);
		} else if (
			placement === "right" &&
			coords.left + tipRect.width > viewport.width - pad &&
			targetRect.left - offset - tipRect.width >= pad
		) {
			resolvedPlacement = "left";
			coords = rawCoordsForPlacement(targetRect, tipRect, "left", offset);
		}

		const maxLeft = Math.max(pad, viewport.width - tipRect.width - pad);
		const maxTop = Math.max(pad, viewport.height - tipRect.height - pad);
		coords = {
			top: Math.min(Math.max(coords.top, pad), maxTop),
			left: Math.min(Math.max(coords.left, pad), maxLeft),
		};
	}

	return { ...coords, placement: resolvedPlacement };
};
