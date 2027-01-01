import { assertEquals, assertThrows } from "@std/assert";
import { barchart } from "../src/barchart.ts";
import { toSvgElement } from "../src/dom.ts";

const withMockDocument = (mockDoc: Partial<Document>, fn: () => void): void => {
	const original = Object.getOwnPropertyDescriptor(globalThis, "document");
	Object.defineProperty(globalThis, "document", {
		value: mockDoc,
		configurable: true,
		writable: true,
	});
	try {
		fn();
	} finally {
		if (original) {
			Object.defineProperty(globalThis, "document", original);
		} else {
			delete (globalThis as { document?: Document }).document;
		}
	}
};

Deno.test("toSvgElement throws in non-DOM environments", () => {
	assertThrows(
		() => toSvgElement(barchart({ data: [10, 20, 30] })),
		Error,
		"requires a browser DOM environment",
	);
});

Deno.test("toSvgElement parses trimmed SVG string via template element", () => {
	const svgMarkup = barchart({ data: [10, 20, 30] });
	let assignedHtml = "";
	const fakeSvg = { tagName: "svg" } as unknown as SVGSVGElement;

	const mockDoc = {
		createElement(tag: string) {
			assertEquals(tag, "template");
			return {
				set innerHTML(val: string) {
					assignedHtml = val;
				},
				content: {
					firstElementChild: fakeSvg,
				},
			} as unknown as HTMLTemplateElement;
		},
	};

	withMockDocument(mockDoc, () => {
		const el = toSvgElement(`  ${svgMarkup}  `);
		assertEquals(el, fakeSvg);
		assertEquals(assignedHtml, svgMarkup);
	});
});

Deno.test("toSvgElement throws when root element is missing or not svg", () => {
	const makeMockDoc = (firstElementChild: Element | null) => ({
		createElement() {
			return {
				innerHTML: "",
				content: { firstElementChild },
			} as unknown as HTMLTemplateElement;
		},
	});

	withMockDocument(makeMockDoc(null), () => {
		assertThrows(() => toSvgElement(""), Error, "expected an SVG root element");
	});

	withMockDocument(
		makeMockDoc({ tagName: "DIV" } as unknown as Element),
		() => {
			assertThrows(
				() => toSvgElement("<div>not svg</div>"),
				Error,
				"expected an SVG root element",
			);
		},
	);
});
