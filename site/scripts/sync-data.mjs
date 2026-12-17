// Pull the latest scraped snapshot from the scraper repo (chirag127/oriz-screen-watch) into data/stocks.json.
import { writeFileSync } from 'node:fs';

const url = 'https://raw.githubusercontent.com/chirag127/oriz-screen-watch/main/data/stocks.json';
const res = await fetch(url);
if (!res.ok) throw new Error(`sync-data: ${url} returned ${res.status}`);
const json = await res.json();
if (!Array.isArray(json.stocks)) throw new Error('sync-data: no stocks array in the snapshot');
writeFileSync(new URL('../../data/stocks.json', import.meta.url), `${JSON.stringify(json, null, 2)}\n`);
console.log(`synced ${json.stocks.length} stocks, ts ${json.ts}`);
