# Rules for working with the base template

These come from the base template files (`assets/template/template.css` and `template.js`, version 3.7.0).

- **Block CSS goes inside `#page-container`**, next to the base rules, not as a separate rule outside it.
- **Never redeclare `--thinqi-navbar-height` or `--anchor-section-offset`.** `template.js` measures the platform navbar (and an optional `#subnav`) and sets them. CSS only reads them, with a fallback.
- **Theme colours** are `--primary-colour` and `--secondary-colour`, set by the theme class (`gwella` or `ytydysgu`) on `#page-container`.
- **Neutral colours are named for what they are used for** (for example `--tile-border-colour`), not for the colour.
- **Reduced motion:** the base CSS removes transitions and animation for people who ask for it, and the JS skips smooth scrolling. New blocks should do the same.
- **Pages declare their base version** with `data-base-version` on `#page-container`; `scripts/check.mjs` fails if it does not match the template files.
