# Legend (/docs/svelte/charts-api/legend)

# `<Legend />` [#legend-]

Renders a reactive `<ul class="jgmc-legend">` using the same `labels`, `fillColors`/`colors`, and `data` props you pass to your charts.

```svelte
<script lang="ts">
  import { Legend } from '@jgmc/svelte';
</script>

<Legend
  labels={['Alpha', 'Beta', 'Gamma']}
  fillColors={['#38bdf8', '#f472b6', '#a78bfa']}
  data={[50, 100, 30]}
  showValues="percentage"
/>
```

Built with Svelte 5 `$props()` and `$derived()`, so it updates automatically when your `$state` changes. For styling classes and CSS variables, check out [Chart Classes](/docs/guides/chart-classes#legend-classes).

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Props [#props]

<AutoTypeTable path="./types/svelte.ts" name="LegendOptions" />

Check out [Legend & Tooltips Examples](/docs/svelte/examples/svelte-legend-tooltip-examples) to see it in action.