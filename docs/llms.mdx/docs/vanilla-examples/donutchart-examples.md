# Donutchart Examples (/docs/vanilla-examples/donutchart-examples)

# `donutchart` [#donutchart]

```ts
const myChart = donutchart({
  data: [50, 100, 30],
});

document.body.appendChild(myChart);
```

Just a reminder that `piechart` returns an SVG, so you'll want to add it to the DOM.

## Quick Start [#quick-start]

The most basic possible usage:


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
});
```

<div className="text-xs text-italic">
   
  colors are given to make the slices visible, but are not required, though
  without color or stroke colors you'll likely end up with just a circle
  visually! 
</div>


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"]}} type="donutchart" />
</SideBySide>



Of course it works with different data points too:


<SideBySide>
```ts
donutchart({
  data: [300, 300, 300, 300],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00', '#d4453a'],
});
```


<StaticChart options={{"data":[300,300,300,300],"fillColors":["#00ffff","#ff00ff","#ffff00","#d4453a"]}} type="donutchart" />
</SideBySide>




<SideBySide>
```ts
donutchart({
  data: [50, 50],
  fillColors: ['#00ffff', '#ff00ff'],
});
```


<StaticChart options={{"data":[50,50],"fillColors":["#00ffff","#ff00ff"]}} type="donutchart" />
</SideBySide>




<SideBySide>
```ts
donutchart({
  data: [400, 100, 300, 70, 130],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00', '#d4453a', '#3e9503'],
});
```


<StaticChart options={{"data":[400,100,300,70,130],"fillColors":["#00ffff","#ff00ff","#ffff00","#d4453a","#3e9503"]}} type="donutchart" />
</SideBySide>



## Label Options [#label-options]

You can use any string for the `labels` option, and they will be placed in the center of each donut slice.

Coloring is done via `labelColors`, which takes an array of colors that correspond to the labels. If not provided, the labels will default to white.


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  labels: ['Cyan', 'Magenta', 'Yellow'], // [!code ++]
  labelColors: ['#000000'], // [!code ++]
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"labels":["Cyan","Magenta","Yellow"],"labelColors":["#000000"]}} type="donutchart" />
</SideBySide>



### Data Labels [#data-labels]

Or you can use the `dataLabels` option to show the data values instead of custom labels:

<div className="text-xs text-italic">
   
  `labelColors` also is used to color `dataLabels`. 
</div>


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  dataLabels: 'literal', // [!code ++]
  labelColors: ['#000000'],
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"dataLabels":"literal","labelColors":["#000000"]}} type="donutchart" />
</SideBySide>



The `dataLabels` option also accept `"percentage"`:


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  // [!code word:percentage]
  dataLabels: 'percentage',
  labelColors: ['#000000'],
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"dataLabels":"percentage","labelColors":["#000000"]}} type="donutchart" />
</SideBySide>



### Center Label [#center-label]

The `centerLabel` option allows you to place a label in the center of the donut chart, which can be used to show a title or other value.


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  centerLabel: 'A center label', // [!code ++]
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"centerLabel":"A center label"}} type="donutchart" />
</SideBySide>



If you set the `centerLabel` option to `"sum"` the center label will show the sum of the data values:


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  // [!code word:sum]
  centerLabel: 'sum',
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"centerLabel":"sum"}} type="donutchart" />
</SideBySide>



**Adjusting center label styles**

There are a couple options that allow for adjustment of common title text styles for the center label.

- `centerLabelFontSize`
  - defaults to `32`
- `centerLabelFontWeight`
  - defaults to `bold`
- `centerLabelFontFamily`
  - defaults to `monospace`

The `centerLabel` will also get a class applied by default that you can use to override the default styling - `"tmc-pie-center-label"`.

You can also use the `centerLabelClass` option to add your own class to the center label `<text>` element.

```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  centerLabel: 'A center label', // [!code ++]
  classes: {
    centerLabelClass: 'my-center-label', // [!code ++]
  },
});
```

## Styling [#styling]

While styling many options is easily achievable with CSS, there are various styling options available for quick & easy use.

### Size & Spacing [#size--spacing]

The `size` option will change the size of the chart. By default the `size` is `300` which creates a `300px` square, note that all donut charts are squares!


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  size: 50, // [!code ++]
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"size":50}} type="donutchart" />
</SideBySide>



You can also change the `padding` which is the interior spacing from the SVG edges to the donut chart itself.

Note that currently `padding` is used uniformly on all sides.


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  padding: 50, // [!code ++]
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"padding":50}} type="donutchart" />
</SideBySide>



### Coloring [#coloring]

While `fillColors` is the way to color each slice, you can also set `strokeColors`, and `strokeWidths` to customize the stroke of each slice.

If you want them all to be uniform, simply provide a single value for each option.


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  fillColors: ['#00ffff', '#ff00ff', '#ffff00'],
  strokeColors: ['#ffffff'],
  strokeWidths: [5],
});
```


<StaticChart options={{"data":[30,30,30],"fillColors":["#00ffff","#ff00ff","#ffff00"],"strokeColors":["#ffffff"],"strokeWidths":[5]}} type="donutchart" />
</SideBySide>



Additionally, just like other chart types, gradient fills are supported!


<SideBySide>
```ts
donutchart({
  data: [30, 30, 30],
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'left-to-right', // [!code ++]
  gradientMode: 'continuous', // [!code ++]
  strokeColors: ['#ffffff'],
});
```


<StaticChart options={{"data":[30,30,30],"gradientColors":["#ff00ff","#00ffff"],"gradientDirection":"left-to-right","gradientMode":"continuous","strokeColors":["#ffffff"]}} type="donutchart" />
</SideBySide>