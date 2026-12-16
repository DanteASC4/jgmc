# Linechart Examples (/docs/react-examples/react-linechart-examples)

# `<LineChart />` [#linechart-]

There are loads of ways to use the `<LineChart />` component.

## Basic Usage [#basic-usage]

<SideBySide>
```tsx
export const MyApp = () => {
  return (
    <>
      <h2>My Chart</h2>
      <LineChart data={[50, 100, 30]} />
    </>
  );
};
```

<LineChart data={[50,100,30]} />
</SideBySide>

Let's add some labels:

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']} // [!code ++]
/>
```

<LineChart data={[50,100,30]} labels={["1st","2nd","3rd"]} />
</SideBySide>

And make the line reach the edges of the chart:

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  fullWidthLine={true} // [!code ++]
/>
```

<LineChart data={[50,100,30]} labels={["1st","2nd","3rd"]} fullWidthLine />
</SideBySide>

And let's make the output SVG smaller - half the default height & width:

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  fullWidthLine={true}
  height={150} // [!code ++]
  width={150} // [!code ++]
/>
```

<LineChart data={[50,100,30]} labels={["1st","2nd","3rd"]} fullWidthLine height={150} width={150} />
</SideBySide>

## Built In Styling [#built-in-styling]

There's a bunch of built-in options for styling the charts!

### Color [#color]

The `colors` parameter allows coloring of line elements with corresponding indexes.

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  colors="cyan" // [!code ++]
/>
```

<LineChart data={[50,100,30]} labels={["1st","2nd","3rd"]} colors="cyan" />
</SideBySide>

Colors will wrap if there are more lines than colors, which makes alternating colors trivial!

<SideBySide>
```tsx
<LineChart
  data={[
    [50, 100, 30, 10],
    [10, 30, 100, 50],
    [75, 25, 90, 40],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  colors={["cyan", "magenta"]} // [!code highlight]
/>
```

<LineChart data={[[50,100,30,10],[10,30,100,50],[75,25,90,40]]} labels={["1st","2nd","3rd","4th"]} colors={["cyan","magenta"]} />
</SideBySide>

### Stroke [#stroke]

Of course the line stroke can also be customized via `thickness`, `cap`, and `lineType`:

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  colors="cyan"
  thickness={10} // [!code ++]
  cap="round" // [!code ++]
  lineType="smooth" // [!code ++]
/>
```

<LineChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} colors="cyan" thickness={10} cap="round" lineType="smooth" />
</SideBySide>

Multiple line options can also be provided as arrays, with each value targeting the corresponding line:

<SideBySide>
```tsx
<LineChart
  data={[
    [50, 100, 30, 10],
    [10, 30, 100, 50],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  colors={["cyan", "magenta"]}
  thickness={[3, 10]} // [!code highlight]
  lineType={["straight", "smooth"]} // [!code highlight]
/>
```

<LineChart data={[[50,100,30,10],[10,30,100,50]]} labels={["1st","2nd","3rd","4th"]} colors={["cyan","magenta"]} thickness={[3,10]} lineType={["straight","smooth"]} />
</SideBySide>

### Gradients [#gradients]

Not only that but **gradients are fully supported** by default.

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  thickness={10}
  lineType="smooth"
  gradientColors={[ // [!code ++]
    'oklch(0.7017 0.3225 328.36)', // [!code ++]
    'oklch(0.9054 0.15455 194.769)', // [!code ++]
  ]} // [!code ++]
  gradientDirection={'left-to-right'} // [!code ++]
/>
```

<LineChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} thickness={10} lineType="smooth" gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" />
</SideBySide>

You can also change the stops for colors by supplying a percentage along with each color in the format `color:%` like so:

<SideBySide>
```tsx
<LineChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  thickness={10}
  lineType="smooth"
  gradientColors={[
    'gray:33%', // [!code ++]
    'yellow:33%', // [!code ++]
    'yellow:66%', // [!code ++]
    'gray:66%', // [!code ++]
    'gray:100%', // [!code ++]
  ]}
  gradientDirection={'left-to-right'}
/>
```

<LineChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} thickness={10} lineType="smooth" gradientColors={["gray:33%","yellow:33%","yellow:66%","gray:66%","gray:100%"]} gradientDirection="left-to-right" />
</SideBySide>

I've also added support for instead having a continuous shared gradient!

<SideBySide>
```tsx
<LineChart
  data={[
    [50, 100, 30, 10],
    [10, 30, 100, 50],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  thickness={[3, 10]}
  lineType={["straight", "smooth"]}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous" // [!code ++]
/>
```

<LineChart data={[[50,100,30,10],[10,30,100,50]]} labels={["1st","2nd","3rd","4th"]} thickness={[3,10]} lineType={["straight","smooth"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" />
</SideBySide>