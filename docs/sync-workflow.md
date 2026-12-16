# Syncing the base template from ytd-tooling

`ytd-tooling` is the source of truth for `template.css` and `template.js`. This repo holds a copy so the mockups can run on GitHub Pages. Never edit those two files here without also making the change in ytd-tooling, or the next sync will overwrite it.

## Update to a new version

1. In a ytd-tooling checkout, make sure the CSS and JS you want are built.
2. In this repo, on a new branch:

   ```bash
   node scripts/sync-template.mjs path/to/template.css path/to/template.js
   ```

   The script:
   - refuses to continue if the CSS and JS version headers differ;
   - copies both files into `assets/template/`;
   - updates `data-base-version` on every page and the version shown on `index.html`.
3. Review `git diff`. Pages that rely on a changed or removed class, variable or JS function will need fixing.
4. Check `assets/template/blocks.css`: anything that has since been added to the base template should be deleted from it.
5. Run `node scripts/check.mjs`, open the gallery and look at each page, then open a pull request. CI runs the same checks.

## Local edits not yet in ytd-tooling

These changes were made in this repo to the 3.7.0 files. Port them to ytd-tooling, then delete this section. Until then, a sync will undo them.

- `template.css`: removed the deprecated `--dark-grey`, `--light-grey` and `--mid-grey` aliases (they were due for removal in 3.6.0). Use `--secondary-text-colour`, `--hover-background` and `--tile-border-colour`.
- `template.js`: rewrote `updateScrollOffset`, `openAccordion` and the reduced-motion handling without changing what they do for users, apart from the fixes below, and removed comments that did not describe this version.
  - `updateScrollOffset` no longer sets `--anchor-section-offset` to `null` px on mobile when there is a subnav but no navbar; it uses the fallback.
  - `openAccordion` no longer sets inline `display` on panels. Visibility comes only from the `active` class, which `template.css` already styles.
