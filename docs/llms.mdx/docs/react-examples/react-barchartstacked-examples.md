# Barchartstacked Examples (/docs/react-examples/react-barchartstacked-examples)

# `<BarChartStacked />` [#barchartstacked-]

There are loads of ways to use the `<BarChartStacked />` component.

## Basic Usage [#basic-usage]

<SideBySide>
```tsx
export const MyApp = () => {
  return (
    <>
      <h2>My Chart</h2>
      <BarChartStacked
        data={[
          [50, 100, 30],
          [10, 10, 10],
          [100, 150, 50],
        ]}
      />
    </>
  );
};
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50]]} />
</SideBySide>

Let's add some labels:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
  ]}
  labels={['1st', '2nd', '3rd']} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50]]} labels={["1st","2nd","3rd"]} />
</SideBySide>

And place the chart on the right:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
  ]}
  labels={['1st', '2nd', '3rd']}
  placement="right" // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50]]} labels={["1st","2nd","3rd"]} placement="right" />
</SideBySide>

And let's make the output SVG smaller - half the default height & width:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
  ]}
  labels={['1st', '2nd', '3rd']}
  placement="right"
  height={150} // [!code ++]
  width={150} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50]]} labels={["1st","2nd","3rd"]} placement="right" height={150} width={150} />
</SideBySide>

## Built In Styling [#built-in-styling]

There's a bunch of built-in options for styling the charts!

### Color [#color]

The `fillColors` parameter allows filling of stacked bar elements with corresponding indexes.

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
  ]}
  labels={['1st', '2nd', '3rd']}
  fillColors={["cyan", "magenta", "cyan"]} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50]]} labels={["1st","2nd","3rd"]} fillColors={["cyan","magenta","cyan"]} />
</SideBySide>

Colors will wrap if there are more segments than colors, which makes alternating colors trivial!

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]} // [!code highlight]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} />
</SideBySide>

### Stroke [#stroke]

Of course the bar outlines can also be customized via `strokeColors` & `strokeWidths`, both also wrapping:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]}
  strokeColors={["magenta", "cyan"]} // [!code ++]
  strokeWidths={[3]} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} strokeColors={["magenta","cyan"]} strokeWidths={[3]} />
</SideBySide>

### Gradients [#gradients]

Not only that but **gradients are fully supported** by default.

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[ // [!code ++]
    'oklch(0.7017 0.3225 328.36)', // [!code ++]
    'oklch(0.9054 0.15455 194.769)', // [!code ++]
  ]} // [!code ++]
  gradientDirection={'left-to-right'} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" />
</SideBySide>

You can also change the stops for colors by supplying a percentage along with each color in the format `color:%` like so:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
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

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} gradientColors={["gray:33%","yellow:33%","yellow:66%","gray:66%","gray:100%"]} gradientDirection="left-to-right" />
</SideBySide>

I've also added support for instead having a continuous shared gradient!

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous" // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" />
</SideBySide>

You can also manually tweak the width of each stacked bar via `barWidth` if you'd like:

<SideBySide>
```tsx
<BarChartStacked
  data={[
    [50, 100, 30],
    [10, 10, 10],
    [100, 150, 50],
    [75, 25, 100],
  ]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous"
  barWidth={3} // [!code ++]
/>
```

<BarChartStacked data={[[50,100,30],[10,10,10],[100,150,50],[75,25,100]]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" barWidth={3} />
</SideBySide>