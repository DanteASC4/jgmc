import {
	calcTooltipCoords,
	classNames,
	formatTooltipText,
	mergeClassNames,
	resolveTooltipEntries,
	TOOLTIP_BASE_CSS,
	type TooltipContext,
	TooltipDefaults,
	type TooltipFormatter,
} from "@jgmc/core";
import { type RefCallback, useEffect, useRef, useState } from "react";
import type { ReactTooltipOptions } from "$types";

const STYLE_SELECTOR = 'style[data-jgmc-tooltip="true"]';

const ensureTooltipStyles = (): void => {
	if (document.querySelector(STYLE_SELECTOR)) return;
	const style = document.createElement("style");
	style.setAttribute("data-jgmc-tooltip", "true");
	style.textContent = TOOLTIP_BASE_CSS;
	(document.head ?? document.documentElement).appendChild(style);
};

const resolveSvgRoot = (target: Element): SVGSVGElement | null => {
	if (target.tagName.toLowerCase() === "svg") {
		return target as SVGSVGElement;
	}
	return target.querySelector("svg");
};

const showTooltipEl = (el: HTMLDivElement): void => {
	const popoverEl = el as HTMLDivElement & { showPopover?: () => void };
	if (typeof popoverEl.showPopover === "function") {
		popoverEl.showPopover();
	} else {
		el.hidden = false;
	}
};

const hideTooltipEl = (el: HTMLDivElement): void => {
	const popoverEl = el as HTMLDivElement & { hidePopover?: () => void };
	if (typeof popoverEl.hidePopover === "function") {
		try {
			popoverEl.hidePopover();
		} catch {
			// Ignore if popover is already closed.
		}
	} else {
		el.hidden = true;
	}
};

