# YTD Templating

Static HTML mockups of the Gwella page templates. They are published with GitHub Pages from the `main` branch (root), at `https://ink-and-ember-forge.github.io/ytd-templating/`.

The pages are mockups only: placeholder content, not connected to any live page, and marked `noindex`.

## Layout

| Path | What it is |
|---|---|
| `index.html` | The only index: a gallery linking to every mockup. |
| `pages/` | One standalone HTML file per mockup. Everything below the platform header (CDN links, inline block CSS, scripts) is deliberately repeated in each page so any page can be lifted out as a clean slate. |
| `assets/template/template.css`, `template.js` | The base template. **Copied from ytd-tooling, which is the source of truth** (see [docs/sync-workflow.md](docs/sync-workflow.md)). |
| `assets/template/blocks.css` | Blocks and template layouts prototyped in these mockups, loaded after `template.css`. Not part of the base template. |
| `assets/mockup/` | Packaging only: `mockup.css` (floating tag, fake header, gallery styles), `mockup.js`, `block-library.js`, favicon. |
| `assets/placeholders/` | Placeholder images referenced by the pages. |
| `shell/header.html` | The fake platform header bar, including the theme switcher, stamped into pages by `scripts/build.mjs`. |
| `scripts/` | `build.mjs`, `check.mjs` and `sync-template.mjs` (Node 22, no dependencies). |
| `docs/` | Authoring rules and the sync workflow. |

Two pages, `collection-navigate.html` and `programme.html`, are unchanged copies of existing live pages. They carry their own CSS and header, and do not use the base template.

## Everyday tasks

```bash
node scripts/build.mjs          # after editing shell/header.html
node scripts/check.mjs          # links, assets, placeholders, versions, noindex, integrity attributes
node scripts/check.mjs --online # as above, plus compare CDN integrity hashes with the live files
```

The same checks run on every pull request (`.github/workflows/checks.yml`).

To preview locally, serve the repo root with any static server, for example `python3 -m http.server`, and open `index.html`.

## Theme switcher

Every template page has a Y Ty Dysgu / Gwella switch in the fake platform header, outside the template. It changes the theme class on `#page-container`, swaps themed placeholder images (`-gwella.svg` / `-ytydysgu.svg` pairs), and remembers the choice for the browser session. It lives in `assets/mockup/mockup.js` and is not part of the template. The two copies of live pages (`collection-navigate.html`, `programme.html`) don't use the base template, so they don't have it.

## Conventions

- **Placeholder links** use `href="#placeholder"`. A bare `href="#"` fails the checks, so a forgotten link can't hide among intentional placeholders.
- **CDN resources** (Bootstrap, Font Awesome) are pinned to an exact version and carry `integrity` and `crossorigin` attributes. When you change a version, update the hash; `check.mjs --online` tells you if it's wrong.
- **New page**: copy an existing one from `pages/`, keep the `shell:header` markers, and add a card to `index.html`.
