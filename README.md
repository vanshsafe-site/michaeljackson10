# Top 10 Michael Jackson Songs — React App

A small, content-driven React app that presents a ranked countdown of Michael Jackson's greatest songs, styled around a "stage spotlight" visual concept: a near-black stage backdrop, a warm gold spotlight glow, and condensed display type built for a concert-poster feel.

## Preview

- Hero section with a pulsing spotlight glow and title
- A 10-song countdown, each card showing rank, title, year, description, and highlight tags
- Honorable mentions as interactive pill tags
- Legacy / closing copy section
- Fully responsive down to small mobile screens

## Tech Stack

- React (function components, no external state libraries)
- Plain CSS with custom properties (design tokens) — no CSS framework required
- Google Fonts: **Bebas Neue** (display), **Inter** (body), **JetBrains Mono** (labels/tags)

## Project Structure

```
src/
├── App.js                     # Top-level component, assembles the page
├── App.css                    # All styling — design tokens + responsive rules
├── data.js                    # Song data + honorable mentions list
└── components/
    ├── Header.js               # Hero title/intro
    ├── SongCard.js              # Single ranked song card
    ├── SongList.js               # Maps song data into SongCard components
    ├── HonorableMentions.js       # Pill list of honorable mentions
    └── Legacy.js                   # Closing "Legacy" + "Final Thoughts" copy
```

## Getting Started

This is a components-only drop-in — it assumes an existing React project (Create React App, Vite, etc.).

1. Copy the contents of `src/` into your project's `src/` folder (merge if you already have files there).
2. Make sure `App.js` is imported into your app's entry point, e.g.:

   ```jsx
   // index.js
   import React from "react";
   import ReactDOM from "react-dom/client";
   import App from "./App";

   const root = ReactDOM.createRoot(document.getElementById("root"));
   root.render(<App />);
   ```

3. Install dependencies and run:

   ```bash
   npm install
   npm start
   ```

No additional npm packages are required — the app only uses React itself.

### Fonts

`App.css` pulls Bebas Neue, Inter, and JetBrains Mono from Google Fonts via an `@import` at the top of the file. If your project blocks external font imports (e.g. strict CSP), instead add this to your `index.html` `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

and remove the `@import` line from `App.css`.

## Customizing

**Colors, type, and spacing** all live as CSS custom properties at the top of `App.css`:

```css
:root {
  --stage-black: #08070a;
  --spotlight-gold: #eab54d;
  --bone: #f1ead9;
  /* ...etc */
}
```

Change these to re-theme the whole app without touching component markup.

**Song data** lives entirely in `src/data.js` — edit the `songs` array (rank, title, year, blurb, highlights) or the `honorableMentions` array to update content without touching any component.

## Responsive Behavior

Breakpoints are set at `720px`, `560px`, and `380px`. Below `560px`, song cards switch from a two-column (rank + content) layout to a single stacked column, and type sizes scale down for comfortable reading on phones. Motion (the hero's pulsing glow, hover transitions) is disabled automatically for users with `prefers-reduced-motion` set.

## License

Content adapted from the source article "Top 10 Michael Jackson Songs of All Time." Code is free to use and modify for your own projects.