const attachTooltipDom = (
	target: Element,
	options: ReactTooltipOptions,
	getFormat: () => TooltipFormatter | undefined,
): (() => void) => {
	if (typeof document === "undefined") return () => {};

	const svg = resolveSvgRoot(target);
	if (!svg) return () => {};

	const {
		data,
		labels,
		placement = TooltipDefaults.placement,
		styled = TooltipDefaults.styled,
		className,
		id,
		focusable = TooltipDefaults.focusable,
		container = document.body,
	} = options;

	const entries = resolveTooltipEntries(data, labels);
	if (entries.length === 0) return () => {};

	if (styled) {
		ensureTooltipStyles();
	}

	const shapes = Array.from(
		svg.querySelectorAll(`.${classNames.rectEle}, .${classNames.pathEle}`),
	).filter(
		(el) => !el.closest("mask") && !el.classList.contains(classNames.areaEle),
	);

	const labelEls = Array.from(
		svg.querySelectorAll(
			`.${classNames.labelTextEle}, .${classNames.imageLabelGroupEle}, .${classNames.imageLabelEle}, .${classNames.centerLabelEle}`,
		),
	) as (Element & ElementCSSInlineStyle)[];
	const prevPointerEvents: [Element & ElementCSSInlineStyle, string][] = [];
	for (let i = 0; i < labelEls.length; i++) {
		const labelEl = labelEls[i];
		prevPointerEvents.push([labelEl, labelEl.style.pointerEvents]);
		labelEl.style.pointerEvents = "none";
	}

	const shapeMap = new WeakMap<Element, TooltipContext>();
	const addedTabIndex: Element[] = [];
	const count = Math.min(shapes.length, entries.length);

	for (let i = 0; i < count; i++) {
		const shape = shapes[i];
		shapeMap.set(shape, entries[i]);
		if (focusable && !shape.hasAttribute("tabindex")) {
			shape.setAttribute("tabindex", "0");
			addedTabIndex.push(shape);
		}
	}

	const tooltip = document.createElement("div");
	tooltip.setAttribute("popover", "manual");
	tooltip.setAttribute("role", "tooltip");
	tooltip.setAttribute("data-placement", placement);
	tooltip.className = mergeClassNames(classNames.tooltipEle, className);
	if (id) tooltip.id = id;
	if (
		typeof (tooltip as HTMLDivElement & { showPopover?: () => void })
			.showPopover !== "function"
	) {
		tooltip.hidden = true;
	}

	container.appendChild(tooltip);

	let activeEl: Element | null = null;

	const deactivate = () => {
		activeEl = null;
		hideTooltipEl(tooltip);
	};

	const activate = (el: Element) => {
		const ctx = shapeMap.get(el);
		if (!ctx) return;

		activeEl = el;
		tooltip.textContent = formatTooltipText(ctx, getFormat());
		showTooltipEl(tooltip);

		const targetRect = activeEl.getBoundingClientRect();
		const tipRect = tooltip.getBoundingClientRect();
		const {
			top,
			left,
			placement: resolvedPlacement,
		} = calcTooltipCoords(
			targetRect,
			tipRect,
			placement,
			TooltipDefaults.offset,
			typeof window !== "undefined"
				? { width: window.innerWidth, height: window.innerHeight }
				: undefined,
		);
		tooltip.setAttribute("data-placement", resolvedPlacement);
		tooltip.style.top = `${top}px`;
		tooltip.style.left = `${left}px`;
	};

	const onPointerOver = (event: Event) => {
		const pointerEvent = event as PointerEvent;
		if (pointerEvent.pointerType === "touch") return;
		const eventTarget = event.target as Element | null;
		if (eventTarget && shapeMap.has(eventTarget)) {
			activate(eventTarget);
		}
	};

	const onPointerOut = (event: Event) => {
		const pointerEvent = event as PointerEvent;
		if (pointerEvent.pointerType === "touch" || !activeEl) return;
		if (
			pointerEvent.target === activeEl &&
			pointerEvent.relatedTarget !== activeEl
		) {
			deactivate();
		}
	};

	const onPointerDown = (event: Event) => {
		const pointerEvent = event as PointerEvent;
		if (pointerEvent.pointerType !== "touch") return;
		const eventTarget = event.target as Element | null;
		if (eventTarget && shapeMap.has(eventTarget)) {
			if (activeEl === eventTarget) {
				deactivate();
			} else {
				activate(eventTarget);
			}
		}
	};

	const onDocPointerDown = (event: Event) => {
		if (!activeEl) return;
		const eventTarget = event.target as Element | null;
		if (!eventTarget || !shapeMap.has(eventTarget)) {
			deactivate();
		}
	};

	const onFocusIn = (event: Event) => {
		const eventTarget = event.target as Element | null;
		if (eventTarget && shapeMap.has(eventTarget)) {
			activate(eventTarget);
		}
	};

	const onFocusOut = (event: Event) => {
		const focusEvent = event as FocusEvent;
		if (!activeEl) return;
		if (
			focusEvent.target === activeEl &&
			focusEvent.relatedTarget !== activeEl
		) {
			deactivate();
		}
	};

	svg.addEventListener("pointerover", onPointerOver);
	svg.addEventListener("pointerout", onPointerOut);
	svg.addEventListener("pointerdown", onPointerDown);
	svg.addEventListener("focusin", onFocusIn);
	svg.addEventListener("focusout", onFocusOut);
	document.addEventListener?.("pointerdown", onDocPointerDown);

	return () => {
		deactivate();
		svg.removeEventListener("pointerover", onPointerOver);
		svg.removeEventListener("pointerout", onPointerOut);
		svg.removeEventListener("pointerdown", onPointerDown);
		svg.removeEventListener("focusin", onFocusIn);
		svg.removeEventListener("focusout", onFocusOut);
		document.removeEventListener?.("pointerdown", onDocPointerDown);
		for (let i = 0; i < addedTabIndex.length; i++) {
			addedTabIndex[i].removeAttribute("tabindex");
		}
		for (let i = 0; i < prevPointerEvents.length; i++) {
			prevPointerEvents[i][0].style.pointerEvents = prevPointerEvents[i][1];
		}
		tooltip.remove();
	};
};

/**
 * React hook returning a callback ref that attaches delegated Popover tooltips
 * (with automatic viewport flipping and clamping) to a chart wrapper element or `<svg>`.
 *
 * SSR-safe: does nothing during server rendering and cleans up on unmount or option changes.
 */
export function useTooltips<T extends Element = HTMLDivElement>(
	options: ReactTooltipOptions,
): RefCallback<T> {
	const [node, setNode] = useState<T | null>(null);
	const formatRef = useRef(options.format);
	formatRef.current = options.format;

	const {
		data,
		labels,
		placement,
		styled,
		className,
		id,
		focusable,
		container,
	} = options;

	useEffect(() => {
		if (!node) return;
		return attachTooltipDom(
			node,
			{ data, labels, placement, styled, className, id, focusable, container },
			() => formatRef.current,
		);
	}, [
		node,
		data,
		labels,
		placement,
		styled,
		className,
		id,
		focusable,
		container,
	]);

	return setNode;
}
