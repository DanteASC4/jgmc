# Legend & Tooltips Examples (/docs/svelte/examples/svelte-legend-tooltip-examples)

# `<Legend />` & `tooltips` [#legend---tooltips]

You can share one config object across your Svelte 5 chart, `<Legend />`, and `{@attach tooltips(...)}`.

## Chart + Legend + Tooltips [#chart--legend--tooltips]

Attach `tooltips(config)` to a wrapper around your chart and drop `<Legend />` right underneath:

<SideBySide>
```svelte
<script lang="ts">
  import { BarChart, Legend, tooltips } from '@jgmc/svelte';

  const config = {
    data: [50, 100, 30, 80],
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
  };
</script>

<div {@attach tooltips(config)}>
  <BarChart {...config} height={180} />
  <Legend {...config} showValues="literal" />
</div>
```

<HelperDemo type="barchart" options={{"data":[50,100,30,80],"labels":["Q1","Q2","Q3","Q4"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":180}} legend={{"showValues":"literal"}} tooltip caption="Hover, tap, or Tab-focus any bar." />
</SideBySide>

## Pie Chart with Percentage Legend & Custom Tooltip [#pie-chart-with-percentage-legend--custom-tooltip]

Use `swatchShape="circle"` and `showValues="percentage"` on `<Legend />`, and pass `format` and `placement` to `tooltips`:

<SideBySide>
```svelte
<script lang="ts">
  import { Legend, PieChart, tooltips } from '@jgmc/svelte';

  const config = {
    data: [45, 30, 25],
    labels: ['Desktop', 'Mobile', 'Tablet'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
    size: 180,
  };
</script>

<div
  {@attach tooltips({
    ...config,
    placement: 'bottom',
    format: ({ label, value, sum }) =>
      `${label}: ${value} (${((value / sum) * 100).toFixed(1)}%)`,
  })}
>
  <PieChart {...config} />
  <Legend {...config} swatchShape="circle" showValues="percentage" />
</div>
```

<HelperDemo type="piechart" options={{"data":[45,30,25],"labels":["Desktop","Mobile","Tablet"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"size":180}} legend={{"swatchShape":"circle","showValues":"percentage"}} tooltip={{"placement":"bottom","formatPreset":"percentage"}} caption="Hover any slice to see formatted percentage tooltips." />
</SideBySide>

## Line Chart with Line Swatches [#line-chart-with-line-swatches]

`<Legend />` picks up `colors` from line chart configs automatically, and `swatchShape="line"` + `orientation="column"` fits nicely:

<SideBySide>
```svelte
<script lang="ts">
  import { Legend, LineChart } from '@jgmc/svelte';

  const config = {
    data: [
      [20, 60, 45, 90],
      [70, 40, 80, 30],
    ],
    labels: ['Revenue', 'Costs'],
    colors: ['#34d399', '#fb7185'],
  };
</script>

<LineChart {...config} height={160} />
<Legend {...config} swatchShape="line" orientation="column" />
```

<HelperDemo type="linechart" options={{"data":[[20,60,45,90],[70,40,80,30]],"labels":["Revenue","Costs"],"colors":["#34d399","#fb7185"],"height":160}} legend={{"swatchShape":"line","orientation":"column"}} />
</SideBySide>

## Stacked Bar Tooltips [#stacked-bar-tooltips]

With `<BarChartStacked />`, `format(ctx)` also gives you `barIndex`, `segmentIndex`, and `barTotal` for each segment:

<SideBySide>
```svelte
<script lang="ts">
  import { BarChartStacked, tooltips } from '@jgmc/svelte';

  const config = {
    data: [
      [30, 40, 20],
      [50, 25, 35],
      [20, 60, 15],
    ],
    labels: ['Jan', 'Feb', 'Mar'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  };
</script>

<div
  {@attach tooltips({
    ...config,
    format: (ctx) =>
      `${ctx.label} · Seg ${ctx.segmentIndex! + 1}: ${ctx.value} / ${ctx.barTotal}`,
  })}
>
  <BarChartStacked {...config} height={180} />
</div>
```

<HelperDemo type="barchartStacked" options={{"data":[[30,40,20],[50,25,35],[20,60,15]],"labels":["Jan","Feb","Mar"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"height":180}} tooltip={{"formatPreset":"stacked"}} caption="Hover any segment to see its value and bar total." />
</SideBySide>

## Reactive Updates [#reactive-updates]

Because `tooltips` is a Svelte 5 attachment, updating `$state` data or labels updates the chart, legend, and tooltips together:

```svelte
<script lang="ts">
  import { BarChart, Legend, tooltips } from '@jgmc/svelte';

  let data = $state([50, 100, 30]);
  const labels = ['Alpha', 'Beta', 'Gamma'];
  const fillColors = ['#38bdf8', '#f472b6', '#a78bfa'];
</script>

<button onclick={() => (data = data.map((v) => v + 10))}>Bump values</button>

<div {@attach tooltips({ data, labels })}>
  <BarChart {data} {labels} {fillColors} />
  <Legend {data} {labels} {fillColors} showValues="literal" />
</div>
```

## Custom Styling [#custom-styling]

You can tweak the default styles with CSS variables, pass a custom `class`, or set `styled={false}` to style everything yourself:

<SideBySide>
```svelte
<script lang="ts">
  import { BarChart, Legend, tooltips } from '@jgmc/svelte';

  const config = {
    data: [40, 85, 60, 30],
    labels: ['North', 'South', 'East', 'West'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa', '#34d399'],
  };
</script>

<div {@attach tooltips({ ...config, class: 'my-custom-tooltip' })}>
  <BarChart {...config} height={160} />
  <Legend
    {...config}
    styled={false}
    class="my-grid-legend"
    showValues="literal"
  />
</div>
```

<HelperDemo type="barchart" options={{"data":[40,85,60,30],"labels":["North","South","East","West"],"fillColors":["#38bdf8","#f472b6","#a78bfa","#34d399"],"height":160}} legend={{"styled":false,"className":"docs-demo-unstyled-legend","showValues":"literal"}} tooltip={{"className":"docs-demo-custom-tooltip"}} caption="Unstyled grid legend + custom tooltip class." />
</SideBySide>