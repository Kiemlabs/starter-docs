# Trellis CSS

A documentation site for a tiny layout library. Its download is the same CSS used by the live examples.

Use Node.js 22.18 or newer with npm. From a GitHub template or a clone, run

```sh
npm ci
npm run dev
```

Run `npm test` for static route, link, SEO, production build and output checks.
Use `npm run preview` to serve the latest build. Before publishing, replace
the example origin in `kiem.config.json`. Deploy only `dist/client/` at the
root of a site with directory indexes.

## Write another chapter

Edit trusted Markdown under `src/content/` and register each chapter once in
`src/book.ts`. That order drives navigation, search and next links. The first
chapter lives at the root. The remaining slugs become static guide pages.
Kiem highlights fenced code during rendering. Try the small and large gap
controls on Stack, then download `public/trellis.css`.

Search for “cards” to filter navigation. Search is a small browser enhancement
over plain links. Every page includes the text of all five Markdown files in
its search attributes. Use a separate, lazily fetched index for larger books.
The spacing controls use CSS `:has()`. Older browsers keep the default spacing.
Supply a raster social image for clients without SVG support.

This starter pins [Kiem](https://kiem.build/) 0.0.1-alpha.8. The text and
illustrations are original examples. MIT licensed.
