import { expect, test } from "vitest";
import { render } from "vitest-browser-svelte";
import LineChart from "../../../packages/svelte/src/lib/LineChart.svelte";

test("renders solid area fill beneath the line path", async () => {
	const screen = await render(LineChart, {
		data: [10, 80, 45, 120],
		colors: "#00ffff",
		fillColors: "rgba(0, 255, 255, 0.25)",
	});

	const paths = Array.from(screen.baseElement.querySelectorAll("svg > path"));
	expect(paths).toHaveLength(2);
	expect(paths[0].getAttribute("class")).toBe("jgmc-area");
	expect(paths[0].getAttribute("fill")).toBe("rgba(0, 255, 255, 0.25)");
	expect(paths[1].getAttribute("class")).toBe("jgmc-path");
	expect(paths[1].getAttribute("stroke")).toBe("#00ffff");
});

test("renders area gradient with default top-to-bottom direction", async () => {
	const screen = await render(LineChart, {
		data: [10, 80, 45, 120],
		colors: "#00ffff",
		areaGradientColors: ["rgba(0, 255, 255, 0.5):0%", "transparent:100%"],
	});

	const gradient = screen.baseElement.querySelector("linearGradient");
	const area = screen.baseElement.querySelector(".jgmc-area");

	expect(gradient).not.toBeNull();
	expect(gradient?.getAttribute("gradientTransform")).toBe("rotate(90,0.5,0.5)");
	expect(area?.getAttribute("fill")).toBe(`url('#${gradient?.id}')`);
});
