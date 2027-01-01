# Legend & Tooltips Examples (/docs/vanilla/examples/legend-tooltip-examples)

# Legend & Tooltips [#legend--tooltips]

`@jgmc/vanilla` exports `legend`, `attachTooltips`, and `toSvgElement`. The nice thing is they take the same config options as the charts themselves, so you can share one config object across all of them.

## Basic Legend [#basic-legend]

Pass the same config to both `barchart` and `legend`:

<SideBySide>
```ts
import { barchart, legend } from '@jgmc/vanilla';

const config = {
  data: [50, 100, 30],
  labels: ['Alpha', 'Beta', 'Gamma'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
};

container.innerHTML = barchart(config) + legend(config);
```

<HelperDemo type="barchart" options={{"data":[50,100,30],"labels":["Alpha","Beta","Gamma"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"height":180}} legend />
</SideBySide>

## Values & Circle Swatches [#values--circle-swatches]

Set `showValues` to `true` (`"literal"`), `"percentage"`, or a custom formatter `(value, index, sum) => string`, and use `swatchShape: 'circle'` for pie or donut charts:

<SideBySide>
```ts
import { legend, piechart } from '@jgmc/vanilla';

const config = {
  data: [45, 30, 25],
  labels: ['Desktop', 'Mobile', 'Tablet'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  size: 180,
};

container.innerHTML =
  piechart(config) +
  legend({
    ...config,
    swatchShape: 'circle', // [!code ++]
    showValues: 'percentage', // [!code ++]
  });
```

<HelperDemo type="piechart" options={{"data":[45,30,25],"labels":["Desktop","Mobile","Tablet"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"size":180}} legend={{"swatchShape":"circle","showValues":"percentage"}} />
</SideBySide>

## Line Chart Legend [#line-chart-legend]

For `linechart`, `legend()` picks up `colors` automatically, and `swatchShape: 'line'` + `orientation: 'column'` fits nicely:

<SideBySide>
```ts
import { legend, linechart } from '@jgmc/vanilla';

const config = {
  data: [
    [20, 60, 45, 90],
    [70, 40, 80, 30],
  ],
  labels: ['Revenue', 'Costs'],
  colors: ['#34d399', '#fb7185'],
  height: 160,
};

container.innerHTML =
  linechart(config) +
  legend({
    ...config,
    swatchShape: 'line', // [!code ++]
    orientation: 'column', // [!code ++]
  });
```

<HelperDemo type="linechart" options={{"data":[[20,60,45,90],[70,40,80,30]],"labels":["Revenue","Costs"],"colors":["#34d399","#fb7185"],"height":160}} legend={{"swatchShape":"line","orientation":"column"}} />
</SideBySide>

## Adding Tooltips [#adding-tooltips]

Turn the SVG string into an `<svg>` element with `toSvgElement` (or mount it with `innerHTML` and pass the wrapper element), then call `attachTooltips`. Try hovering, tapping, or tabbing through the bars below:

<SideBySide>
```ts
import { attachTooltips, barchart, toSvgElement } from '@jgmc/vanilla';

const config = {
  data: [50, 100, 30, 80],
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
};

const svgEl = toSvgElement(barchart(config));
container.appendChild(svgEl);

const cleanup = attachTooltips(svgEl, config);
// Call cleanup() when removing the chart
```

<HelperDemo type="barchart" options={{"data":[50,100,30,80],"labels":["Q1","Q2","Q3","Q4"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":180}} tooltip caption="Hover, tap, or Tab-focus any bar." />
</SideBySide>

## Custom Formatting & Placement [#custom-formatting--placement]

Use `format` to change the tooltip text and `placement` (`"top"`, `"bottom"`, `"left"`, `"right"`) to pick which side it prefers:

<SideBySide>
```ts
import { attachTooltips, donutchart, toSvgElement } from '@jgmc/vanilla';

const config = {
  data: [45, 30, 25],
  labels: ['Desktop', 'Mobile', 'Tablet'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  size: 180,
};

const svgEl = toSvgElement(donutchart(config));
container.appendChild(svgEl);

attachTooltips(svgEl, {
  ...config,
  placement: 'bottom', // [!code ++]
  format: ({ label, value, sum }) => // [!code ++]
    `${label}: ${value} (${((value / sum) * 100).toFixed(1)}%)`, // [!code ++]
});
```

<HelperDemo type="donutchart" options={{"data":[45,30,25],"labels":["Desktop","Mobile","Tablet"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"size":180}} tooltip={{"placement":"bottom","formatPreset":"percentage"}} caption="Prefers bottom (flips automatically near viewport edges)." />
</SideBySide>

## Stacked Bar Tooltips [#stacked-bar-tooltips]

With `barchartStacked`, `format(ctx)` also gives you `barIndex`, `segmentIndex`, and `barTotal` for each segment:

<SideBySide>
```ts
import { attachTooltips, barchartStacked, toSvgElement } from '@jgmc/vanilla';

const config = {
  data: [
    [30, 40, 20],
    [50, 25, 35],
    [20, 60, 15],
  ],
  labels: ['Jan', 'Feb', 'Mar'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
};

const svgEl = toSvgElement(barchartStacked(config));
container.appendChild(svgEl);

attachTooltips(svgEl, {
  ...config,
  format: (ctx) =>
    `${ctx.label} · Seg ${ctx.segmentIndex! + 1}: ${ctx.value} / ${ctx.barTotal}`,
});
```

<HelperDemo type="barchartStacked" options={{"data":[[30,40,20],[50,25,35],[20,60,15]],"labels":["Jan","Feb","Mar"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"height":180}} tooltip={{"formatPreset":"stacked"}} caption="Hover any segment to see its value and bar total." />
</SideBySide>

## Custom Styling [#custom-styling]

You can tweak the default styles with CSS variables, add your own `class`, or pass `styled: false` to style everything yourself:

<SideBySide>
```ts tab="TS"
import { attachTooltips, barchart, legend, toSvgElement } from '@jgmc/vanilla';

const config = {
  data: [40, 85, 60, 30],
  labels: ['North', 'South', 'East', 'West'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
};

const svgEl = toSvgElement(barchart(config));
container.appendChild(svgEl);
container.insertAdjacentHTML(
  'beforeend',
  legend({
    ...config,
    styled: false,
    class: 'my-grid-legend',
    showValues: 'literal',
  }),
);

attachTooltips(svgEl, {
  ...config,
  class: 'my-custom-tooltip',
});
```

```css tab="CSS"
.my-grid-legend {
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 0.5rem 1.25rem;
  list-style: none;
  padding: 0.5rem 0.75rem;
  border: 1px solid rgb(255 255 255 / 0.25);
  border-radius: 0.5rem;
}
.my-grid-legend .jgmc-legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.my-grid-legend .jgmc-legend-swatch {
  width: 0.85rem;
  height: 0.85rem;
  border-radius: 2px;
}
.my-grid-legend .jgmc-legend-value {
  color: #93c5fd;
  font-family: monospace;
}
.my-custom-tooltip {
  background: #312e81;
  border: 1px solid #818cf8;
  font-family: monospace;
}
```

<HelperDemo type="barchart" options={{"data":[40,85,60,30],"labels":["North","South","East","West"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":160}} legend={{"styled":false,"className":"docs-demo-unstyled-legend","showValues":"literal"}} tooltip={{"className":"docs-demo-custom-tooltip"}} caption="Unstyled grid legend + custom tooltip class." />
</SideBySide>