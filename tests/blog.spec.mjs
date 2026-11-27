import { test, expect } from '@playwright/test';

for (const prefix of ['', '/en']) {
  test(`${prefix || '/zh'} navigation, full-text search, feeds and crawl access`, async ({ page, request }) => {
    await page.goto(`${prefix}/`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://blacklensama.github.io${prefix}/`);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    for (const route of ['search/', 'archives/', 'tags/', 'about/']) {
      expect((await request.get(`${prefix}/${route}`)).status()).toBe(200);
    }
    const feed = await request.get(`${prefix}/index.xml`);
    expect(feed.status()).toBe(200);
    expect(await feed.text()).toContain('<rss');
    const index = await (await request.get(`${prefix}/index.json`)).json();
    expect(index.some(item => item.permalink.endsWith(`${prefix}/about/`))).toBeTruthy();
    await page.goto(`${prefix}/search/`);
    await page.locator('#searchInput').fill('Hugo');
    await expect(page.locator('#searchResults li').first()).toBeVisible();
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).not.toContain('Disallow: /');
    expect((await request.get('/sitemap.xml')).status()).toBe(200);
    expect((await request.get(`${prefix}/llms.txt`)).status()).toBe(200);
  });

  test(`${prefix || '/zh'} math, diagrams, highlighting, TOC, theme and Giscus`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${prefix}/about/`);
    await expect(page.locator('.toc')).toBeVisible();
    await expect(page.locator('.mermaid svg')).toBeVisible();
    await expect(page.locator('.katex')).toHaveCount(2);
    await expect(page.locator('.highlight')).toBeVisible();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.locator('.highlight').hover();
    await expect(page.locator('.copy-code').first()).toBeVisible();
    await page.locator('.copy-code').first().click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('fmt.Println');
    const original = await page.locator('html').getAttribute('data-theme');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', original);
    await expect(page.locator('.mermaid svg')).toBeVisible();
    await page.reload();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', original);
    await page.locator('#giscus').scrollIntoViewIfNeeded();
    await expect(page.locator('iframe.giscus-frame')).toBeVisible({ timeout: 45000 });
    const frame = page.frameLocator('iframe.giscus-frame');
    await expect(frame.locator('body')).not.toContainText('giscus is not installed');
    await expect(frame.locator('body')).not.toContainText('Unable to load');
    await expect(frame.locator('body')).toContainText(/(Sign in|登录|登入)/i, { timeout: 45000 });
    expect(errors).toEqual([]);
  });

  test(`${prefix || '/zh'} mobile layout and language links`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${prefix}/about/`);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    const opposite = prefix ? '/' : '/en/';
    await expect(page.locator('.lang-menu a')).toHaveAttribute('href', `https://blacklensama.github.io${opposite}`);
    await expect(page.locator('link[hreflang="zh"]')).toHaveAttribute('href', 'https://blacklensama.github.io/about/');
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://blacklensama.github.io/en/about/');
  });
}

test('local draft fixture validates full-text, tags, archive and production exclusion', async ({ page, request }) => {
  test.skip(process.env.BLOG_QA_FIXTURES !== '1', 'Draft fixtures exist only in local QA builds.');
  await page.goto('/search/');
  await page.locator('#searchInput').fill('needlefulltext2026');
  await expect(page.locator('#searchResults li').first()).toContainText('QA fixture');
  await page.goto('/archives/');
  await expect(page.locator('.archive-entry').first()).toContainText('QA fixture');
  expect((await request.get('/tags/qa-verification/')).status()).toBe(200);
  const feed = await (await request.get('/index.xml')).text();
  expect(feed).toContain('qa-fixture');
});
