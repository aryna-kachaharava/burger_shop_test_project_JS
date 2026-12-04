import { test, expect } from '@playwright/test';
import autocannon from 'autocannon';

test.describe('Performance: Concurrent Users Load Testing', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Load test runs once per suite');

  test('PERF-02: Main catalog page handles 20 concurrent users without errors', async ({ baseURL }) => {
    test.slow();

    const rootUrl = baseURL || 'https://burgershop-stage.qa-academy.eu';
    const targetUrl = new URL('/index.php', rootUrl).href;

    const result = await autocannon({
      url: targetUrl,
      connections: 20, 
      duration: 10,   
      timeout: 10,   
      tlsOptions: {
        rejectUnauthorized: false,
      },
    });

    console.log('-Autocannon Load Test Summary (20 Concurrent Users) ');
    console.log(`Total Requests: ${result.requests.total}`);
    console.log(`Throughput (RPS avg): ${result.requests.average} req/sec`);
    console.log(`Latency (p50 / p97.5 / max): ${result.latency.p50}ms / ${result.latency.p97_5}ms / ${result.latency.max}ms`);
    console.log(`Errors / Timeouts / Non-2xx: ${result.errors} / ${result.timeouts} / ${result.non2xx}`);

    expect(result.errors, 'Network errors should be 0').toBe(0);
    expect(result.timeouts, 'Request timeouts should be 0').toBe(0);
    expect(result.non2xx, 'All HTTP responses should return 2xx status').toBe(0);
    expect(result.latency.p97_5, '97.5% of requests must complete under 2500ms').toBeLessThan(2500);
    expect(result.requests.average, 'Throughput should be at least 5 req/sec').toBeGreaterThanOrEqual(5);
  });
});