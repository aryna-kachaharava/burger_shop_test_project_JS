import { test, chromium } from '@playwright/test';
import { playAudit } from 'playwright-lighthouse';

test.describe('Performance: Lighthouse Audits', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Lighthouse runs only on Chromium');

  test('PERF-01: Main catalog page meets performance & accessibility thresholds', async ({ baseURL }) => {
    test.slow();

    const rootUrl = baseURL || 'https://burgershop-stage.qa-academy.eu';
    const targetUrl = new URL('/index.php', rootUrl).href;
    const port = 9222;

    const browser = await chromium.launch({
      headless: !!process.env.CI,
      args: [
        `--remote-debugging-port=${port}`,
        '--ignore-certificate-errors',
        '--allow-insecure-localhost',
        '--no-sandbox',
        '--disable-dev-shm-usage',
      ],
    });

    try {
      const context = await browser.newContext({ ignoreHTTPSErrors: true });
      const page = await context.newPage();
      await page.goto(targetUrl, { waitUntil: 'load' });

      await playAudit({
        page,
        url: targetUrl,
        port,
        thresholds: {
          performance: 50,
          accessibility: 75,
          'best-practices': 75,
          seo: 65,
        },
        reports: {
          formats: {
            html: true,
          },
          name: 'lighthouse-main-page',
          directory: 'playwright-report/lighthouse',
        },
      });
    } finally {
      await browser.close();
    }
  });
});