# Examples (/docs/ascii/examples)

<Callout title="Terminal output" type="info">
`@jgmc/ascii` returns ANSI-styled strings, so you can `console.log` them or
write them to stdout in any ANSI-capable terminal. They work great in CLIs,
TUIs, logs, and dashboards.
</Callout>

## Installation [#installation]

```bash
npm install @jgmc/ascii
```

```ts
import { asciiBarchart } from '@jgmc/ascii';

console.log(asciiBarchart({ data: [50, 100, 30] }));
```

## Charts [#charts]

<Cards>
<Card title="Ascii Bar Chart" href="/docs/ascii/examples/ascii-barchart-examples" />

<Card title="Ascii Bar Chart Stacked" href="/docs/ascii/examples/ascii-barchartstacked-examples" />

<Card title="Ascii Line Chart" href="/docs/ascii/examples/ascii-linechart-examples" />
</Cards>