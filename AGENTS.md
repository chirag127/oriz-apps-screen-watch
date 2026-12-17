# oriz-apps-screen-watch: agent instructions

Static Screen watch dashboard under oriz.in/apps/screen-watch/. Child of `chirag127/oriz-apps` (`subs/oriz-apps-screen-watch`).

- Astro 7 + React, oriz-kit shell. Static output only. No Next.js.
- Base path `/apps/screen-watch` is set in `site/astro.config.mjs`. Build with `pnpm build` in `site/`.
- Data is `data/stocks.json`, a snapshot from `chirag127/oriz-screen-watch` (the Python scraper). Never invent a ratio; a missing value stays empty.
- Commit identity: `76880977+chirag127@users.noreply.github.com`. Never force-push.
- Push here first, then bump the pointer in `oriz-apps`.
