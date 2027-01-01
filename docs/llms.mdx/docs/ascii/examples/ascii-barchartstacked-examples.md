# AsciiBarchartStacked Examples (/docs/ascii/examples/ascii-barchartstacked-examples)

# `asciiBarchartStacked` [#asciibarchartstacked]

Time for some stacking, terminal style!

Each sub-array in `data` becomes one stacked bar, with its values becoming the segments from base to tip.

<SideBySide>
```ts
const myChart = asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  width: 40,
  height: 10,
});

console.log(myChart);
```

<img
  src="/imgs/examples/ascii/barchartstacked/basic.png"
  alt="ASCII stacked bar chart example: `asciiBarchartStacked`"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Basic Examples [#basic-examples]

### With Labels [#with-labels]

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  labels: ['foo', 'bar', 'baz'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/labels.png"
  alt="ASCII stacked bar chart example: With Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Imbalanced Datasets [#imbalanced-datasets]

The datasets don't need to match up in size - here the middle bar only has one datapoint:

<SideBySide>
```ts
asciiBarchartStacked({
  data: [[50, 100, 30], [100], [100, 150, 50]],
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/imbalanced.png"
  alt="ASCII stacked bar chart example: Imbalanced Datasets"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Placements [#placements]

Just like `asciiBarchart`, bars can grow from any edge.

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  labels: ['A', 'B', 'C'],
  placement: 'top',
  title: 'Top Placement',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/placement-top.png"
  alt="ASCII stacked bar chart example: Placements"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  labels: ['A', 'B', 'C'],
  placement: 'right',
  width: 34,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/placement-right.png"
  alt="ASCII stacked bar chart example: Placements"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Coloring [#coloring]

### Segment Colors [#segment-colors]

Colors cycle through the segments, so you can supply as few or as many colors as you'd like:

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  colors: ['#ff00ff', '#00ffff', '#dd0547'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/segment-colors.png"
  alt="ASCII stacked bar chart example: Segment Colors"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Segment Characters [#segment-characters]

`barCharacter` can also be an array to give each segment a different look:

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  barCharacter: ['solid', 'dark', 'light'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/segment-characters.png"
  alt="ASCII stacked bar chart example: Segment Characters"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Gradients [#gradients]

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 130],
    [100, 100, 50],
    [100, 50, 100],
  ],
  gradientColors: ['#ff00ff', '#00ffff', '#dd0547'],
  gradientDirection: 'top-to-bottom',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/gradient.png"
  alt="ASCII stacked bar chart example: Gradients"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

Continuous gradients are supported here too:

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 130],
    [100, 100, 50],
    [100, 50, 100],
  ],
  gradientColors: ['#ff00ff', '#00ffff', '#dd0547'],
  gradientDirection: 'top-to-bottom',
  gradientMode: 'continuous', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/gradient-continuous.png"
  alt="ASCII stacked bar chart example: Gradients"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Data Labels [#data-labels]

Data labels for stacked charts display the total for each stack.

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  dataLabels: 'literal',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/data-labels-literal.png"
  alt="ASCII stacked bar chart example: Data Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  dataLabels: 'percentage',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/data-labels-percentage.png"
  alt="ASCII stacked bar chart example: Data Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Titles & Intensity [#titles--intensity]

<SideBySide>
```ts
asciiBarchartStacked({
  data: [
    [50, 100, 30],
    [100, 15, 30],
    [100, 50, 50],
  ],
  title: 'Stacked!',
  titleColor: 'magenta',
  titleUnderline: 'single',
  intensity: 'bold',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchartstacked/title-intensity.png"
  alt="ASCII stacked bar chart example: Titles & Intensity"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>