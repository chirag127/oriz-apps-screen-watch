# oriz-apps-screen-watch

Static dashboard for Screen watch, served at https://oriz.in/apps/screen-watch/ by the oriz-apps Worker.

It ranks a watchlist of Indian value stocks cheapest first, using screener.in ratios. General information, not investment advice.

## Layout

- `site/` is the Astro + React site (oriz-kit shell). Base path is `/apps/screen-watch`.
- `data/stocks.json` is the latest scraped snapshot. The scraper lives in https://github.com/chirag127/oriz-screen-watch.
- `subs/` is empty on purpose (child repos go here).

## Commands

Run in `site/` (oriz-kit must sit at `../../../../oriz-misc/subs/oriz-kit`).

- `pnpm install`
- `pnpm build` writes `dist/`. The oriz-apps hub copies it into `dist-worker/apps/screen-watch/`.
- `pnpm test` runs unit tests.
- `pnpm preview` then `pnpm test:browser` runs axe at 390 and 1280 wide.
- `pnpm sync-data` refreshes `data/stocks.json` from the scraper repo.

## License

AGPL-3.0-or-later
