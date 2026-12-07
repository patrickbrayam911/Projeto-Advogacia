import { chromium } from 'playwright';
const [, , outDir, ...views] = process.argv;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
page.on('pageerror', (e) => console.error('pageerror', e.message));
for (const v of views) {
  const [name, qs] = v.split('?');
  await page.goto(`http://localhost:5173/design/3d/preview.html?${qs ?? ''}`);
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
  await page.waitForTimeout(300);
  await page.locator('canvas').screenshot({ path: `${outDir}/${name}.png`, omitBackground: true });
  console.log('captured', name);
}
await browser.close();
