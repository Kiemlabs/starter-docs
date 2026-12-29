## A single column

Use a stack to organise labels and controls. The parent adds the space between neighbouring elements. No extra gap is added before the first or after the last child.

```html
<div class="stack">
  <label for="name">Name</label>
  <input id="name" name="name">
</div>
```

Child margins still contribute to the total distance. Set a local [gap](/guide/spacing/) to adjust it.
