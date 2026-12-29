## Pick a minimum width

A grid makes room for as many columns as it can fit. Each track starts at 12rem unless the whole container is narrower. Override that minimum with a custom property.

```css
.gallery {
  --tile: 16rem;
}
```

```html
<section class="tiles gallery">
  <article>Line</article>
  <article>Form</article>
</section>
```

If only one track fits, it fills the available width.
