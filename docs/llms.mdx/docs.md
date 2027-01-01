# Quick Start (/docs)

# Introduction [#introduction]

Just Give Me Charts (JGMC) is a lightweight, work-in-progress, clientside & soon to be ssr-friendly library built with deno to rapidly create inline SVG charts with minimal overhead.

<Callout title="Want a more in-depth explanation?">
Head over to the [Why JGMC](/docs/why-jgmc) page to learn more about the
motivation & purpose of JGMC.
</Callout>

# Quick Start [#quick-start]

Getting your first chart as soon as possible!

## Installation [#installation]

```bash tab="npm"
npm install @jgmc/vanilla
```

```bash tab="pnpm"
pnpm install @jgmc/vanilla
```

```bash tab="yarn"
yarn add @jgmc/vanilla
```

```bash tab="bun"
bun install @jgmc/vanilla
```

```bash tab="deno"
deno install --npm @jgmc/vanilla
```

## Usage [#usage]

All that's needed to create a simple bar chart:

```ts
const myChart = barchart({
  data: [50, 100, 30],
});

if (myChart) document.body.appendChild(myChart);
```

Will result in a chart like so:

![The First Chart](/imgs/intro-c1.svg)

<span className="text-xs italic">
  Ironically, not inlined here (as of now) because turbopack was complaining
  about it causing a hydration mismatch.
</span>

### Keep Going [#keep-going]

Add some labels:

```ts
barchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'],
});
```

![Second intro chart, with labels](/imgs/intro-c2.svg)

Place it on the top instead:

```ts
barchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'],
  placement: 'top',
});
```

![Third intro chart, with labels & placed on the top](/imgs/intro-c2.svg)

## What Next? [#what-next]

<Cards>
<Card title="Explore all the options" href="/docs/vanilla/charts-api/barchart" />

<Card title="Check out a ton of example usage" href="/docs/vanilla/examples" />

<Card title="Open an Issue" href="#" />

<Card title="Explode!" href="#" />
</Cards>