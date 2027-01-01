# Tooltips (/docs/svelte/charts-api/tooltips)

# `tooltips` [#tooltips]

A Svelte 5 [attachment](https://svelte.dev/docs/svelte/@attach) (`{@attach tooltips(options)}`) that hooks up Popover tooltips (with automatic viewport flipping and clamping) to a chart wrapper or `<svg>`.

```svelte
<script lang="ts">
  import { BarChart, tooltips } from '@jgmc/svelte';

  const config = {
    data: [50, 100, 30],
    labels: ['Q1', 'Q2', 'Q3'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  };
</script>

<div {@attach tooltips(config)}>
  <BarChart {...config} />
</div>
```

- Automatically re-runs when reactive `$state` inside `options` changes and cleans up on unmount.
- Safe with SSR (skips DOM work when `document` isn't available).
- See [Chart Classes](/docs/guides/chart-classes#tooltip-classes--attributes) for CSS variables and overrides.

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Options [#options]

<AutoTypeTable path="./types/svelte.ts" name="SvelteTooltipOptions" />

## Formatter Context (`TooltipContext`) [#formatter-context-tooltipcontext]

Passed into your `format(ctx)` callback:

<AutoTypeTable path="./types/core.ts" name="TooltipContext" />

Check out [Legend & Tooltips Examples](/docs/svelte/examples/svelte-legend-tooltip-examples) to see it in action.