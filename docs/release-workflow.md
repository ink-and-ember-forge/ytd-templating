# Releasing the central CSS and JS

All styling and behaviour lives in this repo, in `src/`. It is built into two files, `dist/ytd-template.css` and `dist/ytd-template.js`.

**Two ways of loading them.**
- **Template pages in this repo** load `dist/` straight from the checkout (`../dist/ytd-template.css`). They always show the latest committed code, so a change can be reviewed on a branch and reverted with git before any release exists.
- **Live pages** on the YTD/Gwella platform load a tagged GitHub release through jsDelivr:

```
https://cdn.jsdelivr.net/gh/ink-and-ember-forge/ytd-templating@v4.0.0/dist/ytd-template.css
https://cdn.jsdelivr.net/gh/ink-and-ember-forge/ytd-templating@v4.0.0/dist/ytd-template.js
```

For a live page the version in the URL is its `data-base-version` (on `#page-container`). jsDelivr serves a public repo's tags, so the repo has to be public. The template pages carry `data-base-version` too, as the release line they are written for, and the tooling builder reads it when it stamps live pages.

| `data-base-version` | URL | Behaviour |
| --- | --- | --- |
| `4` (the default) | `@4` | Floats: always the newest `4.x.x` release. No `integrity` attribute, because the file changes. |
| `4.1.0` | `@v4.1.0` | Pinned to that release, with an `integrity` hash from `releases.json`. Use it to freeze a signed-off live page. |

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
| `releases.json` | Every released version and the SRI hash of its CSS and JS, for the `integrity` attribute of a pinned live page. |
| `dist/` | The built files. Committed, because the release tag has to contain them. |

## Make a change and release it

1. Edit `src/`. Block CSS goes inside `#page-container` and reads `--primary-colour` and `--secondary-colour` (see [template-rules.md](template-rules.md)).
2. Set `VERSION` to the release this work will become (patch for a fix, minor for a visual change or new block, major for a breaking change). **Never rebuild a version that has been tagged.**
3. Build and check:

   ```bash
   node scripts/build-central.mjs      # dist/ and releases.json
   node scripts/build.mjs              # shell markers and the pages' links to dist/
   node scripts/check.mjs
   ```

4. Commit and open a pull request. The template pages in the branch already use the new `dist/`, so the branch is the preview. If something is wrong, fix it or revert the commit; nothing is live yet.
5. After it merges to `main`, tag the merge commit and publish the release. This is the moment live pages can pick it up:

   ```bash
   git tag v4.1.0 && git push origin v4.1.0
   ```

   Then run `node scripts/check.mjs --online`. It fetches every release from jsDelivr and compares it with `releases.json`; the current version only warns until the tag exists.
6. To see the published release on real pages, run `node scripts/build.mjs --cdn` and look, then run `node scripts/build.mjs` again before you commit. `--check` and CI reject CDN links in this repo.

After tagging, bump `VERSION` before making any further change to `src/`: the tagged files must stay as they are. CI enforces this with `node scripts/check-tags.mjs`: it fails if a tagged release no longer matches `releases.json`, or if `dist/` has changed while `VERSION` still names a tagged release.

## Putting the files into a real page

A live page needs the same three things the mockups have: `<link>` to the CSS in the head, `<script>` after Bootstrap at the end of the body, and `<div id="page-container" data-theme="gwella" data-base-version="4">` around the content. The two tags use the URLs in the table above (`node scripts/build.mjs --cdn` shows them stamped on a mockup page).
