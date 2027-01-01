# Examples (/docs/svelte/examples)

<Callout title="Svelte 5" type="info">
`@jgmc/svelte` provides idiomatic Svelte components with typed props and
reactive updates. They render real SVG elements, so there is no `{@html}` or
other manual DOM work needed.
</Callout>

## Installation [#installation]

```bash
npm install @jgmc/svelte
```

```svelte
<script lang="ts">
  import { BarChart } from '@jgmc/svelte';
</script>

<BarChart data={[50, 100, 30]} />
```

## Reactivity [#reactivity]

Because these are regular Svelte components, updating your data updates the
chart automatically:

```svelte
<script lang="ts">
  import { BarChart } from '@jgmc/svelte';

  let data = $state([50, 100, 30]);
</script>

<button onclick={() => (data = [...data, 80])}>Add bar</button>
<BarChart {data} />
```

## Components [#components]

<Cards>
<Card title="Bar Chart" href="/docs/svelte/examples/svelte-barchart-examples" />

<Card title="Bar Chart Stacked" href="/docs/svelte/examples/svelte-barchartstacked-examples" />

<Card title="Line Chart" href="/docs/svelte/examples/svelte-linechart-examples" />

<Card title="Pie Chart" href="/docs/svelte/examples/svelte-piechart-examples" />

<Card title="Donut Chart" href="/docs/svelte/examples/svelte-donutchart-examples" />
</Cards>

## Helpers [#helpers]

<Cards>
<Card title="Legend & Tooltips" href="/docs/svelte/examples/svelte-legend-tooltip-examples" description="Using <Legend /> and {@attach tooltips(...)} in Svelte 5." />
</Cards>