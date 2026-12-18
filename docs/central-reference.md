# Central CSS and JS: what is in them

Everything below is in `dist/ytd-template.css` and `dist/ytd-template.js`. Colours come from the theme (`data-theme` on `#page-container`), so every block works in both stylings with no extra classes.

## Page frame

| Piece | Classes and ids | Notes |
|---|---|---|
| Themes | `#page-container[data-theme="gwella"]`, `[data-theme="ytydysgu"]` | `--primary-colour` and `--secondary-colour`. No attribute falls back to Gwella. |
| Variables | `--heading-1..3`, `--page-background`, `--text-on-primary`, `--card-text-colour`, `--focus-ring-colour`, `--shadow-colour`, `--divider-colour`, `--secondary-text-colour`, `--hover-background`, `--tile-border-colour`, `--panel-background`, `--floating-button-background` | Neutral colours, named for their use. |
| Header | `#breadcrumb-nav`, `header.header #header-img`, `#header-h1` | Banner image capped at 250px tall. |
| Layout | `.main-grid`, `.main-grid.no-toc`, `.main-grid--wide`, `.content-column`, `.content-body`, `.standard-container`, `.standard-container--narrow` | 600px column by default; `--wide` is 960px (directory pages); `--narrow` is a 600px column with no sidebar (programme page). |
| Contents nav | `#table-of-contents`, `#table-of-contents-heading`, `.toc-link` | In the left margin from 1140px. |
| At a glance | `#at-a-glance`, `#at-a-glance-heading` | |
| Small parts | `.timestamp`, `.file-size`, `.button-icon`, `.tight-heading`, `.back-to-top` | Back to top is shown by the JS. |

## Subnavs

| Piece | Classes | Notes |
|---|---|---|
| Page subnav | `.page-subnav`, `.page-subnav__list`, `a[aria-current="page"]` | Links to other pages in a section. |
| Section subnav | `#subnav`, `.subnav__list` | Sticky; links to sections of one page. The JS measures `#subnav`, so keep the id. |

## Content blocks

| Block | Classes | Variations |
|---|---|---|
| Hero text | `.hero-text`, `.hero-text__intro` | |
| Image and text | `.image-text-section`, `.media-large` | Large image. |
| Two column | `.two-column`, `__media`, `__content` | `--flipped`. |
| Flex section | `.flex-section`, `.text-content`, `.video-content` | Text and media, or text and `.buttons`. |
| Figure | `.figure-block` | |
| Table | `.table-scroll`, `table`, `.table--striped` | |
| Accordion | `.accordion`, `.accordion-*` | Uses Bootstrap collapse. |
| Icon toggle | `.data-icons-grid`, `.data-icon-trigger`, `.data-icon-card`, `.content-display`, `.content-display-inner-grid` | `openAccordion` / `openAccordionKey`. |
| Buttons | `.buttons` | `--start` left-aligns on desktop. |
| Key facts | `.key-facts`, `__note` | |
| Cohorts and pills | `.cohorts`, `.pill`, `--open`, `--soon`, `--closed` | |
| Contact card | `.contact-card`, `__role`, `__details` | |
| Events | `.event-list`, `.event__date`, `__body`, `__cta` | |
| Clauses | `.clauses` | Numbered. |
| Featured publication | `.featured-publication`, `__media`, `__content` | |
| Resource filter | `.filter-bar`, `.chips`, `.chip`, `.is-on` | `[data-filter-search]`, `[data-chip]`, `[data-filter]`, `.filter-bar__count`. |
| Info callout | `.pathway-info-toggle`, `.pathway-info-callout` | `--centered`, `--mobile`. |

## Cards and tiles

| Block | Classes | Variations |
|---|---|---|
| Navigation cards | `.nav-cards-grid`, `.nav-card`, `__icon`, `__button` | `.nav-cards-grid--numbered` with `.nav-card--numbered`, `__number`, `__icon-plain`; `.nav-cards-grid--start`. |
| Resource cards | `.cards-grid`, `.card`, `.resource-card__img`, `.stretched-link` | 260-300px wide. |
| Slim cards and rows | `.slim-cards`, `.slim-card`, `.slim-meta`, `.slim-rows` | |
| Course | `.course-media`, `.course-badge`, `.course-start` | |
| Navigation tiles | `.navigation-row`, `.navigation-item`, `.navigation-card-anchor`, `.navigation-tile`, `-text`, `-link`, `.organisation-tile-image` | `--columns` sets tiles per row. |

## Programme page

`.hero` (`__innergrid`, `__left`, `__logo`, `__main-image`), `.desktop__hero__details` (`__list`), `.mobile__hero__details`, `.numbered-list`, `.educators__card` (`__info`), `.provider__innergrid`, `.quotes`, `.cta-button`.

## Find your pathway page

`.page-intro` (`__text`, `__image`), `.pathway-filters__*` (`header`, `toggle`, `panel`, `row`, `checkbox`, `actions`, `apply`, `clear`), `.pathway-filter-field`, `.pathway-cards-grid`, `.pathway-card` (`__img`, `__body`, `__meta`, `__button`).

## JavaScript

| Module | What it does | Markup it needs |
|---|---|---|
| `10-page-offset.js` | Sets `--thinqi-navbar-height` and `--anchor-section-offset` on load and resize. | `.public-site-header` or `div.app-chrome`; optional `#subnav`. |
| `20-tooltips-back-to-top.js` | Bootstrap tooltips (if Bootstrap is loaded); back to top. | `[data-bs-toggle="tooltip"]`, `.back-to-top`. |
| `30-icon-accordion.js` | One icon-toggle panel open at a time. Global `openAccordion(tile, id)` and `openAccordionKey(event, tile, id)`. | `.data-icon-trigger`, `.content-display`. |
| `40-info-callout.js` | Opens and closes info callouts (click, click outside, Escape). | `.pathway-info-toggle[aria-controls]`. |
| `50-collapsible-panel.js` | Shows and hides a panel and swaps the button text. | `button[data-panel-toggle][aria-controls]`; optional `data-label-show`, `data-label-hide`. |
| `60-resource-filter.js` | Text and chip filtering of cards. | See Resource filter above. |

There is no theme code in the JS.
