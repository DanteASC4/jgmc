# DOM Helpers (/docs/vanilla/charts-api/dom)

# `toSvgElement` [#tosvgelement]

All `@jgmc/vanilla` chart functions return SVG strings so they work anywhere (including SSR). If you'd rather have a real `<svg>` DOM element in the browser — e.g. to pass to `appendChild` or [`attachTooltips`](/docs/vanilla/charts-api/tooltips) — `toSvgElement` handles that for you.

```ts
import { barchart, toSvgElement } from '@jgmc/vanilla';

const svgString = barchart({ data: [50, 100, 30] });
const svgEl = toSvgElement(svgString);

document.getElementById('chart')?.appendChild(svgEl);
```

- Needs a browser DOM (`document`) when called, though it's completely safe to import in SSR code.
- Throws an `Error` if called without `document` or if the string doesn't parse to an `<svg>` root element.

## Pairing with `attachTooltips` [#pairing-with-attachtooltips]

```ts
import { attachTooltips, barchart, toSvgElement } from '@jgmc/vanilla';

const config = {
  data: [50, 100, 30],
  labels: ['Q1', 'Q2', 'Q3'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
};

const svgEl = toSvgElement(barchart(config));
document.getElementById('chart')?.appendChild(svgEl);

const cleanup = attachTooltips(svgEl, config);
```