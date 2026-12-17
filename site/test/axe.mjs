import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const url = process.env.URL ?? 'http://localhost:4342/apps/screen-watch/';
const b = await chromium.launch({ channel: 'msedge' });
let fail = 0;
for (const w of [390, 1280]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
  await p.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  const ax = await new AxeBuilder({ page: p }).analyze();
  const bad = ax.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  const rows = await p.locator('table tbody tr').count();
  console.log(w, 'h1:', await p.textContent('h1'), 'rows:', rows, 'axe all:', ax.violations.map((v) => `${v.id}(${v.impact})`).join(',') || 'none', 'serious/critical:', bad.length);
  if (bad.length || rows === 0) fail = 1;
  await p.screenshot({ path: `${process.env.TEMP}/screen-watch-${w}.png`, fullPage: true });
}
await b.close();
console.log(fail ? 'FAIL' : 'PASS');
process.exit(fail);
