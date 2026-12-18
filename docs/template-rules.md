# Rules for working with the base template

These come from the base template files (`assets/template/template.css` and `template.js`, version 3.7.0).

- **Block CSS goes inside `#page-container`**, next to the base rules, not as a separate rule outside it.
- **Never redeclare `--thinqi-navbar-height` or `--anchor-section-offset`.** `template.js` measures the platform navbar (and an optional `#subnav`) and sets them. CSS only reads them, with a fallback.
- **Theme colours** are `--primary-colour` and `--secondary-colour`, set by the theme class (`gwella` or `ytydysgu`) on `#page-container`.
- **Neutral colours are named for what they are used for** (for example `--tile-border-colour`), not for the colour.
- **Reduced motion:** the base CSS removes transitions and animation for people who ask for it, and the JS skips smooth scrolling. New blocks should do the same.
- **Pages declare their base version** with `data-base-version` on `#page-container`; `scripts/check.mjs` fails if it does not match the template files.

## Content width (mockups)

- **Text is 568px wide.** `.main-grid` is capped at 600px in `assets/template/blocks.css`: 568px of text plus 16px of padding each side. The contents nav hangs in the left margin from 1140px wide screens and stacks above the content below that. The width explorer page (`pages/resources-width.html`) lets you compare other widths.
- **Cards are 260px to 300px wide**, every card the same width, and a row wraps as soon as another 260px card will not fit (2 across in the text column, 1 across on phones).
- **Directory pages** (`main-grid--wide`, 960px) can be wider because every column in them is at most 450px, which keeps lines of text under about 85 characters. The pathways page caps its card columns and intro text at 450px.
- Banners, breadcrumbs and the subnav bands are wider than the text on purpose.
