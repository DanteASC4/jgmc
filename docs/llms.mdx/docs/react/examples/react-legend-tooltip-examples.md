# Legend & Tooltips Examples (/docs/react/examples/react-legend-tooltip-examples)

# `<Legend />` & `useTooltips` [#legend---usetooltips]

You can share one config object across your React chart, `<Legend />`, and `useTooltips()`.

## Chart + Legend + Tooltips [#chart--legend--tooltips]

Spread the same props into `<BarChart />` and `<Legend />`, and put the ref from `useTooltips(config)` on a wrapper element:

<SideBySide>
```tsx
import { BarChart, Legend, useTooltips } from '@jgmc/react';

const config = {
  data: [50, 100, 30, 80],
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
};

export function SalesChart() {
  const tooltipRef = useTooltips(config);

  return (
    <div ref={tooltipRef}>
      <BarChart {...config} height={180} />
      <Legend {...config} showValues="literal" />
    </div>
  );
}
```

<HelperDemo type="barchart" options={{"data":[50,100,30,80],"labels":["Q1","Q2","Q3","Q4"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":180}} legend={{"showValues":"literal"}} tooltip caption="Hover, tap, or Tab-focus any bar." />
</SideBySide>

## Pie Chart with Percentage Legend & Custom Tooltip [#pie-chart-with-percentage-legend--custom-tooltip]

Use `swatchShape="circle"` and `showValues="percentage"` on `<Legend />`, and pass a `format` callback to `useTooltips`:

<SideBySide>
```tsx
import { Legend, PieChart, useTooltips } from '@jgmc/react';

const config = {
  data: [45, 30, 25],
  labels: ['Desktop', 'Mobile', 'Tablet'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  size: 180,
};

export function DeviceBreakdown() {
  const tooltipRef = useTooltips({
    ...config,
    placement: 'bottom',
    format: ({ label, value, sum }) =>
      `${label}: ${value} (${((value / sum) * 100).toFixed(1)}%)`,
  });

  return (
    <div ref={tooltipRef}>
      <PieChart {...config} />
      <Legend
        {...config}
        swatchShape="circle"
        showValues="percentage"
      />
    </div>
  );
}
```

<HelperDemo type="piechart" options={{"data":[45,30,25],"labels":["Desktop","Mobile","Tablet"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"size":180}} legend={{"swatchShape":"circle","showValues":"percentage"}} tooltip={{"placement":"bottom","formatPreset":"percentage"}} caption="Hover any slice to see formatted percentage tooltips." />
</SideBySide>

## Line Chart with Line Swatches [#line-chart-with-line-swatches]

`<Legend />` picks up `colors` from line chart configs automatically, and `swatchShape="line"` + `orientation="column"` fits nicely:

<SideBySide>
```tsx
import { Legend, LineChart } from '@jgmc/react';

const config = {
  data: [
    [20, 60, 45, 90],
    [70, 40, 80, 30],
  ],
  labels: ['Revenue', 'Costs'],
  colors: ['#34d399', '#fb7185'],
};

export function TrendChart() {
  return (
    <div>
      <LineChart {...config} height={160} />
      <Legend {...config} swatchShape="line" orientation="column" />
    </div>
  );
}
```

<HelperDemo type="linechart" options={{"data":[[20,60,45,90],[70,40,80,30]],"labels":["Revenue","Costs"],"colors":["#34d399","#fb7185"],"height":160}} legend={{"swatchShape":"line","orientation":"column"}} />
</SideBySide>

## Stacked Bar Tooltips [#stacked-bar-tooltips]

With `<BarChartStacked />`, `format(ctx)` also gives you `barIndex`, `segmentIndex`, and `barTotal` for each segment:

<SideBySide>
```tsx
import { BarChartStacked, useTooltips } from '@jgmc/react';

const config = {
  data: [
    [30, 40, 20],
    [50, 25, 35],
    [20, 60, 15],
  ],
  labels: ['Jan', 'Feb', 'Mar'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
};

export function MonthlyStack() {
  const tooltipRef = useTooltips({
    ...config,
    format: (ctx) =>
      `${ctx.label} · Seg ${ctx.segmentIndex! + 1}: ${ctx.value} / ${ctx.barTotal}`,
  });

  return (
    <div ref={tooltipRef}>
      <BarChartStacked {...config} height={180} />
    </div>
  );
}
```

<HelperDemo type="barchartStacked" options={{"data":[[30,40,20],[50,25,35],[20,60,15]],"labels":["Jan","Feb","Mar"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"height":180}} tooltip={{"formatPreset":"stacked"}} caption="Hover any segment to see its value and bar total." />
</SideBySide>

## Custom Styling [#custom-styling]

You can tweak the default styles with CSS variables, pass a custom `className`, or set `styled={false}` to style everything yourself:

<SideBySide>
```tsx
import { BarChart, Legend, useTooltips } from '@jgmc/react';

const config = {
  data: [40, 85, 60, 30],
  labels: ['North', 'South', 'East', 'West'],
  fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
};

export function StyledExample() {
  const tooltipRef = useTooltips({
    ...config,
    className: 'my-custom-tooltip',
  });

  return (
    <div ref={tooltipRef}>
      <BarChart {...config} height={160} />
      <Legend
        {...config}
        styled={false}
        className="my-grid-legend"
        showValues="literal"
      />
    </div>
  );
}
```

<HelperDemo type="barchart" options={{"data":[40,85,60,30],"labels":["North","South","East","West"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":160}} legend={{"styled":false,"className":"docs-demo-unstyled-legend","showValues":"literal"}} tooltip={{"className":"docs-demo-custom-tooltip"}} caption="Unstyled grid legend + custom tooltip class." />
</SideBySide>