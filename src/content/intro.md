## Install

[Download the stylesheet](/trellis.css) and save it alongside your HTML file. Link it from the document head.

```html index.html
<link rel="stylesheet" href="./trellis.css">
```

## Arrange your first grid

Put the class on the parent. Its direct children become tiles. Resize the page or change the spacing in the example above to see when the cards wrap.

```html
<div class="tiles">
  <span>Type</span>
  <span>Colour</span>
  <span>Space</span>
  <span>Shape</span>
</div>
```

For items with different widths, try a [cluster](/guide/cluster/).
