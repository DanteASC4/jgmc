# Labels (/docs/guides/labels-examples)

# Labels [#labels]

Labels can add a lot to a chart, and as such there are a few options to customize them.

## Basic Labels [#basic-labels]

The simplest label type is just plaintext, supplied as an array to the `labels` option. This is seen in each chart example page.


<SideBySide>
```ts
barchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'], // [!code highlight]
});
```


<StaticChart options={{"data":[50,100,30],"labels":["1st","2nd","3rd"]}} type="barchart" />
</SideBySide>



The same works for line charts:


<SideBySide>
```ts
linechart({
  data: [
    [50, 100, 40],
    [10, 20, 5],
    [90, 80, 70],
  ],
  labels: ['1st', '2nd', '3rd'], // [!code highlight]
});
```


<StaticChart options={{"data":[[50,100,40],[10,20,5],[90,80,70]],"labels":["1st","2nd","3rd"]}} type="linechart" />
</SideBySide>



And barchartStacked:


<SideBySide>
```ts
barchartStacked({
  data: [
    [50, 100, 30],
    [20, 40, 10],
    [10, 20, 5],
  ],
  labels: ['1st', '2nd', '3rd'], // [!code highlight]
});
```


<StaticChart options={{"data":[[50,100,30],[20,40,10],[10,20,5]],"labels":["1st","2nd","3rd"]}} type="barchartStacked" />
</SideBySide>



## Label Styling [#label-styling]

Labels can be styled with the `labelClass` option, which accepts a string that will be added to each resulting `<text>` element.

And with that you can use CSS to add any styling you want!


<Callout type="info">
Note that these are SVG elements, so CSS properties that don't apply to SVG elements won't work here!

For example, `color` won't work, but `fill` will. Here's a helpful resource on [CSS & SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/SVG_and_CSS)
</Callout>



```ts tab="TS"
barchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'],
  labelClass: 'my-bar-labels', // [!code ++]
});
```

```css tab="CSS"
.my-bar-labels {
  fill: red;
}
```

![A barchart with red labels](/imgs/examples/labels/ex4.svg)

## Data Labels [#data-labels]

But what if you just want datalabels? No problem! There's two options for this:

- `dataLabels: 'literal' // or 'percentage'` - This will use the data values as labels placed on each bar/point
- or you can pass an array of the numbers you want as labels to `labels`


<SideBySide>
```ts
barchart({
  data: [50, 100, 30],
  dataLabels: 'literal', // [!code highlight]
});
```


<StaticChart options={{"data":[50,100,30],"dataLabels":"literal"}} type="barchart" />
</SideBySide>



The "percentage" option will calculate the percentage of each bar relative to the total of all bars, and display that instead:


<SideBySide>
```ts
barchart({
  data: [50, 100, 30],
  dataLabels: 'percentage', // [!code highlight]
});
```


<StaticChart options={{"data":[50,100,30],"dataLabels":"percentage"}} type="barchart" />
</SideBySide>



You can also use datalabels along with normal labels:


<SideBySide>
```ts
barchart({
  data: [50, 100, 30],
  dataLabels: 'percentage',
  labels: ['A', 'B', 'C'], // [!code highlight]
});
```


<StaticChart options={{"data":[50,100,30],"dataLabels":"percentage","labels":["A","B","C"]}} type="barchart" />
</SideBySide>



## Image Labels [#image-labels]

Image labels are also supported! To use them, you can pass an array of objects to the `imageLabels` argument, which accepts the following properties:

```ts
type ImageLabel = {
  href: string;
  alt: string;
  topText?: string;
  bottomText?: string;
  height?: number;
  width?: number;
};
```

Let's see an example:


<SideBySide>
```ts
barchart({
  data: [50, 100, 30],
  imageLabels: [
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
    },
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
    },
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
    },
  ],
});
```


<StaticChart options={{"data":[50,100,30],"imageLabels":[{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25},{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25},{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25}]}} type="barchart" />
</SideBySide>



You can also add text above or below the image with the `topText` and `bottomText` properties:


<SideBySide>
```ts
linechart({
  data: [
    [50, 50, 50, 40],
    [80, 20, 10, 105],
    [220, 240, 260, 280],
  ],
  imageLabels: [
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
      topText: 'Top',
    },
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
      bottomText: 'Bottom',
    },
    {
      href: '/imgs/misc/test.jpg',
      alt: 'Skull',
      height: 25,
      width: 25,
      topText: 'Top',
      bottomText: 'Bottom',
    },
  ],
});
```


<StaticChart options={{"data":[[50,50,50,40],[80,20,10,105],[220,240,260,280]],"imageLabels":[{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25,"topText":"Top"},{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25,"bottomText":"Bottom"},{"href":"/imgs/misc/test.jpg","alt":"Skull","height":25,"width":25,"topText":"Top","bottomText":"Bottom"}]}} type="linechart" />
</SideBySide>



## Class & Styling Options [#class--styling-options]

To see available class names for styling check out the various API pages for each chart type:

- [BarCharts](/docs/vanilla/charts-api/barchart)
- [LineCharts](/docs/vanilla/charts-api/linechart)
- [Stacked BarCharts](/docs/vanilla/charts-api/barchartstacked)