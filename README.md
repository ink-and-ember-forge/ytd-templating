# YTD Templating

Static HTML mockups of the Gwella page templates. They are published with GitHub Pages from the `main` branch (root), at `https://ink-and-ember-forge.github.io/ytd-templating/`.

The pages are mockups only: placeholder content, not connected to any live page, and marked `noindex`.

## Layout

| Path | What it is |
|---|---|
| `index.html` | The only index: a gallery linking to every mockup. |
| `pages/` | One standalone HTML file per page template mockup (directory, hub home, information, resources, programme, policy, about). Every page has the same head and tail: the central CSS and JS, pinned to the version in the page's own `data-base-version`, plus Bootstrap and Font Awesome. No page has its own `<style>` or `<script>`. |
| `library/` | The block library: a reference catalogue, kept apart from the page templates. It has its own dark header and its own section in the gallery. |
| `src/css/`, `src/js/` | **The source of truth for all styling and behaviour**: the base template, every block and variation, and the page templates' behaviour. See [docs/central-reference.md](docs/central-reference.md). |
| `dist/ytd-template.css`, `ytd-template.js` | Built from `src/` by `scripts/build-central.mjs`. Committed. Template pages load them from the checkout; live pages load a tagged release (see [docs/release-workflow.md](docs/release-workflow.md)). |
| `VERSION`, `releases.json` | The version being built, and the integrity hash of every released version. |
| `assets/mockup/` | Packaging only: `mockup.css` (floating tag, fake header, gallery styles), `mockup.js`, `block-library.js`, favicon. |
| `assets/placeholders/` | Placeholder images referenced by the pages. |
| `shell/` | The fake platform header (`header.html`), the block library header (`library-header.html`) and the shared theme switcher (`theme-switcher.html`), stamped into pages by `scripts/build.mjs`. |
| `scripts/` | `build-central.mjs`, `build.mjs`, `set-version.mjs` and `check.mjs` (Node 22, no dependencies). |
| `docs/` | Authoring rules and the sync workflow. |

The programme and find-your-pathway pages started as copies of live pages with their own CSS. They now use the same central files and a theme like every other page; their pieces are the same `.media-text`, `.card`, `.btn` and `.subnav` families as every other page.

## Everyday tasks

```bash
node scripts/build-central.mjs # after editing src/ (then see docs/release-workflow.md)
node scripts/build.mjs          # after editing shell/header.html, or a page's data-base-version
node scripts/build.mjs --cdn    # stamp release (jsDelivr) URLs to test a published release; run build.mjs again before committing
node scripts/check-tags.mjs     # released versions are unchanged (needs the git tags)
node scripts/check.mjs          # links, assets, placeholders, versions, noindex, integrity attributes
node scripts/check.mjs --online # as above, plus compare every release on the CDN with releases.json
```

The same checks run on every pull request (`.github/workflows/checks.yml`).

To preview locally, serve the repo root with any static server, for example `python3 -m http.server`, and open `index.html`.

## Themes

A page is one theme, set by `data-theme="gwella"` or `data-theme="ytydysgu"` on `#page-container`. The CSS reads it; the central JS knows nothing about it. Every mockup page also has a Y Ty Dysgu / Gwella switch in the fake platform header, outside the template, so both stylings can be previewed: it changes that attribute, swaps themed placeholder images (`-gwella.svg` / `-ytydysgu.svg` pairs) and remembers the choice for the browser session. It lives in `assets/mockup/mockup.js`.

## Conventions

- **Placeholder links** use `href="#placeholder"`. A bare `href="#"` fails the checks, so a forgotten link can't hide among intentional placeholders.
- **The central CSS and JS** are loaded from `dist/` in this checkout by the template pages, so they always show the latest code. Live pages load a tagged release instead: `data-base-version` `4` floats to the newest 4.x.x, an exact version pins. `scripts/build.mjs` stamps the tags; never edit them by hand.
- **CDN resources** (Bootstrap, Font Awesome) are pinned to an exact version and carry `integrity` and `crossorigin` attributes. When you change a version, update the hash; `check.mjs --online` tells you if it's wrong.
- **New page**: copy an existing one from `pages/`, keep the `shell:header` markers, and add it to the "Which template?" guide and a section in `index.html` with a clear "Use it when" description.
