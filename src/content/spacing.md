## Change the rhythm

Each layout looks up `--gap` and uses 1rem when the variable is missing. In the example above, the three choices map to 0.4rem, 1rem and 2rem.

```css
.toolbar { --gap: 0.4rem; }
.page { --gap: 2rem; }
```

Custom properties inherit. A nested cluster will inherit the page value unless you set its own. For one-off changes, set the variable directly on the element.

```html
<div class="cluster" style="--gap: 2rem">
  <span>Previous</span><span>Next</span>
</div>
```
