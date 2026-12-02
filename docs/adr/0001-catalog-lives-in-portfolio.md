# Catalog code and data live in the portfolio repo

The **Catalog** (previously the separate portfolio-tabs app) moves into this repo and is served at `johndyates.com/work`, with `/work/:slug` for each **Work**. Its data file is the single source of truth, and the home page strip is derived from it via a `featured` flag. A **Reviewer** stays on one domain and one build, and the two data lists can no longer drift apart.

## Considered Options

- Keep portfolio-tabs as the source and pull its data into this build (submodule or fetch). Dropped: two repos and a sync step to protect about 450 KB of content.
- Link out to the portfolio-tabs GitHub Pages site. Dropped: sends a **Reviewer** off johndyates.com and makes a flashy transition impossible.

## Consequences

- Real paths on GitHub Pages need a `404.html` fallback that redirects back into the app.
- The `portfolio-tabs` repo and its Pages URL are retired once `/work` is live. Anything linking to the old URL (the catalog-entry agent, the resume, old posts) must be updated.
