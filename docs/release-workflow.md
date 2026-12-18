# Releasing the central CSS and JS

All styling and behaviour lives in this repo, in `src/`. It is built into two files, `dist/ytd-template.css` and `dist/ytd-template.js`, and every page loads those two files from a tagged GitHub release through jsDelivr:

```
https://cdn.jsdelivr.net/gh/ink-and-ember-forge/ytd-templating@v4.0.0/dist/ytd-template.css
https://cdn.jsdelivr.net/gh/ink-and-ember-forge/ytd-templating@v4.0.0/dist/ytd-template.js
```

The version in the URL is the page's own `data-base-version` (on `#page-container`). jsDelivr serves a public repo's tags, so the repo has to be public.

| `data-base-version` | URL | Behaviour |
| --- | --- | --- |
| `4` (the default) | `@4` | Floats: always the newest `4.x.x` release. No `integrity` attribute, because the file changes. |
| `4.0.1` | `@v4.0.1` | Pinned to that release, with an `integrity` hash from `releases.json`. Use it to freeze a signed-off page. |

**What a release number means.** Pages on a major version pick up every later release of that major, so a release must never break existing page HTML.
- **Patch (4.0.x):** bug fixes only.
- **Minor (4.x.0):** visual changes and new blocks or modifiers are allowed, provided every class a page can already use keeps working.
- **Major (5.0.0):** removed or renamed classes, or changed markup. Pages move to it deliberately (`node scripts/set-version.mjs 5`).

jsDelivr caches a floating range for up to about 12 hours; purge it at `https://purge.jsdelivr.net/gh/ink-and-ember-forge/ytd-templating@4/dist/ytd-template.css` (and `.js`) after a release if it needs to show sooner.

## Source layout

| Path | What it is |
|---|---|
| `src/css/*.css` | Joined in file-name order into `dist/ytd-template.css`. `00-base.css` is the base template; the rest are the families (buttons, cards, media-text, subnav) and blocks. See [central-reference.md](central-reference.md). |
| `src/js/*.js` | Joined in file-name order into `dist/ytd-template.js`, inside one wrapper, so nothing leaks into the page except `openAccordion` and `openAccordionKey`. |
| `VERSION` | The version being built. |
| `releases.json` | Every released version and the SRI hash of its CSS and JS. `build.mjs` reads it to write the `integrity` attributes. |
| `dist/` | The built files. Committed, because the release tag has to contain them. |

## Make a change and release it

1. Edit `src/`. Block CSS goes inside `#page-container` and reads `--primary-colour` and `--secondary-colour` (see [template-rules.md](template-rules.md)).
2. Change `VERSION` (patch for a fix, minor for a new block or variation, major for a breaking change). **Never rebuild a version that has been tagged.**
3. Build and stamp:

   ```bash
   node scripts/build-central.mjs      # dist/ and releases.json
   node scripts/set-version.mjs 4.1.0  # move every page (or name pages to move only those)
   node scripts/build.mjs              # rewrite each page's <link> and <script>
   node scripts/check.mjs
   ```

4. To look at the result before the tag exists, run `node scripts/build.mjs --local`: pages load `dist/` from this checkout. Run `node scripts/build.mjs` again before you commit; `--check` (and CI) rejects local links.
5. Open a pull request. After it merges, tag the merge commit and publish the release:

   ```bash
   git tag v4.1.0 && git push origin v4.1.0
   ```

   Until the tag exists, pages on the new version load nothing. `node scripts/check.mjs --online` warns about the unpublished current version and fails for any older version it cannot fetch.

## Putting the files into a real page

A live page needs the same three things the mockups have: `<link>` to the CSS in the head, `<script>` after Bootstrap at the end of the body, and `<div id="page-container" data-theme="gwella" data-base-version="4.0.0">` around the content. Copy the two tags, with their `integrity` attributes, from any mockup page on that version.
